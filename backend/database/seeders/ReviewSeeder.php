<?php

namespace Database\Seeders;

use App\Models\Aquarium;
use App\Models\Review;
use App\Models\User;
use Illuminate\Database\Seeder;

class ReviewSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::where('is_admin', false)->first();
        $admin = User::where('is_admin', true)->first();

        $samples = [
            ['rating' => 5, 'comment' => 'ジンベエザメの大水槽は圧巻でした。何時間でも見ていられます。'],
            ['rating' => 4, 'comment' => 'ショーの完成度が高く、子どもも大喜びでした。'],
            ['rating' => 3, 'comment' => '展示は良かったですが、休日はかなり混雑します。'],
        ];

        foreach (Aquarium::all() as $i => $aquarium) {
            $sample = $samples[$i % count($samples)];
            Review::create([
                'user_id' => ($i % 2 === 0 ? $user : $admin)->id,
                'aquarium_id' => $aquarium->id,
                ...$sample,
            ]);
        }
    }
}
