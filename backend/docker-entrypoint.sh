#!/bin/sh
set -e

if [ ! -f "artisan" ]; then
    echo ">>> Initializing Laravel 11 project..."
    composer create-project laravel/laravel:^11 . \
        --no-interaction \
        --prefer-dist

    echo ">>> Installing Lighthouse (GraphQL for Laravel)..."
    composer require nuwave/lighthouse --no-interaction

    echo ">>> Publishing Lighthouse config..."
    php artisan lighthouse:publish-config

    echo ">>> Generating app key..."
    php artisan key:generate --no-interaction

    echo ">>> Creating GraphQL schema..."
    mkdir -p graphql
    cat > graphql/schema.graphql << 'SCHEMA'
"Aquarium search GraphQL API"

type Query {
    aquariums(
        prefecture: String @where(operator: "like", key: "prefecture")
        name: String @where(operator: "like", key: "name")
    ): [Aquarium!]! @paginate(defaultCount: 20)

    aquarium(id: ID! @eq): Aquarium @find

    reviews(aquarium_id: ID!): [Review!]! @all
}

type Mutation {
    login(email: String!, password: String!): AuthPayload
    logout: Boolean! @guard
    register(name: String!, email: String!, password: String!): AuthPayload

    createReview(
        aquarium_id: ID!
        rating: Int!
        comment: String
    ): Review! @guard @create

    updateReview(
        id: ID!
        rating: Int
        comment: String
    ): Review! @guard @update

    deleteReview(id: ID!): Review @guard @delete
}

type Aquarium {
    id: ID!
    name: String!
    prefecture: String!
    address: String
    latitude: Float
    longitude: Float
    description: String
    opening_hours: String
    admission_fee: String
    official_url: String
    is_jaza_member: Boolean!
    created_at: String!
    updated_at: String!
    reviews: [Review!]! @hasMany
    tags: [Tag!]! @belongsToMany
}

type Review {
    id: ID!
    rating: Int!
    comment: String
    user: User! @belongsTo
    aquarium: Aquarium! @belongsTo
    created_at: String!
}

type Tag {
    id: ID!
    name: String!
    aquariums: [Aquarium!]! @belongsToMany
}

type User {
    id: ID!
    name: String!
    email: String!
    is_admin: Boolean!
}

type AuthPayload {
    token: String
    user: User
}
SCHEMA

    echo ">>> Backend initialized!"
fi

if [ ! -d "vendor" ] || [ -z "$(ls -A vendor 2>/dev/null)" ]; then
    echo ">>> Installing Composer packages..."
    composer install --no-interaction
fi

if [ ! -f ".env" ]; then
    echo ">>> Creating .env from .env.example..."
    cp .env.example .env
fi

if ! grep -q "^APP_KEY=base64:" .env; then
    echo ">>> Generating app key..."
    php artisan key:generate --force --no-interaction
fi

echo ">>> Waiting for MySQL..."
until php -r "
try {
    new PDO(
        'mysql:host=' . getenv('DB_HOST') . ';port=' . getenv('DB_PORT') . ';dbname=' . getenv('DB_DATABASE'),
        getenv('DB_USERNAME'),
        getenv('DB_PASSWORD')
    );
    exit(0);
} catch (Exception \$e) {
    exit(1);
}
" 2>/dev/null; do
    printf '.'
    sleep 3
done
echo " connected!"

echo ">>> Running migrations..."
php artisan migrate --force --no-interaction || echo ">>> Migration skipped."

echo ">>> Starting Laravel development server..."
exec php artisan serve --host=0.0.0.0 --port=8000
