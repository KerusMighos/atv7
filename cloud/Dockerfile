FROM oven/bun:1 as frontend

WORKDIR /build

COPY frontend/package.json frontend/bun.lock ./

RUN bun install

COPY ./frontend .

RUN bun run build

# -----------


FROM oven/bun:1

WORKDIR /app

COPY backend/package.json backend/bun.lock ./

RUN bun install

COPY ./backend .

COPY --from=frontend ./build/build ./public

ENTRYPOINT ["bun", "run", "start"]