# Imagem do protótipo em dois estágios (infrastructure-specification.md, security-design.md).
# Estágio 1: build de produção do Angular. Estágio 2: só o build e a configuração do nginx.
# Nada de provedor de nuvem: a imagem roda em qualquer infraestrutura de containers.

ARG NODE_VERSION=22

FROM node:${NODE_VERSION}-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npx ng build --configuration production

FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/prototipo/browser /usr/share/nginx/html
EXPOSE 80
