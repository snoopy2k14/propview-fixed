# PropView – UK Property Portal

A full-stack Rightmove-style property portal built with **React 18**, **Spring Boot 3.2**, **MongoDB 7**, **Java 21**, **Docker** and **Kubernetes**.

---

## 🏗️ Architecture

```
propview/
├── backend/                    # Spring Boot 3.2 REST API
│   ├── src/main/java/com/propview/
│   │   ├── config/             # Security, MongoDB indexes, DataSeeder
│   │   ├── controller/         # REST controllers (Properties, Agents, Enquiries, Saved, Stats)
│   │   ├── dto/                # Request/Response DTOs
│   │   ├── exception/          # Global error handling
│   │   ├── model/              # MongoDB documents (Property, Agent, Enquiry, SavedProperty)
│   │   ├── repository/         # Spring Data MongoDB repositories
│   │   └── service/            # Business logic + email notifications
│   └── pom.xml
├── frontend/                   # React 18 SPA
│   ├── src/
│   │   ├── components/         # Navbar, Footer, PropertyCard, SearchBar, EnquiryForm
│   │   ├── hooks/              # Custom React Query hooks
│   │   ├── pages/              # Home, Properties, Property Detail, Agents, Saved, Contact
│   │   ├── styles/             # Global CSS design system (green/white Rightmove-style)
│   │   └── utils/              # API client, format helpers, session manager
│   └── package.json
├── k8s/                        # Kubernetes manifests
│   ├── 01-namespace-configmap.yaml
│   ├── 02-secrets.yaml         # ⚠️ Fill in before applying
│   ├── 03-mongodb.yaml         # StatefulSet + PVC + Service
│   ├── 04-backend.yaml         # Deployment + HPA (2-8 pods) + Service
│   ├── 05-frontend.yaml        # Deployment + HPA (2-6 pods) + Service
│   └── 06-ingress.yaml         # Ingress + TLS (cert-manager)
├── docker-compose.yml          # Full stack in Docker
├── docker-compose.dev.yml      # MongoDB only (recommended for Mac dev)
├── seed.js                     # MongoDB seed script
├── Makefile                    # All developer commands
└── README.md
```

---

## 🚀 Quick Start

### Option A – Local Dev (Recommended for Mac, avoids Docker SSL issues)

```bash
# Terminal 1: Start only MongoDB in Docker
make dev-db

# Terminal 2: Run Spring Boot backend
cd backend && mvn spring-boot:run

# Terminal 3: Run React frontend
cd frontend && npm install --legacy-peer-deps && npm start
```

Access:
- **Frontend** → http://localhost:3000
- **API** → http://localhost:8080
- **Swagger UI** → http://localhost:8080/swagger-ui.html

### Option B – Full Docker Compose

```bash
cp .env.example .env       # Edit with your email credentials
docker-compose up --build
```

---

## 📡 API Reference

### Properties
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/properties` | Search/filter (see params below) |
| GET | `/api/properties/featured` | Featured properties |
| GET | `/api/properties/{id}` | By ID |
| GET | `/api/properties/slug/{slug}` | By URL slug |
| GET | `/api/properties/agent/{agentId}` | By agent |
| POST | `/api/properties` | Create listing |
| PUT | `/api/properties/{id}` | Update listing |
| DELETE | `/api/properties/{id}` | Soft delete |

**Search query params:**
`location`, `listingType` (FOR_SALE/TO_RENT), `propertyType`, `minBedrooms`, `maxBedrooms`, `minPrice`, `maxPrice`, `minRent`, `maxRent`, `garden`, `parking`, `petsAllowed`, `newBuild`, `q` (text search), `page`, `size`, `sortBy`, `sortDir`

### Agents
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/agents` | All active agents |
| GET | `/api/agents/featured` | Featured agents |
| GET | `/api/agents/slug/{slug}` | By slug |
| POST | `/api/agents` | Create agent |
| PUT | `/api/agents/{id}` | Update agent |

### Enquiries
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/enquiries` | Submit enquiry (public) |
| GET | `/api/enquiries` | All enquiries |
| PATCH | `/api/enquiries/{id}/status` | Update status |
| GET | `/api/enquiries/property/{id}` | By property |

### Saved Properties
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/saved/{sessionId}` | Get saved list |
| POST | `/api/saved/toggle` | Save/unsave toggle |
| GET | `/api/saved/check/{sid}/{pid}` | Check if saved |

### Stats
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/stats` | Platform totals |

---

## 🎨 Frontend Pages

| Route | Page | Description |
|-------|------|-------------|
| `/` | HomePage | Hero search, featured sale & rent, popular areas, agents |
| `/properties` | PropertiesPage | Searchable listings with full filter panel |
| `/properties/:slug` | PropertyDetailPage | Gallery, specs, EPC, features, enquiry form |
| `/agents` | AgentsPage | Agent directory with ratings |
| `/saved` | SavedPage | Saved/favourited properties |
| `/contact` | ContactPage | Contact form |

---

## ☸️ Kubernetes Deployment

### Prerequisites
- A Kubernetes cluster (minikube, kind, GKE, EKS, AKS)
- `kubectl` configured
- Docker registry (Docker Hub, GHCR, ECR)
- Nginx Ingress Controller installed
- cert-manager installed (for TLS)

### Deploy steps

```bash
# 1. Build and push images
make k8s-build REGISTRY=ghcr.io/yourorg IMAGE_TAG=1.0.0

# 2. Update image names in k8s/04-backend.yaml and k8s/05-frontend.yaml

# 3. Fill in secrets (base64-encode your values)
nano k8s/02-secrets.yaml

# 4. Deploy everything
make k8s-deploy

# 5. Check status
make k8s-status
```

### Kubernetes Features
| Feature | Detail |
|---------|--------|
| **MongoDB** | StatefulSet with 5Gi PersistentVolumeClaim |
| **Backend pods** | 2 replicas, scales to 8 (CPU >70% or Memory >80%) |
| **Frontend pods** | 2 replicas, scales to 6 (CPU >75%) |
| **Zero-downtime** | RollingUpdate with `maxUnavailable: 0` |
| **Health probes** | Liveness, readiness, startup probes on all pods |
| **Init containers** | Backend waits for MongoDB to be healthy |
| **TLS** | Automatic Let's Encrypt via cert-manager |
| **Ingress** | `/api/*` → backend, `/*` → frontend |

### Useful Kubernetes commands

```bash
# View all pods
kubectl get pods -n propview

# View logs
make k8s-logs-backend

# Shell into backend pod
make k8s-shell-backend

# Seed data in Kubernetes
make seed-k8s

# Scale manually
kubectl scale deployment propview-backend -n propview --replicas=4

# Delete everything
make k8s-delete
```

---

## 🗄️ MongoDB Collections

### `properties`
Key fields: `listingType` (FOR_SALE/TO_RENT/SOLD/LET), `propertyType` (DETACHED/FLAT/etc), `status` (ACTIVE/UNDER_OFFER/SOLD/LET), `price`, `rentPcm`, `rentPpw`, `bedrooms`, `bathrooms`, `epcRating` (A-G), `councilTaxBand`, `featured`, `active`

### `agents`
Key fields: `name`, `slug`, `type` (ESTATE_AGENT/LETTINGS_AGENT/BOTH), `areasCovered`, `averageRating`, `totalReviews`

### `enquiries`
Key fields: `type` (VIEWING/INFO/OFFER/MORTGAGE/GENERAL), `status` (NEW/CONTACTED/VIEWING_BOOKED/CLOSED), `preferredViewingDate`, `preferredViewingTime`

### `saved_properties`
Keyed by anonymous `sessionId` (UUID stored in localStorage).

---

## ⚙️ Configuration

### Backend (`application.properties`)
```properties
spring.data.mongodb.uri=mongodb://localhost:27017/propview
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=your@gmail.com
spring.mail.password=your-app-password
app.enquiry.notification-email=admin@propview.com
app.cors.allowed-origins=http://localhost:3000
```

### Frontend (`.env`)
```env
REACT_APP_API_URL=http://localhost:8080/api
```

---

## 📦 Key Dependencies

### Backend
| Library | Version | Purpose |
|---------|---------|---------|
| Spring Boot | 3.2.3 | Core framework |
| Spring Data MongoDB | 3.2.3 | Database layer |
| Spring Security | 3.2.3 | CORS + auth |
| Spring Mail | 3.2.3 | Email notifications |
| Spring Actuator | 3.2.3 | Health endpoints (K8s probes) |
| Lombok | latest | Boilerplate reduction |
| SpringDoc OpenAPI | 2.3.0 | Swagger UI |
| jjwt | 0.12.3 | JWT tokens |

### Frontend
| Library | Version | Purpose |
|---------|---------|---------|
| React | 18 | UI framework |
| React Router | 6 | Client-side routing |
| TanStack Query | 5 | Data fetching + caching |
| Axios | 1.6 | HTTP client |
| React Hook Form + Yup | 7/1.4 | Forms + validation |
| React Toastify | 10 | Notifications |
| Lucide React | 0.358 | Icons |
| uuid | 9 | Anonymous session IDs |

---

## 🔒 Next Steps for Production

1. **Authentication** – Add JWT-protected admin routes for managing listings
2. **Image uploads** – Integrate Cloudinary or AWS S3 for property photos
3. **Maps** – Add Google Maps or Leaflet for property location display
4. **Saved search alerts** – Email users when new matching properties are listed
5. **Mortgage calculator** – Add a repayment calculator widget
6. **Reviews** – Agent review and rating system
7. **Analytics** – Integrate Posthog or Google Analytics

---

## 📄 License

© PropView. All rights reserved.
