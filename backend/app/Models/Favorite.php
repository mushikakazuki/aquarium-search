<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Favorite extends Model
{
    // type: 'wishlist'（行きたい） | 'visited'（行った）
    protected $fillable = ['user_id', 'aquarium_id', 'type'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function aquarium(): BelongsTo
    {
        return $this->belongsTo(Aquarium::class);
    }
}
