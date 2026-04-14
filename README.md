# HNG DevOps Stage 1 - Personal API

A minimal REST API built with Node.js and Express.

## How to run locally

```bash
npm install
npm start
```

The API runs on port 3000 by default.

## Endpoints

### GET /
```json
{ "message": "API is running" }
```

### GET /health
```json
{ "message": "healthy" }
```

### GET /me
```json
{
  "name": "Mairo Gospel",
  "email": "mairogospel634@gmail.com",
  "github": "https://github.com/Gospelmairo"
}
```

## Live Deployment

https://mairogospel.duckdns.org
