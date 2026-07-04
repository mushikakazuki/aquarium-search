<?php

return [
    'paths' => ['graphql', 'api/*', 'sanctum/csrf-cookie'],
    'allowed_methods' => ['*'],
    // 開発環境: nginx 経由 (localhost) と Next.js 直接アクセス (localhost:3000)
    'allowed_origins' => ['http://localhost', 'http://localhost:3000', 'http://localhost:3001'],
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => false,
];
