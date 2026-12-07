# use node 24 alpine
FROM node:24-alpine

# set working directory
WORKDIR /app

# copy package files
COPY package*.json ./
COPY pnpm-lock.yaml ./

# enable pnpm
RUN corepack enable

# install dependencies
RUN pnpm install --frozen-lockfile --allow-build=esbuild

# copy application files
COPY . .

# expose application port
EXPOSE 5000

# start the application
CMD ["pnpm", "start"]