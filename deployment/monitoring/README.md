Monitoring components (Prometheus + Grafana) are included for basic observability.

Prometheus:
- Configuration: deployment/monitoring/prometheus.yml
- Scrapes backend Spring Boot /actuator/prometheus endpoint (enable actuator/prometheus in production)

Grafana:
- A basic dashboard file is provided in grafana_dashboard.json. Import it into Grafana or provision via provisioning files.

Notes:
- For production, secure Grafana (admin password), persist data and configure alerting rules.
