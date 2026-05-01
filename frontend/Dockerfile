FROM node:20-alpine

# Force rebuild v2
WORKDIR /app

COPY package.json .
RUN npm install
RUN npm install -g serve

COPY . .
RUN npm run build

EXPOSE 3000

CMD sh -c "serve -s dist -l ${PORT:-3000}"
