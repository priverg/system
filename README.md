# 좌석-예매-시스템-4f755b87

This repository contains a minimal seat booking platform (backend: Java/Spring Boot, frontend: React).

Quick start (development - requires Docker):

1. Copy example env and adjust if needed:
   cp .env.example .env

2. Start services:
   ./deployment/scripts/start.sh

3. Check health:
   ./deployment/scripts/health-check.sh

4. Create a user and login (example):
   curl -X POST http://localhost:8080/api/users -H "Content-Type: application/json" -d '{"email":"user@example.com","password":"pass","name":"User"}'
   curl -X POST http://localhost:8080/api/auth/login -H "Content-Type: application/json" -d '{"email":"user@example.com","password":"pass"}'

Project structure highlights:
- backend/java-spring-boot: Spring Boot backend
- frontend: React frontend
- deployment/scripts: start/stop/restart/health-check/backup scripts
- deployment/monitoring: Prometheus/Grafana configs

For deployment and CI details see DEPLOYMENT.md and .github/workflows/ci-cd.yml