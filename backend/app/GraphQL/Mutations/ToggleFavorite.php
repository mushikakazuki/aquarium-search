<?php

namespace App\GraphQL\Mutations;

use App\Models\Favorite;
use Nuwave\Lighthouse\Execution\ResolveInfo;
use Nuwave\Lighthouse\Support\Contracts\GraphQLContext;

final readonly class ToggleFavorite
{
    /**
     * @param array{aquarium_id: int|string, type: string} $args
     * @return bool 登録された状態なら true、解除されたら false
     */
    public function __invoke(mixed $root, array $args, GraphQLContext $context, ResolveInfo $resolveInfo): bool
    {
        $type = strtolower($args['type']);

        $existing = Favorite::where('user_id', $context->user()->id)
            ->where('aquarium_id', $args['aquarium_id'])
            ->where('type', $type)
            ->first();

        if ($existing !== null) {
            $existing->delete();

            return false;
        }

        Favorite::create([
            'user_id' => $context->user()->id,
            'aquarium_id' => $args['aquarium_id'],
            'type' => $type,
        ]);

        return true;
    }
}
