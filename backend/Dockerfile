FROM node:18-alpine

WORKDIR /app

# Install dependencies (production)
COPY package.json package-lock.json* ./
RUN npm ci --only=production || npm install --production

# Copy source
COPY . .

ENV PORT=4000
EXPOSE 4000

CMD ["node", "src/index.js"]
