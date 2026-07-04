<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Aquarium extends Model
{
    protected $table = 'aquariums';

    protected $fillable = [
        'name', 'prefecture', 'city', 'address', 'latitude', 'longitude',
        'description', 'opening_hours', 'admission_fee_adult', 'admission_fee_child',
        'annual_pass_fee', 'official_url', 'image_url', 'access_info',
        'is_jaza_member', 'annual_visitors', 'water_volume', 'stay_minutes', 'indoor_rate',
    ];

    protected function casts(): array
    {
        return [
            'is_jaza_member' => 'boolean',
            'latitude' => 'float',
            'longitude' => 'float',
        ];
    }

    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class);
    }

    public function shows(): HasMany
    {
        return $this->hasMany(Show::class);
    }

    public function tags(): BelongsToMany
    {
        return $this->belongsToMany(Tag::class);
    }

    // ===== 検索用スコープ（GraphQL の @scope から呼ばれる） =====

    public function scopeSearch(Builder $query, string $keyword): Builder
    {
        return $query->where(fn (Builder $q) => $q
            ->where('name', 'like', "%{$keyword}%")
            ->orWhere('description', 'like', "%{$keyword}%"));
    }

    public function scopeTagId(Builder $query, int|string $tagId): Builder
    {
        return $query->whereHas('tags', fn (Builder $q) => $q->where('tags.id', $tagId));
    }

    public function scopeSorted(Builder $query, string $sort): Builder
    {
        return match ($sort) {
            'POPULAR' => $query->orderByDesc('annual_visitors'),
            'RATING' => $query->withAvg('reviews', 'rating')->orderByDesc('reviews_avg_rating'),
            'NEWEST' => $query->orderByDesc('created_at'),
            default => $query->orderBy('id'),
        };
    }

    public function getAverageRatingAttribute(): ?float
    {
        $avg = $this->reviews()->avg('rating');

        return $avg === null ? null : round((float) $avg, 1);
    }

    public function getReviewCountAttribute(): int
    {
        return $this->reviews()->count();
    }
}
