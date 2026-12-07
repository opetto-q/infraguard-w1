# InfraGuard

A beginner microservices project demonstrating communication between two containerized services using Docker networking.

## Screenshots

![InfraGuard Screenshot](img/1.png)

## Architecture

```text
    Browser
        |
        v
Web (React + Nginx)
        |
        | HTTP Request
        | QUOTES_URL
        v
quotes-api (Express)
        |
  Docker Network
    infraguard
```

## Tech Stack

- React + Vite: Frontend
- Nginx: Serves the frontend and proxies API requests
- Node.js + Express: REST API for random quotes
- pnpm: Package manager
- Docker: Containerization
- Docker Network: Inter-container communication

## Environment Variables

Create a `.env` file inside `quotes-api`:

```env
PORT=5000
```

The web container receives its API URL through the `QUOTES_URL` environment variable at runtime.

## Run with Docker

Build both images from the project root:

```bash
docker build -t quotes-api ./quotes-api
docker build -t web ./web
```

Create the Docker network:

```bash
docker network create infraguard
```

Run the API container:

```bash
docker run -d --name quotes-api --network infraguard -p 5000:5000 quotes-api
```

Run the web container:

```bash
docker run -d --name web --network infraguard -p 3000:3000 -e QUOTES_URL=http://quotes-api:5000/quote web
```

## Access

- Web Application: http://localhost:3000
- API Quotes Endpoint: http://localhost:5000/quote
- API Health Check: http://localhost:5000/health

## Key Concepts

- Separate Dockerfiles and containers for each service.
- Container communication through a user-defined Docker network.
- Service discovery using container names instead of IP addresses.
- Runtime API configuration through the `QUOTES_URL` environment variable.
