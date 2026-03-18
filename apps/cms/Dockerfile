FROM node:20-alpine

WORKDIR /app

RUN corepack enable

COPY . .

RUN pnpm install --no-frozen-lockfile

EXPOSE 3001

CMD ["pnpm", "--filter", "@bank-dptaspen/cms", "dev"]
