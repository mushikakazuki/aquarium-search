<?php

namespace App\GraphQL\Mutations;

use App\Models\User;

final readonly class Register
{
    /** @param array{name: string, email: string, password: string} $args */
    public function __invoke(mixed $root, array $args): array
    {
        $user = User::create([
            'name' => $args['name'],
            'email' => $args['email'],
            'password' => $args['password'],
            'is_admin' => false,
        ]);

        return [
            'token' => $user->createToken('api')->plainTextToken,
            'user' => $user,
        ];
    }
}
