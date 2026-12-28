#!/bin/sh
set -e

echo "🔧 Running database migration..."
prisma db push --skip-generate

echo "🌱 Seeding database..."
tsx src/db/seed.ts

echo "🚀 Starting server..."
exec tsx src/index.ts
