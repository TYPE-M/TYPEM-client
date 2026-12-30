# 1단계: 빌드
FROM node:24-slim AS build
WORKDIR /app
# 공유 미리보기에 쓰는 사이트 주소. 미리 만드는 화면에도 들어가서 빌드할 때도 필요하다.
ENV NEXT_TELEMETRY_DISABLED=1 SITE_URL=https://typem.https.gsmsv.site
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && mkdir -p public

# 2단계: 실행
FROM node:24-slim
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 TZ=Asia/Seoul HOSTNAME=0.0.0.0 PORT=3000 \
    SITE_URL=https://typem.https.gsmsv.site
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 3000
CMD ["node", "server.js"]
