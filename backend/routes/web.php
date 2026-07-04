<?php

use Illuminate\Support\Facades\Route;

Route::get('/', fn () => response()->json([
    'app' => 'aquarium-search API',
    'graphql' => '/graphql',
]));
