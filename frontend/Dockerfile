FROM node:20-alpine

WORKDIR /app
# Force cache bust for clean build
ENV CACHE_BUST=1

COPY package*.json ./
RUN npm install

COPY . .

CMD ["npm", "run", "dev"]
