FROM node:26.15.0-alpine3.24

ENV TZ="Europe/London"

USER root

RUN apk add --no-cache \
    openjdk17-jre-headless \
    curl \
    aws-cli

RUN apk add --no-cache jq

WORKDIR /app

COPY . .
RUN npm ci --ignore-scripts

ENTRYPOINT [ "./entrypoint.sh" ]
