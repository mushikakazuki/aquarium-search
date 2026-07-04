<?php

namespace Database\Seeders;

use App\Models\Aquarium;
use App\Models\Tag;
use Illuminate\Database\Seeder;

class AquariumSeeder extends Seeder
{
    public function run(): void
    {
        $tags = collect([
            '大型水槽', 'イルカショー', 'シャチ', 'クラゲ', 'ペンギン',
            '屋内中心', '家族向け', 'デート向け', '雨OK', 'バリアフリー',
        ])->mapWithKeys(fn (string $name) => [$name => Tag::create(['name' => $name])->id]);

        // サンプルデータ（数値・詳細は開発用の概算ダミー）
        $aquariums = [
            [
                'data' => [
                    'name' => '沖縄美ら海水族館', 'prefecture' => '沖縄県', 'city' => '本部町',
                    'address' => '沖縄県国頭郡本部町石川424', 'latitude' => 26.694, 'longitude' => 127.878,
                    'description' => '巨大水槽「黒潮の海」でジンベエザメが泳ぐ、日本を代表する水族館。',
                    'opening_hours' => '8:30〜18:30', 'admission_fee_adult' => 2180, 'admission_fee_child' => 710,
                    'annual_pass_fee' => 4360, 'official_url' => 'https://example.com/churaumi',
                    'access_info' => '那覇空港から車で約2時間。記念公園前バス停から徒歩7分。',
                    'is_jaza_member' => false, 'annual_visitors' => 3000000, 'water_volume' => 7500,
                    'stay_minutes' => 180, 'indoor_rate' => 80,
                ],
                'tags' => ['大型水槽', '家族向け', '雨OK', 'バリアフリー'],
                'shows' => [
                    ['name' => 'ジンベエザメの給餌解説', 'start_time' => '15:00', 'duration_minutes' => 15, 'location' => '黒潮の海'],
                    ['name' => 'オキちゃん劇場（イルカショー）', 'start_time' => '11:00', 'duration_minutes' => 20, 'location' => 'オキちゃん劇場'],
                ],
            ],
            [
                'data' => [
                    'name' => '海遊館', 'prefecture' => '大阪府', 'city' => '大阪市',
                    'address' => '大阪府大阪市港区海岸通1-1-10', 'latitude' => 34.655, 'longitude' => 135.429,
                    'description' => '環太平洋をテーマにした世界最大級の都市型水族館。',
                    'opening_hours' => '10:00〜20:00', 'admission_fee_adult' => 2700, 'admission_fee_child' => 1400,
                    'annual_pass_fee' => 5400, 'official_url' => 'https://example.com/kaiyukan',
                    'access_info' => '大阪メトロ中央線 大阪港駅から徒歩5分。',
                    'is_jaza_member' => false, 'annual_visitors' => 2600000, 'water_volume' => 11000,
                    'stay_minutes' => 150, 'indoor_rate' => 95,
                ],
                'tags' => ['大型水槽', '屋内中心', 'デート向け', '雨OK'],
                'shows' => [
                    ['name' => 'カワウソのお食事タイム', 'start_time' => '11:30', 'duration_minutes' => 10, 'location' => '日本の森'],
                ],
            ],
            [
                'data' => [
                    'name' => '名古屋港水族館', 'prefecture' => '愛知県', 'city' => '名古屋市',
                    'address' => '愛知県名古屋市港区港町1-3', 'latitude' => 35.089, 'longitude' => 136.878,
                    'description' => 'シャチやベルーガに会える、日本最大級の延床面積を誇る水族館。',
                    'opening_hours' => '9:30〜17:30', 'admission_fee_adult' => 2030, 'admission_fee_child' => 1010,
                    'annual_pass_fee' => 5140, 'official_url' => 'https://example.com/nagoyaaqua',
                    'access_info' => '地下鉄名港線 名古屋港駅から徒歩5分。',
                    'is_jaza_member' => true, 'annual_visitors' => 2000000, 'water_volume' => 24000,
                    'stay_minutes' => 180, 'indoor_rate' => 90,
                ],
                'tags' => ['シャチ', 'イルカショー', '大型水槽', '家族向け', 'バリアフリー'],
                'shows' => [
                    ['name' => 'イルカパフォーマンス', 'start_time' => '10:30', 'duration_minutes' => 20, 'location' => 'メインプール'],
                    ['name' => 'シャチ公開トレーニング', 'start_time' => '13:00', 'duration_minutes' => 15, 'location' => 'シャチプール'],
                ],
            ],
            [
                'data' => [
                    'name' => '鴨川シーワールド', 'prefecture' => '千葉県', 'city' => '鴨川市',
                    'address' => '千葉県鴨川市東町1464-18', 'latitude' => 35.115, 'longitude' => 140.117,
                    'description' => 'シャチのパフォーマンスで有名な海のテーマパーク。',
                    'opening_hours' => '9:00〜17:00', 'admission_fee_adult' => 3300, 'admission_fee_child' => 2000,
                    'annual_pass_fee' => 6600, 'official_url' => 'https://example.com/kamoseaw',
                    'access_info' => 'JR安房鴨川駅から無料送迎バスで約10分。',
                    'is_jaza_member' => true, 'annual_visitors' => 900000, 'water_volume' => 11000,
                    'stay_minutes' => 240, 'indoor_rate' => 40,
                ],
                'tags' => ['シャチ', 'イルカショー', '家族向け'],
                'shows' => [
                    ['name' => 'シャチパフォーマンス', 'start_time' => '10:00', 'duration_minutes' => 20, 'location' => 'オーシャンスタジアム'],
                    ['name' => 'イルカパフォーマンス', 'start_time' => '12:00', 'duration_minutes' => 15, 'location' => 'サーフスタジアム'],
                    ['name' => 'ベルーガパフォーマンス', 'start_time' => '14:30', 'duration_minutes' => 15, 'location' => 'マリンシアター'],
                ],
            ],
            [
                'data' => [
                    'name' => '横浜・八景島シーパラダイス', 'prefecture' => '神奈川県', 'city' => '横浜市',
                    'address' => '神奈川県横浜市金沢区八景島', 'latitude' => 35.338, 'longitude' => 139.644,
                    'description' => '水族館・遊園地・ショッピングが揃う複合型レジャー施設。',
                    'opening_hours' => '10:00〜17:00', 'admission_fee_adult' => 3300, 'admission_fee_child' => 1900,
                    'annual_pass_fee' => 6600, 'official_url' => 'https://example.com/seaparadise',
                    'access_info' => 'シーサイドライン 八景島駅から徒歩すぐ。',
                    'is_jaza_member' => true, 'annual_visitors' => 1200000, 'water_volume' => 9000,
                    'stay_minutes' => 240, 'indoor_rate' => 60,
                ],
                'tags' => ['イルカショー', 'デート向け', '家族向け', '大型水槽'],
                'shows' => [
                    ['name' => '海の動物たちのショー', 'start_time' => '11:00', 'duration_minutes' => 25, 'location' => 'アクアスタジアム'],
                ],
            ],
            [
                'data' => [
                    'name' => 'すみだ水族館', 'prefecture' => '東京都', 'city' => '墨田区',
                    'address' => '東京都墨田区押上1-1-2 東京スカイツリータウン', 'latitude' => 35.710, 'longitude' => 139.810,
                    'description' => '東京スカイツリータウン内の完全屋内型水族館。ペンギンとクラゲが人気。',
                    'opening_hours' => '10:00〜20:00', 'admission_fee_adult' => 2500, 'admission_fee_child' => 1200,
                    'annual_pass_fee' => 5000, 'official_url' => 'https://example.com/sumida',
                    'access_info' => '東武スカイツリーライン とうきょうスカイツリー駅からすぐ。',
                    'is_jaza_member' => true, 'annual_visitors' => 1400000, 'water_volume' => 700,
                    'stay_minutes' => 90, 'indoor_rate' => 100,
                ],
                'tags' => ['クラゲ', 'ペンギン', '屋内中心', 'デート向け', '雨OK', 'バリアフリー'],
                'shows' => [
                    ['name' => 'ペンギンのごはんタイム', 'start_time' => '13:30', 'duration_minutes' => 15, 'location' => 'ペンギンプール'],
                ],
            ],
            [
                'data' => [
                    'name' => '鶴岡市立加茂水族館', 'prefecture' => '山形県', 'city' => '鶴岡市',
                    'address' => '山形県鶴岡市今泉字大久保657-1', 'latitude' => 38.762, 'longitude' => 139.730,
                    'description' => 'クラゲの展示種類数で世界的に知られる「クラゲドリーム館」。',
                    'opening_hours' => '9:00〜17:00', 'admission_fee_adult' => 1000, 'admission_fee_child' => 500,
                    'annual_pass_fee' => 2500, 'official_url' => 'https://example.com/kamo',
                    'access_info' => 'JR鶴岡駅からバスで約30分。',
                    'is_jaza_member' => true, 'annual_visitors' => 500000, 'water_volume' => 300,
                    'stay_minutes' => 90, 'indoor_rate' => 90,
                ],
                'tags' => ['クラゲ', '屋内中心', '雨OK'],
                'shows' => [
                    ['name' => 'クラゲ給餌解説', 'start_time' => '11:00', 'duration_minutes' => 10, 'location' => 'クラネタリウム'],
                    ['name' => 'アシカショー', 'start_time' => '14:00', 'duration_minutes' => 15, 'location' => '屋外プール'],
                ],
            ],
            [
                'data' => [
                    'name' => 'アクアマリンふくしま', 'prefecture' => '福島県', 'city' => 'いわき市',
                    'address' => '福島県いわき市小名浜字辰巳町50', 'latitude' => 36.943, 'longitude' => 140.905,
                    'description' => '「潮目の海」をテーマにした環境水族館。三角トンネルが有名。',
                    'opening_hours' => '9:00〜17:30', 'admission_fee_adult' => 1850, 'admission_fee_child' => 900,
                    'annual_pass_fee' => 4300, 'official_url' => 'https://example.com/aquamarine',
                    'access_info' => 'JR泉駅からバスで約15分。',
                    'is_jaza_member' => true, 'annual_visitors' => 800000, 'water_volume' => 2050,
                    'stay_minutes' => 120, 'indoor_rate' => 85,
                ],
                'tags' => ['大型水槽', '家族向け', 'バリアフリー', '雨OK'],
                'shows' => [
                    ['name' => 'トドのお食事タイム', 'start_time' => '10:30', 'duration_minutes' => 10, 'location' => '北の海獣エリア'],
                ],
            ],
        ];

        foreach ($aquariums as $entry) {
            $aquarium = Aquarium::create($entry['data']);
            $aquarium->tags()->attach(
                collect($entry['tags'])->map(fn (string $name) => $tags[$name])->all()
            );
            foreach ($entry['shows'] as $show) {
                $aquarium->shows()->create($show);
            }
        }
    }
}
