<?php

namespace App\GraphQL\Mutations;

use App\Models\User;
use GraphQL\Error\Error;
use Illuminate\Support\Facades\Hash;

final readonly class Login
{
    /** @param array{email: string, password: string} $args */
    public function __invoke(mixed $root, array $args): array
    {
        $user = User::where('email', $args['email'])->first();

        if ($user === null || ! Hash::check($args['password'], $user->password)) {
            throw new Error('メールアドレスまたはパスワードが正しくありません');
        }

        return [
            'token' => $user->createToken('api')->plainTextToken,
            'user' => $user,
        ];
    }
}
