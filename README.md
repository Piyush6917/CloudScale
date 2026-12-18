# CloudScale — AWS Three-Tier Application Platform

CloudScale is a containerized inventory and order management platform designed to demonstrate modern cloud engineering, DevOps, and AWS deployment practices.

## Architecture

```text
                User
                  |
                  v
        React + TypeScript
          Nginx Container
                  |
                  v
             FastAPI
          Backend Container
                  |
                  v
             PostgreSQL
             Database
```

## Technology Stack

| Layer            | Technologies            |
| ---------------- | ----------------------- |
| Frontend         | React, TypeScript, Vite |
| Backend          | Python, FastAPI         |
| Database         | PostgreSQL              |
| ORM              | SQLAlchemy              |
| Migrations       | Alembic                 |
| Containerization | Docker                  |
| Orchestration    | Docker Compose          |
| Web Server       | Nginx                   |
| Testing          | Pytest                  |

## Features

- Product inventory management
- Create, read, update and delete products
- Search products by name or SKU
- Low-stock and out-of-stock filtering
- Inventory statistics and valuation
- REST API documentation with Swagger
- PostgreSQL data persistence
- Database schema migrations
- Multi-stage Docker builds
- Non-root backend container
- Docker health checks
- Health-based service dependencies
- Environment-based configuration

## Project Structure

```text
CloudScale/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── models/
│   │   ├── repositories/
│   │   ├── schemas/
│   │   └── services/
│   ├── migrations/
│   ├── tests/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── types/
│   └── Dockerfile
│
├── infrastructure/
├── docs/
├── docker-compose.yml
├── .gitignore
└── README.md
```

## Local Setup

### Prerequisites

- Python 3.14+
- Node.js 24+
- Docker Desktop
- PostgreSQL

### Environment Configuration

Create a local environment file:

```powershell
Copy-Item backend/.env.example backend/.env
```

Update the database credentials in `backend/.env`.

### Run with Docker Compose

From the project root:

```powershell
docker compose up -d --build
```

### Application URLs

| Service      | URL                          |
| ------------ | ---------------------------- |
| Frontend     | http://localhost:8080        |
| Backend API  | http://localhost:8001        |
| Swagger Docs | http://localhost:8001/docs   |
| Health Check | http://localhost:8001/health |

### Stop Containers

```powershell
docker compose down
```

## Automated Testing

Run backend tests:

```powershell
cd backend
python -m pytest -v
```

## AWS Deployment Roadmap

Planned production architecture:

- Amazon VPC
- Public and private subnets
- Application Load Balancer
- Amazon EC2 Auto Scaling
- Amazon ECR
- Amazon RDS for PostgreSQL
- Amazon S3
- Amazon CloudFront
- AWS IAM
- AWS Secrets Manager
- Amazon CloudWatch
- Terraform
- GitHub Actions CI/CD

## Project Status

**Current stage:** Local development and Docker container orchestration.

AWS infrastructure provisioning and CI/CD are planned future milestones.

---

Built as a cloud engineering portfolio project.
