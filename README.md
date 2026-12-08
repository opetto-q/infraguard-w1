# InfraGuard

A beginner microservices project demonstrating communication between two containerized services using Docker networking, with separate development and production environments.

## Screenshots

![Screenshot](img/1.png)

## Architecture

```text
                    (Docker Network: infraguard)
Browser → Web (React) → HTTP Request (QUOTES_URL) → quotes-api (Express)
```

## Tech Stack

- React + Vite: Frontend
- Nginx: Serves the frontend and proxies API requests in production
- Node.js + Express: REST API for random quotes
- TypeScript: Backend development
- pnpm: Package manager
- Docker: Containerization
- Docker Network: Inter-container communication

## Development and Production

Both frontend and backend Dockerfiles use multi-stage builds with two selectable targets:

| Stage  | Description                                                                      |
| ------ | -------------------------------------------------------------------------------- |
| `dev`  | Includes development dependencies and debugging tools. Uses development servers. |
| `prod` | Uses production dependencies and optimized runtime images.                       |

The `build` stage in the backend compiles TypeScript into JavaScript before creating the production image.

## Environment Variables

Create a `.env` file inside `quotes-api`:

```env
PORT=5000
```

The API container receives environment variables through Docker's `--env-file` option.

The web container receives its API URL through the `QUOTES_URL` environment variable at runtime.

## Run with Docker

### Development

Build both images:

```bash
docker build --target dev -t quotes-api:dev ./quotes-api
docker build --target dev -t web:dev ./web
```

Create the Docker network:

```bash
docker network create infraguard
```

Run both containers:

```bash
docker run -d --name quotes-api --network infraguard -p 5000:5000 --env-file ./quotes-api/.env quotes-api:dev
docker run -d --name web --network infraguard -p 3000:5173 web:dev
```

Access the application at http://localhost:3000.

### Production

Build both images:

```bash
docker build --target prod -t quotes-api:prod ./quotes-api
docker build --target prod -t web:prod ./web
```

Create the Docker network if it does not already exist:

```bash
docker network create infraguard
```

Run both containers:

```bash
docker run -d --name quotes-api --network infraguard -p 5000:5000 --env-file ./quotes-api/.env quotes-api:prod
docker run -d --name web --network infraguard -p 3000:3000 -e QUOTES_URL=http://quotes-api:5000/quote web:prod
```

Access the application at http://localhost:3000.

## Stop and Remove Containers

Stop both containers:

```bash
docker stop web quotes-api
```

Remove both containers:

```bash
docker rm web quotes-api
```

## Remove Images

Remove development images:

```bash
docker rmi web:dev quotes-api:dev
```

Remove production images:

```bash
docker rmi web:prod quotes-api:prod
```

## Remove Docker Network

```bash
docker network rm infraguard
```

## Access

| Service          | Development                  | Production                   |
| ---------------- | ---------------------------- | ---------------------------- |
| Web Application  | http://localhost:3000        | http://localhost:3000        |
| API Quotes       | http://localhost:5000/quote  | http://localhost:5000/quote  |
| API Health Check | http://localhost:5000/health | http://localhost:5000/health |

## Key Concepts

- Separate Dockerfiles and containers for each service.
- Docker multi-stage builds with development and production targets.
- TypeScript compilation for the production backend.
- Environment variable injection using Docker `--env-file`.
- Container communication through a user-defined Docker network.
- Service discovery using container names instead of IP addresses.
- Runtime API configuration through the `QUOTES_URL` environment variable.
