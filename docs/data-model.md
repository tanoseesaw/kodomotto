# データ設計（案）
施設: id, name, address, area, coordinates, official_url, access, indoor, stroller_entry, stroller_inside, diaper_table, diaper_table_male_access, diaper_disposal, nursing_room, toilets, kids_menu, source_url, verified_at.
体験: id, facility_id (nullable), title, category, description, start/end, min/max_age, adult_accompaniment, booking_required, booking_open_at, booking_url, source_url, verified_at.
料金: experience_id, adult_price, child_price, age_from/to, free_age_rule, disability_discount, companion_discount, conditions, currency (JPY).
年齢・人数・割引に応じた合計を算出する。予約開始時刻はタイムゾーン付き。設備は yes/no/unknown の三値。出典が不明な情報を確定扱いしない。
将来: 予約カレンダー・通知、データ更新履歴、管理画面。
日付検索: 体験開催日（JSTの日付、複数可）・施設の営業曜日と休館日を区別する。予約空き状況とは別。日付不明は日付指定検索に含めない。現在の試作は架空サンプルの曜日のみで、実際の開催や営業は未確認。

特別な体験: organizer_name, organizer_type (company/hotel), major_organizer, category, participation (joint/accompanied_observer/child_only/unknown), booking_required, booking_open_rule, official_url, checked_at, schedule_status, publication_status (listed/candidate/past)。現段階は独立した公式情報の一覧。日付・通常検索との統合は開催日と料金の構造化後に実施する。

掲載対象は親子参加または保護者同伴・見守り型。子ども主体でも保護者が同伴可能なら対象に含める。預かり・保護者不在型は対象外。同伴・見学条件は店舗別に確認し、不明な場合は明示する。

特別な体験には experience_type (company_activity/hotel_activity/factory_tour) と prefecture_code を追加する。主催者種別と体験種別は分離し、工場見学だけ東京・神奈川・千葉・埼玉を対象にする。都外の所在地を明記。

画像: image (nullable) = {url, source_url, permission (approved/pending/denied), license, credit, alt, width, height, bytes, verified_at}。掲載許可の根拠は管理側で保管する。公開画面は approved かつ出典・ライセンス・クレジットがあるHTTPS画像のみ、詳細を開いた時に読込。一覧はSVG。初期の架空サンプルに写真は登録しない。将来ローカルWebP配信を追加する際は公開ワークフローの許可リストを更新する。

体験の公式リンク: official_url, booking_url, source_url, verified_at。公式確認済みのHTTPS URLを登録し、詳細画面で公式サイト・予約先・出典を区別して表示。未確認は null、架空のデータには実在URLを登録しない。

施設候補: id, name, area, mood, category, lat, lon, official_url, source_url, verified_at。座標は概略で直線距離の目安。年齢・料金・営業日未確認は施設案内として分離し、実際の体験検索の一致件数には含めない。端末の位置情報はメモリ内のみ保持。
