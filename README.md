# InfraGuard

A beginner microservices project demonstrating communication between two containerized services using Docker networking.

## Screenshots

![Screenshot 1](img/1.png)

## Tech Stack

- React + Vite: Frontend
- Nginx: Serves the frontend and proxies API requests
- Node.js + Express: REST API for random quotes
- Docker: Containerization
- Docker Bridge Network: Inter-container communication

## Getting Started

Build images:

```bash
docker build -t quotes-api ./quotes-api
docker build -t web ./web
```

Create the network:

```bash
docker network create infraguard
```

Run the API:

```bash
docker run -d --name quotes-api --network infraguard -p 5000:5000 quotes-api
```

Run the web service:

```bash
docker run -d --name web --network infraguard -p 3000:3000 -e QUOTES_URL=http://quotes-api:5000/quote web
```

## Access

- Web Application: http://localhost:3000
- API Quotes Endpoint : http://localhost:5000/quote
- API Health Check: http://localhost:5000/health

## Key Concepts

- Separate Dockerfiles and containers for each service.
- Container communication through a user-defined Docker network.
- Service discovery using container names instead of IP addresses.
- API endpoint configured through the `QUOTES_URL` environment variable.
