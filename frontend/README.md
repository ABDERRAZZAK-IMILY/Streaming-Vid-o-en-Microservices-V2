# 🎬 Streaming Vidéo en Microservices avec API REST

Application backend de streaming vidéo composée de microservices avec API REST.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Gateway Service (:8080)                   │
│                  Point d'entrée unique API                   │
└─────────────┬──────────────────────────┬────────────────────┘
              │                          │
   ┌──────────▼──────────┐    ┌──────────▼──────────┐
   │  Video Service      │    │  User Service        │
   │     (:8081)         │    │     (:8082)          │
   │  ┌──────────────┐   │    │  ┌──────────────┐   │
   │  │  PostgreSQL  │   │    │  │  PostgreSQL  │   │
   │  │  video_db    │   │    │  │  user_db     │   │
   │  └──────────────┘   │    │  └──────────────┘   │
   └──────────────────────┘    └──────────────────────┘
              │                          │
   ┌──────────▼──────────────────────────▼────────────┐
   │            Discovery Service (Eureka :8761)       │
   └──────────────────────┬───────────────────────────┘
              │
   ┌──────────▼──────────┐
   │  Config Service     │
   │     (:8888)         │
   │  ┌──────────────┐   │
   │  │  config-repo │   │
   │  │  (Git)       │   │
   │  └──────────────┘   │
   └──────────────────────┘
```

## Technologies

| Technologie | Usage |
|---|---|
| **Spring Boot 4.0.3** | Framework principal |
| **Spring Cloud 2025.1.0** | Eureka, Config, Gateway |
| **Spring Data JPA** | Accès aux données |
| **OpenFeign** | Communication inter-services |
| **PostgreSQL 15** | Base de données |
| **Docker & Docker Compose** | Conteneurisation |
| **Lombok** | Réduction du boilerplate |
| **JUnit 5 & Mockito** | Tests unitaires |

## Services

### 1. Discovery Service (Eureka) — Port 8761
Service de découverte permettant l'enregistrement et la résolution des services.

### 2. Config Service — Port 8888
Configuration centralisée via un repository Git local (`config-repo/`).

### 3. Gateway Service — Port 8080
Point d'entrée unique API avec routage vers les microservices via Eureka.

### 4. Video Service — Port 8081
Gestion CRUD des contenus vidéo.

### 5. User Service — Port 8082
Gestion des utilisateurs, watchlist, historique et statistiques de visionnage.
Communication avec video-service via OpenFeign.

## Entités

### Video
| Champ | Type |
|---|---|
| id | Long |
| title | String |
| description | String |
| thumbnailUrl | String |
| trailerUrl | String (YouTube embed) |
| duration | Integer |
| releaseYear | Integer |
| type | Enum: FILM, SERIE |
| category | Enum: ACTION, COMEDIE, DRAME, SCIENCE_FICTION, THRILLER, HORREUR |
| rating | Double |
| director | String |
| cast | String |

### User
| Champ | Type |
|---|---|
| id | Long |
| username | String (unique) |
| email | String (unique) |
| password | String |

### Watchlist
| Champ | Type |
|---|---|

|---|---|









```bash

```


```bash







# Tests unitaires user-service
cd user-service && ./mvnw test
```
```










