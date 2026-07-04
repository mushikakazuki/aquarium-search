<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Show extends Model
{
    protected $fillable = ['aquarium_id', 'name', 'start_time', 'duration_minutes', 'location'];

    public function aquarium(): BelongsTo
    {
        return $this->belongsTo(Aquarium::class);
    }
}
