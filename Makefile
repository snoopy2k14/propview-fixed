# ─── PropView Developer Makefile ───────────────────────────────────────────────

.PHONY: help dev dev-db dev-backend dev-frontend up down build logs clean \
        k8s-deploy k8s-delete k8s-status k8s-build seed seed-docker install

help:
	@echo ""
	@echo "  PropView – Available Commands"
	@echo "  ════════════════════════════════════════════════════"
	@echo ""
	@echo "  ── Local Dev (Recommended for Mac / first-time setup) ──"
	@echo "  make dev           Start MongoDB in Docker + show next steps"
	@echo "  make dev-db        Start MongoDB container only"
	@echo "  make dev-backend   Run Spring Boot locally (Java 21 + Maven)"
	@echo "  make dev-frontend  Run React app locally (Node 20+)"
	@echo "  make install       npm install for frontend"
	@echo ""
	@echo "  ── Full Docker Stack ──"
	@echo "  make up            Start all services with Docker Compose"
	@echo "  make build         Rebuild and start all Docker services"
	@echo "  make down          Stop all services"
	@echo "  make logs          Tail all service logs"
	@echo "  make clean         Remove all containers and volumes"
	@echo ""
	@echo "  ── Kubernetes ──"
	@echo "  make k8s-build     Build and push Docker images for K8s"
	@echo "  make k8s-deploy    Apply all Kubernetes manifests"
	@echo "  make k8s-status    Show pod/service/ingress status"
	@echo "  make k8s-delete    Delete all Kubernetes resources"
	@echo ""
	@echo "  ── Data ──"
	@echo "  make seed          Seed MongoDB locally"
	@echo "  make seed-docker   Seed MongoDB running in Docker"
	@echo ""

# ─── Recommended Local Dev ────────────────────────────────────────────────────
dev: dev-db
	@echo ""
	@echo "  ✅  MongoDB is running on localhost:27017"
	@echo ""
	@echo "  Open two more terminal tabs and run:"
	@echo "    Tab 2:  cd backend && mvn spring-boot:run"
	@echo "    Tab 3:  cd frontend && npm start"
	@echo ""
	@echo "  Frontend  → http://localhost:3000"
	@echo "  API       → http://localhost:8080"
	@echo "  Swagger   → http://localhost:8080/swagger-ui.html"
	@echo ""

dev-db:
	docker-compose -f docker-compose.dev.yml up -d
	@echo "✅  MongoDB started on localhost:27017"

dev-backend:
	cd backend && mvn spring-boot:run

dev-frontend:
	cd frontend && npm start

install:
	cd frontend && npm install --legacy-peer-deps

# ─── Full Docker Stack ────────────────────────────────────────────────────────
up:
	docker-compose up -d
	@echo "✅  All services started"
	@echo "    Frontend  → http://localhost:3000"
	@echo "    Backend   → http://localhost:8080"
	@echo "    Swagger   → http://localhost:8080/swagger-ui.html"

build:
	docker-compose up -d --build

down:
	docker-compose down
	docker-compose -f docker-compose.dev.yml down 2>/dev/null || true

logs:
	docker-compose logs -f

clean:
	docker-compose down -v --remove-orphans
	docker-compose -f docker-compose.dev.yml down -v 2>/dev/null || true

# ─── Kubernetes ───────────────────────────────────────────────────────────────
# Build images and push to your registry
# Set REGISTRY to your Docker Hub / GHCR / ECR registry
REGISTRY ?= your-registry
IMAGE_TAG ?= 1.0.0

k8s-build:
	@echo "Building backend image..."
	docker build -t $(REGISTRY)/propview-backend:$(IMAGE_TAG) ./backend
	@echo "Building frontend image..."
	docker build -t $(REGISTRY)/propview-frontend:$(IMAGE_TAG) ./frontend
	@echo "Pushing images..."
	docker push $(REGISTRY)/propview-backend:$(IMAGE_TAG)
	docker push $(REGISTRY)/propview-frontend:$(IMAGE_TAG)
	@echo "✅  Images pushed to $(REGISTRY)"

# Apply all manifests in order
k8s-deploy:
	@echo "Applying Kubernetes manifests..."
	kubectl apply -f k8s/01-namespace-configmap.yaml
	kubectl apply -f k8s/02-secrets.yaml
	kubectl apply -f k8s/03-mongodb.yaml
	@echo "Waiting for MongoDB to be ready..."
	kubectl wait --for=condition=ready pod -l app=propview-mongodb -n propview --timeout=120s
	kubectl apply -f k8s/04-backend.yaml
	kubectl apply -f k8s/05-frontend.yaml
	kubectl apply -f k8s/06-ingress.yaml
	@echo ""
	@echo "✅  Kubernetes deployment complete!"
	@echo "    Run 'make k8s-status' to check pod status"

k8s-status:
	@echo "\n── Pods ──────────────────────────────────────────"
	kubectl get pods -n propview -o wide
	@echo "\n── Services ──────────────────────────────────────"
	kubectl get svc -n propview
	@echo "\n── Ingress ───────────────────────────────────────"
	kubectl get ingress -n propview
	@echo "\n── HPA ───────────────────────────────────────────"
	kubectl get hpa -n propview

k8s-delete:
	kubectl delete namespace propview
	@echo "✅  All PropView Kubernetes resources deleted"

k8s-logs-backend:
	kubectl logs -f -l app=propview-backend -n propview --all-containers

k8s-logs-frontend:
	kubectl logs -f -l app=propview-frontend -n propview

k8s-shell-backend:
	kubectl exec -it -n propview $$(kubectl get pod -n propview -l app=propview-backend -o jsonpath='{.items[0].metadata.name}') -- /bin/sh

# ─── Data ─────────────────────────────────────────────────────────────────────
seed:
	mongosh propview seed.js

seed-docker:
	docker exec -i propview-mongodb mongosh propview < seed.js
	@echo "✅  Seed complete"

seed-k8s:
	kubectl exec -n propview $$(kubectl get pod -n propview -l app=propview-mongodb -o jsonpath='{.items[0].metadata.name}') -- mongosh propview --eval "$$(cat seed.js)"
