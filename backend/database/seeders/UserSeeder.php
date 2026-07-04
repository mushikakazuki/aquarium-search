<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // 開発用ダミーアカウント（本番では必ず削除・変更すること）
        User::create([
            'name' => '管理者',
            'email' => 'admin@example.com',
            'password' => 'password',
            'is_admin' => true,
        ]);

        User::create([
            'name' => 'テストユーザー',
            'email' => 'user@example.com',
            'password' => 'password',
            'is_admin' => false,
        ]);
    }
}
