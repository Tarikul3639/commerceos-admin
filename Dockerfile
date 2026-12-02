FROM node:24-alpine

WORKDIR /app
RUN corepack enable && corepack prepare pnpm@12.6.0 --activate

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
ARG BACKEND_URL=http://backend:5000
ARG NEXT_PUBLIC_APP_NAME=CommerceOS
ARG NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
ENV BACKEND_URL=${BACKEND_URL}
ENV NEXT_PUBLIC_APP_NAME=${NEXT_PUBLIC_APP_NAME}
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
RUN pnpm build

ENV NODE_ENV=production
ENV PORT=4000
ENV HOSTNAME=0.0.0.0
EXPOSE 4000

CMD ["pnpm", "exec", "next", "start", "-p", "4000", "-H", "0.0.0.0"]
