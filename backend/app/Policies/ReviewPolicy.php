<?php

namespace App\Policies;

use App\Models\Review;
use App\Models\User;

class ReviewPolicy
{
    public function update(User $user, Review $review): bool
    {
        return $review->user_id === $user->id;
    }

    public function delete(User $user, Review $review): bool
    {
        // 自分のレビュー、または管理者は全レビューを削除できる
        return $user->is_admin || $review->user_id === $user->id;
    }
}
