FROM oven/bun AS base

WORKDIR /usr/src/app


COPY ./packages  ./packages
COPY ./bun.lock  ./bun.lock
COPY ./package.json ./package.json
COPY ./turbo.json ./turbo,json
COPY ./apps/ws ./apps/ws


RUN bun install 
ENV DATABASE_URL="postgresql://dummy:dummy@localhost:5432/dummy"
RUN bun run db:generate

EXPOSE 8081

CMD [ "bun","run","start:ws" ]