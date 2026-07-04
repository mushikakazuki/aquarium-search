<?php

// Lighthouse のデフォルト設定への上書き（残りはパッケージ側の設定とマージされる）
return [
    // @guard / @auth のデフォルトガード。API トークン認証（Sanctum）を使用する
    'guards' => ['sanctum'],

    // DoS 対策: スキーマに循環参照があるため、深いネストのクエリを拒否する
    'security' => [
        'max_query_complexity' => 300,
        'max_query_depth' => 15,
        // 開発中はイントロスペクション有効（本番では ENABLED に変更を検討）
        'disable_introspection' => \GraphQL\Validator\Rules\DisableIntrospection::DISABLED,
    ],
];
