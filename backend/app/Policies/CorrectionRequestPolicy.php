<?php

namespace App\Policies;

use App\Models\User;

class CorrectionRequestPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->is_admin;
    }

    public function approve(User $user): bool
    {
        return $user->is_admin;
    }
}
