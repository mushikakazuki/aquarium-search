.PHONY: up down restart build logs ps \
        shell-frontend shell-backend shell-mysql \
        migrate fresh seed tinker \
        npm-install composer-install cache-clear \
        test-backend test-frontend lint

# ==================== Docker ====================

up:
	docker compose up -d

down:
	docker compose down

restart:
	docker compose restart

build:
	docker compose build --no-cache

logs:
	docker compose logs -f

ps:
	docker compose ps

# ==================== Shells ====================

shell-frontend:
	docker compose exec frontend sh

shell-backend:
	docker compose exec backend sh

shell-mysql:
	docker compose exec mysql mysql -u $${DB_USERNAME:-aquarium} -p$${DB_PASSWORD:-secret} $${DB_DATABASE:-aquarium_search}

# ==================== Laravel (Backend) ====================

migrate:
	docker compose exec backend php artisan migrate

fresh:
	docker compose exec backend php artisan migrate:fresh --seed

seed:
	docker compose exec backend php artisan db:seed

tinker:
	docker compose exec backend php artisan tinker

composer-install:
	docker compose exec backend composer install

cache-clear:
	docker compose exec backend php artisan cache:clear
	docker compose exec backend php artisan config:clear
	docker compose exec backend php artisan route:clear

# ==================== Next.js (Frontend) ====================

npm-install:
	docker compose exec frontend npm install

lint:
	docker compose exec frontend npm run lint

# ==================== Tests ====================

test-backend:
	docker compose exec backend php artisan test

test-frontend:
	docker compose exec frontend npm test -- --watchAll=false
