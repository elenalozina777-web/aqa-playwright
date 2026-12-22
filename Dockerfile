
FROM mcr.microsoft.com/playwright:v1.65.1-jammy

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

CMD ["npm", "test", "--", "--workers=1"]
