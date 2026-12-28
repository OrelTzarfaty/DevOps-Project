# LaunchPad

A hands-on project for teammates who are new to DevOps.
It follows one small app from source code to a running Kubernetes deployment.

## How it works

```text
Browser → front (nginx) → api (Node.js) → db (PostgreSQL)
```

## What you will learn

- **Docker**: package an app into an image and run it
- **Docker Compose**: run several services as one system
- **Kubernetes**: keep an app running and make it reachable
- **Helm**: reuse one template for many services

## Quick start

You need Docker Desktop.

1. Create a `.env` file in this folder with a password for local use:

   ```text
   DB_PASSWORD=choose-a-password
   ```

2. Start everything:

   ```sh
   docker compose up -d --build
   ```

3. Open http://localhost:8090

Stop it with `docker compose down`.

## Project structure

| Path | What it is |
|---|---|
| `front/` | Web page and nginx config |
| `orders-api/` | Node.js API |
| `db/` | Database setup script |
| `k8s/` | Plain Kubernetes files |
| `charts/`, `values/` | Helm chart and its settings |

## Status

Done: Docker, Docker Compose, basic Kubernetes and Helm.
Planned: Python CLI, GitHub Actions, Argo CD.
