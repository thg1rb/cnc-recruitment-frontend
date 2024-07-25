FROM node:20-alpine AS builder
WORKDIR /cnc-front

COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /cnc-front
COPY --from=builder /cnc-front/package.json .
COPY --from=builder /cnc-front/package-lock.json .
COPY --from=builder /cnc-front/next.config.js ./
COPY --from=builder /cnc-front/public ./public
COPY --from=builder /cnc-front/.next/standalone ./
COPY --from=builder /cnc-front/.next/static ./.next/static
EXPOSE 3000
ENTRYPOINT ["npm", "run", "start-prod"]
