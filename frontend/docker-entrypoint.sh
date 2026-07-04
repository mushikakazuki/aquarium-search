#!/bin/sh
set -e

if [ ! -f "package.json" ]; then
    echo ">>> Initializing Next.js 12 project..."
    npx create-next-app@12 . \
        --typescript \
        --no-git \
        --use-npm \
        --yes

    echo ">>> Installing TailwindCSS..."
    npm install -D tailwindcss@3 postcss autoprefixer
    npx tailwindcss init -p

    echo ">>> Installing Apollo Client for GraphQL..."
    npm install @apollo/client graphql

    echo ">>> Frontend initialized!"
fi

if [ ! -d "node_modules" ] || [ -z "$(ls -A node_modules 2>/dev/null)" ]; then
    echo ">>> Installing npm packages..."
    npm install
fi

echo ">>> Starting Next.js development server..."
exec npm run dev
