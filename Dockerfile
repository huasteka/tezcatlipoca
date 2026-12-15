# syntax=docker/dockerfile:1

FROM node:24-slim

ENV APP_HOME=/home/tezcatlipoca/app

RUN npm install -g http-server@14.1.1

RUN mkdir -p ${APP_HOME}

WORKDIR ${APP_HOME}

COPY package.json package-lock.json ./

RUN npm ci && npm cache clean --force

COPY . .

ARG VITE_ZACATZONTLI_URL
ARG VITE_TEPOZTECATL_URL
ARG VITE_YACATECUHTLI_URL
ARG VITE_HUITZILOPOCHTLI_URL
RUN npm run build

EXPOSE 8080

CMD [ "http-server", "./dist" ]
