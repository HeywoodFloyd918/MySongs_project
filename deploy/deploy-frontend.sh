#!/bin/bash
# Собирает фронтенд и выкладывает его в S3 за CloudFront. Запускается локально
# (Git Bash / Linux / macOS), нужен настроенный AWS CLI (aws login).
#
#   bash deploy/deploy-frontend.sh
set -euo pipefail
export MSYS_NO_PATHCONV=1   # Git Bash на Windows не должен превращать /index.html в C:/...

REGION="eu-north-1"
FRONT_BUCKET="my-songs-frontend-755376534970"
DISTRIBUTION_ID="E1UFEFR8THQ7Q2"

cd "$(dirname "$0")/.."

npm run build

# Файлы с хешем в имени (assets/index-abc123.js) никогда не меняются — кешируем на год.
# index.html — без кеша, чтобы пользователи сразу получали новую версию
aws s3 sync dist "s3://$FRONT_BUCKET" --region "$REGION" --delete \
  --exclude index.html --cache-control "public,max-age=31536000,immutable" --only-show-errors
aws s3 cp dist/index.html "s3://$FRONT_BUCKET/index.html" --region "$REGION" \
  --cache-control "no-cache" --only-show-errors

# Сбрасываем кеш CloudFront для index.html (первые 1000 путей в месяц бесплатно)
aws cloudfront create-invalidation --distribution-id "$DISTRIBUTION_ID" --paths "/index.html" \
  --query Invalidation.Id --output text

echo "Frontend deployed: https://d2tcom6qw1gdl2.cloudfront.net"
