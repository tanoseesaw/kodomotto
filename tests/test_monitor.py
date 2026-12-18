import unittest
from urllib.robotparser import RobotFileParser
from agent.collect import (AIExtractor, canonical, collect, discovered_links, evidence_lines,
                           parse_html, report, validate_candidates, Fetcher, review_queue, document_links)

ROOT = "https://example.org/events"
DETAIL = "https://example.org/events/family"
SOURCE = {"id": "sample", "name": "テスト施設", "url": ROOT}
NOW = "2026-12-17T00:00:00+00:00"
LATER = "2026-12-18T00:00:00+00:00"
CONTENT = "親子工作体験\n対象年齢：3歳以上\n保護者同伴\n予約受付：12月20日10時から\n参加費：500円\n開催会場：テスト施設"

class MockFetcher:
    def __init__(self, pages):
        self.pages = pages
        self.calls = []

    def page(self, url):
        self.calls.append(url)
        value = self.pages[url]
        if isinstance(value, Exception):
            raise value
        return value

class MockAI:
    available = True
    calls = 0

    def extract(self, text):
        self.calls += 1
        return validate_candidates([{"title": "親子工作体験", "age": "3歳以上",
                                     "fees": "9999円"}], text)

class CollectorTests(unittest.TestCase):
    def test_ticket_and_lottery_evidence(self):
        original = '科学体験\n整理券配布 10:00\n抽選結果は12月28日\n申込締切 12月20日'
        self.assertIn('整理券配布 10:00', evidence_lines(original))
        self.assertIn('抽選結果は12月28日', evidence_lines(original))
        values = validate_candidates([{'title':'科学体験','ticket_distribution':'整理券配布 10:00','lottery_result':'抽選結果は12月28日','booking_end':'申込締切 12月20日'}], original)
        self.assertEqual(values[0]['ticket_distribution'], '整理券配布 10:00')

    def test_parser_ignores_scripts_and_nav(self):
        text, links = parse_html('<html><head><title>head</title></head><nav>menu</nav>'
                                 '<main><h1>親子工作体験</h1><p>参加費：500円</p>'
                                 '<a href="/events/family">親子体験</a><script>fake</script></main></html>')
        self.assertIn("参加費：500円", text)
        self.assertNotIn("fake", text)
        self.assertNotIn("menu", text)
        self.assertEqual(links, [("/events/family", "親子体験")])

    def test_bounded_discovery(self):
        links = [("https://other.org/event","イベント"), ("http://example.org/event","体験"),
                 ("/events?q=1","予約"), ("/x.pdf","見学"), ("/events/family#top","親子体験"),
                 ("/events/second","予約"), ("/events/third","予約")]
        self.assertEqual(discovered_links(ROOT, links), [DETAIL, "https://example.org/events/second"])
        with self.assertRaises(ValueError):
            canonical("https://user:pass@example.org/")

    def test_hallucinations_rejected(self):
        result = validate_candidates([{"title":"親子工作体験","fees":"無料","age":"3歳以上",
                                       "dates":"12月20日10時から", "unexpected":"anything"}], CONTENT)
        self.assertEqual(result,[{"title":"親子工作体験","age":"3歳以上","dates":"12月20日10時から"}])
        self.assertEqual(validate_candidates([{"title":"架空イベント","age":"3歳以上"}], CONTENT), [])
        self.assertTrue(any("予約受付" in line for line in evidence_lines(CONTENT)))

    def test_new_unchanged_changed_and_failed(self):
        ai = MockAI()
        fetch = MockFetcher({ROOT:(CONTENT, [])})
        first, checks = collect([SOURCE], {}, fetch, ai, NOW)
        self.assertEqual(checks[0]["status"], "new")
        self.assertEqual(first[ROOT]["publication_status"], "candidate")
        self.assertEqual(ai.calls,1)
        second, checks = collect([SOURCE], first, fetch, ai, LATER)
        self.assertEqual(checks[0]["status"],"unchanged")
        self.assertEqual(ai.calls,1)
        self.assertEqual(second[ROOT]["checked_at"],LATER)
        changed, checks = collect([SOURCE], second, MockFetcher({ROOT:(CONTENT+"\n受付終了",[])}), ai, LATER)
        self.assertEqual(checks[0]["status"],"changed")
        self.assertEqual(ai.calls,2)
        stale, checks = collect([SOURCE], changed, MockFetcher({ROOT:ValueError("blocked")}), ai, NOW)
        self.assertEqual(checks[0]["status"],"error")
        self.assertTrue(stale[ROOT]["stale"])
        self.assertEqual(stale[ROOT]["checked_at"],LATER)

    def test_no_api_key_and_later_enable(self):
        fetch = MockFetcher({ROOT:(CONTENT, [("/events/family","親子体験")]), DETAIL:(CONTENT, [])})
        first, checks = collect([SOURCE], {}, fetch, AIExtractor(None,None), NOW)
        self.assertEqual(len(checks),2)
        self.assertEqual(first[ROOT]["ai_status"],"pending")
        ai = MockAI()
        second, checks = collect([SOURCE], first, fetch, ai, LATER)
        self.assertEqual(ai.calls,2)
        self.assertEqual(second[ROOT]["ai_status"],"done")
        self.assertNotIn("9999円", str(second[ROOT]["ai_candidates"]))
        self.assertIn("AI抽出: 有効",report(second, checks, ai))

    def test_removed_link_retained_stale(self):
        first, _ = collect([SOURCE], {}, MockFetcher({ROOT:(CONTENT, [("/events/family","体験")]),DETAIL:(CONTENT,[])}), AIExtractor(None,None), NOW)
        second, _ = collect([SOURCE], first, MockFetcher({ROOT:(CONTENT,[])}), AIExtractor(None,None), LATER)
        self.assertTrue(second[DETAIL]["stale"])

    def test_vehicle_priority_excludes_recruitment(self):
        links = [("/events/ordinary", "親子体験"), ("/recruit/bus", "都営バス乗務員募集"),
                 ("/events/train", "車両基地公開"), ("/events/fire", "消防車乗車体験")]
        self.assertEqual(discovered_links(ROOT, links, vehicle_focus=True),
                         ["https://example.org/events/train", "https://example.org/events/fire"])
        self.assertEqual(discovered_links(ROOT, links, limit=0), [])

    def test_termination_is_alert_not_automatic_confirmation(self):
        text = CONTENT + "\n予約受付終了\n消防車乗車体験\nオムツ交換台あり"
        records, checks = collect([SOURCE], {}, MockFetcher({ROOT:(text, [])}), AIExtractor(None,None), NOW)
        self.assertIn("予約受付終了", records[ROOT]["status_alerts"])
        self.assertIn("消防車乗車体験", records[ROOT]["vehicle_evidence"])
        self.assertEqual(records[ROOT]["publication_status"], "candidate")
        self.assertIn("受付終了・休館等の要確認候補", report(records, checks, AIExtractor(None,None)))

    def test_review_queue_never_refreshes_approved_date(self):
        approved = [{"id":"x","name":"親子体験","status":"active","checked":"2026-12-11",
                     "source":ROOT,"dates":["2026-12-20"]}]
        pages = {ROOT:{"checked_at":LATER, "status_alerts":["受付終了"]}}
        rows = review_queue(approved, pages, LATER)
        self.assertEqual(len(rows),1)
        self.assertIn("確認期限 2026-12-18",rows[0]["reasons"])
        self.assertEqual(approved[0]["checked"],"2026-12-11")

    def test_library_and_market_discovery(self):
        links = [("/general","イベント"), ("/baby","あかちゃんえほんタイム"), ("/story","おはなし会"),
                 ("/market","市場の日"), ("/freezer","冷凍庫見学")]
        self.assertEqual(discovered_links(ROOT, links, library_focus=True),
                         ["https://example.org/baby", "https://example.org/story"])
        self.assertEqual(discovered_links(ROOT, links, market_focus=True),
                         ["https://example.org/market", "https://example.org/freezer"])
        self.assertIn("12月25日 9:30", evidence_lines("1月16日\nあかちゃんえほんタイム\n12月25日 9:30", library_focus=True))
        self.assertIn("冷凍庫", evidence_lines("冷凍庫", market_focus=True))

    def test_library_numeric_detail_links_only(self):
        root = "https://www.library.sumida.tokyo.jp/infolist?1=&pid=3003"
        links = [("/kidsinfocontents?1=&pid=5373", "ぎょうじよてい"),
                 ("/kidsinfocontents?pid=12&session=abc", "おはなし会"),
                 ("/search?pid=123", "図書館"), ("/info?pid=4", "読み聞かせ")]
        self.assertEqual(discovered_links(root, links, library_focus=True),
                         ["https://www.library.sumida.tokyo.jp/kidsinfocontents?1=&pid=5373",
                          "https://www.library.sumida.tokyo.jp/info?pid=4"])
        self.assertEqual(discovered_links(root, links), [])

    def test_pdf_links_are_review_only(self):
        links = [("/schedule.pdf", "年間予定表"), ("https://other.org/schedule.pdf", "別サイト")]
        self.assertEqual(document_links(ROOT, links), ["https://example.org/schedule.pdf"])
        self.assertEqual(discovered_links(ROOT, links, library_focus=True), [])
        source = {**SOURCE, "library_focus": True}
        records, checks = collect([source], {}, MockFetcher({ROOT:(CONTENT, links)}), AIExtractor(None,None), NOW)
        self.assertEqual(records[ROOT]["document_links"], ["https://example.org/schedule.pdf"])
        self.assertIn("PDF（目視確認が必要）", report(records, checks, AIExtractor(None,None)))

    def test_excluded_photo_sales_and_religious_titles(self):
        links = [("/shoot","親子無料写真撮影会"), ("/insurance","保険相談イベント"),
                 ("/worship","礼拝体験"), ("/bible","聖書イベント"), ("/train","車両見学・記念撮影"),
                 ("/christmas","クリスマス会 親子イベント")]
        self.assertEqual(discovered_links(ROOT, links),
                         ["https://example.org/train", "https://example.org/christmas"])
        content = "親子無料写真撮影会 参加費無料\n礼拝体験 参加費無料\n車両見学・記念撮影 参加費無料"
        candidates = [{"title": title, "fees": "参加費無料"} for title in
                      ("親子無料写真撮影会", "礼拝体験", "車両見学・記念撮影")]
        self.assertEqual(validate_candidates(candidates, content), [{"title":"車両見学・記念撮影","fees":"参加費無料"}])

    def test_free_discovery_hint_does_not_replace_official_validation(self):
        links = [("/paid", "親子体験"), ("/free", "無料親子体験"), ("/other","イベント")]
        self.assertEqual(discovered_links(ROOT, links), ["https://example.org/free","https://example.org/paid"])
        self.assertEqual(validate_candidates([{"title":"無料親子体験","fees":"無料"}], "有料親子体験 参加費500円"), [])

    def test_venue_and_organizer_are_separate_evidence(self):
        text = "冬休み映画会 主催：中央図書館 会場：ミレニアムホール 所在地：台東区"
        self.assertEqual(validate_candidates([{"title":"冬休み映画会","organizer":"中央図書館",
                          "venue":"ミレニアムホール","location":"台東区"}],text),
                         [{"title":"冬休み映画会","organizer":"中央図書館",
                           "venue":"ミレニアムホール","location":"台東区"}])

    def test_robots_denial(self):
        fetcher=Fetcher(pause=0)
        rules=RobotFileParser()
        rules.parse(["User-agent: *","Disallow: /events"])
        fetcher.rules["example.org"]=rules
        with self.assertRaisesRegex(ValueError,"robots.txt disallows"):
            fetcher.page(ROOT)

if __name__ == "__main__":
    unittest.main()
