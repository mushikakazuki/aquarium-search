<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Tag extends Model
{
    protected $fillable = ['name'];

    public function aquariums(): BelongsToMany
    {
        return $this->belongsToMany(Aquarium::class);
    }
}
