FROM node:22-alpine

WORKDIR /var/www/

COPY . .

# CMD ["npm", "run", "&& npm run postinstall && npm run build && start:dev"]
CMD ["sh", "-c", " npm run start:dev"]
# CMD ["sh", "-c", "npm run postinstall && npm run build && npm run start:prod"]

# CMD ["npm", "run", "start:prod"]
