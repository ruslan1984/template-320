FROM node:22-alpine

WORKDIR /var/www/

COPY package.json package-lock.json ./

COPY . .

CMD ["sh", "-c", "npm ci && npm run postinstall && npm run build"]


