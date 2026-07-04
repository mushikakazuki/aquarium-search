<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CorrectionRequest extends Model
{
    // status: 'pending' | 'approved' | 'rejected'
    protected $fillable = ['user_id', 'aquarium_id', 'field_name', 'content', 'status', 'admin_note'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function aquarium(): BelongsTo
    {
        return $this->belongsTo(Aquarium::class);
    }
}
