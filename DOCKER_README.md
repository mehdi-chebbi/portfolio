# Docker Deployment Guide

This guide explains how to deploy the Mehdi Chebbi portfolio application using Docker.

## Prerequisites

- Docker installed on your system
- Docker Compose (optional, but recommended)

## Quick Start

### Development Mode

```bash
# Build and run the container
docker-compose up --build

# Or run in detached mode
docker-compose up -d --build
```

The application will be available at `http://localhost:3000`

### Production Mode with Nginx

```bash
# Run with nginx reverse proxy
docker-compose --profile production up -d --build
```

The application will be available at:
- HTTP: `http://localhost`
- HTTPS: `https://localhost` (if SSL certificates are configured)

## Manual Docker Commands

### Build the Image

```bash
docker build -t mehdi-portfolio .
```

### Run the Container

```bash
docker run -d \
  --name mehdi-portfolio \
  -p 3000:3000 \
  --restart unless-stopped \
  mehdi-portfolio
```

### Stop and Remove Container

```bash
docker stop mehdi-portfolio
docker rm mehdi-portfolio
```

## Environment Variables

The application supports the following environment variables:

```bash
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3000
HOSTNAME=0.0.0.0
```

## SSL Configuration (Optional)

For production deployment with HTTPS:

1. Create SSL certificates directory:
```bash
mkdir ssl
```

2. Place your SSL certificates in the `ssl/` directory:
   - `cert.pem` - SSL certificate
   - `key.pem` - SSL private key

3. Uncomment SSL configuration in `nginx.conf`

## Docker Compose Profiles

The `docker-compose.yml` includes two profiles:

### Default Profile
- Runs only the Next.js application
- Port: 3000
- Command: `docker-compose up`

### Production Profile
- Runs Next.js application + Nginx reverse proxy
- Ports: 80 (HTTP), 443 (HTTPS)
- Command: `docker-compose --profile production up`

## Health Checks

The application includes health checks:
- HTTP: `GET /api/health`
- Container health check every 30 seconds

## Logs

View application logs:

```bash
docker-compose logs -f portfolio-app
```

View nginx logs (production mode):

```bash
docker-compose logs -f nginx
```

## Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Check what's using the port
   lsof -i :3000
   # Or use a different port
   docker run -p 3001:3000 mehdi-portfolio
   ```

2. **Build failures**
   ```bash
   # Clean build
   docker builder prune -a
   docker-compose build --no-cache
   ```

3. **Permission issues**
   ```bash
   # Ensure Docker has proper permissions
   sudo usermod -aG docker $USER
   # Log out and back in
   ```

### Container Management

```bash
# List running containers
docker ps

# List all containers
docker ps -a

# View container logs
docker logs mehdi-portfolio

# Access container shell
docker exec -it mehdi-portfolio sh

# Remove unused images
docker image prune
```

## Deployment to Cloud Services

### Docker Hub

```bash
# Tag the image
docker tag mehdi-portfolio your-dockerhub-username/mehdi-portfolio:latest

# Push to Docker Hub
docker push your-dockerhub-username/mehdi-portfolio:latest
```

### AWS ECS

1. Push image to ECR
2. Create ECS task definition
3. Deploy using ECS service

### Google Cloud Run

```bash
# Build and tag
gcloud builds submit --tag gcr.io/PROJECT-ID/mehdi-portfolio

# Deploy to Cloud Run
gcloud run deploy --image gcr.io/PROJECT-ID/mehdi-portfolio --platform managed
```

## Security Considerations

- Use environment variables for sensitive data
- Keep Docker and dependencies updated
- Use specific image tags instead of `latest`
- Implement proper SSL/TLS in production
- Configure firewall rules appropriately
- Use non-root user in containers (already configured)

## Support

For issues or questions:
- Check the container logs: `docker logs mehdi-portfolio`
- Verify port availability: `netstat -tulpn | grep :3000`
- Ensure Docker is running: `docker ps`