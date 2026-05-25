FROM node:20-alpine AS angular

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

FROM httpd:alpine

WORKDIR /usr/local/apache2/htdocs/

COPY --from=angular /app/dist/meisterbetrieb-website/browser .