<?php

namespace App\GraphQL\Mutations;

use App\Models\CorrectionRequest;
use GraphQL\Error\Error;

final readonly class ApproveCorrectionRequest
{
    /** @param array{id: int|string, status: string, admin_note?: string|null} $args */
    public function __invoke(mixed $root, array $args): CorrectionRequest
    {
        if (! in_array($args['status'], ['approved', 'rejected'], true)) {
            throw new Error('status は approved または rejected を指定してください');
        }

        $request = CorrectionRequest::findOrFail($args['id']);
        $request->update([
            'status' => $args['status'],
            'admin_note' => $args['admin_note'] ?? null,
        ]);

        return $request;
    }
}
