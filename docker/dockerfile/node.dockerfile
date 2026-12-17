FROM node:22-alpine

WORKDIR /var/www/

COPY . .


CMD ["npm", "run", "start:prod"]
