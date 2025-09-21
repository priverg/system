# Deployment Guide - 좌석-예매-시스템-4f755b87

This guide describes deploying the system using Docker Compose and the provided CI/CD workflow (GitHub Actions).

Prerequisites
- Docker & docker-compose installed on the target host
- SSH access configured for the CI runner (Secrets: SSH_PRIVATE_KEY, SSH_USER, SSH_HOST, REMOTE_COMPOSE_PATH)
- Docker Hub credentials in GitHub secrets (DOCKERHUB_USERNAME, DOCKERHUB_ACCESS_TOKEN)
- Slack webhook in GitHub secrets (optional)

One-click deploy (CI)
- Push to main branch and GitHub Actions will build, test and push images, then SSH to the remote host to run docker-compose pull && docker-compose up -d.

Manual deploy (local host)
1. Build images:
   docker-compose build
2. Start:
   docker-compose up -d
3. Monitor logs:
   docker-compose logs -f

Rollback
- Use docker-compose pull to bring previous tags and restart, or use your image registry's tag-based rollback.

Backups
- Use deployment/scripts/backup.sh to dump the Postgres DB to backups/ directory.

Monitoring
- Prometheus is included in docker-compose for basic metrics scraping; Grafana is provided for dashboards.

Security Notes
- Secure SECRET keys and production DB credentials via environment secrets (do not commit .env with real secrets)
- Follow legal/compliance documents under /legal for data retention and privacy requirements