# FAFVERSE - Backend Requirements Document
## Complete API Specification

**Version:** 1.0.0  
**Last Updated:** 2026-02-10  
**Project:** FAFVERSE - Personal AI Development Universe

---

## Table of Contents

1. [Overview](#overview)
2. [Base URL & Authentication](#base-url--authentication)
3. [Public Endpoints](#public-endpoints)
4. [Admin Endpoints](#admin-endpoints)
5. [WebSocket Events](#websocket-events)
6. [Data Models](#data-models)
7. [UI/UX Requirements](#uiux-requirements)
8. [Feature Flows](#feature-flows)

---

## Quick Summary

### Architecture Overview
- **Database:** Supabase (PostgreSQL + Realtime)
- **Auth:** Supabase Auth (JWT)
- **Storage:** Supabase Storage
- **AI:** OpenRouter API (multi-provider)
- **Backend:** Supabase Edge Functions
- **Real-time:** Supabase Realtime (WebSocket)

### Total Endpoints
- **Public:** 50+ endpoints
- **Admin:** 40+ endpoints
- **AI:** 4 endpoints
- **Crypto Trading:** 10+ endpoints
- **WebSocket Events:** 15+ events

### Flexible Agent System
Supports **multiple agent types**:
1. **Neural Processor** (AI/NLP) - sync mode
2. **SecurityScanner** (Security) - async mode ⭐
3. **Crypto Trading Agent** (Trading) - async/stream mode ⭐⭐
   - Technical Analysis
   - Automated Trading (Paper & Live)
   - Portfolio Management
   - Backtesting
   - Signal Generation
   - Arbitrage Detection
4. **Data Scraper** (Data Processing) - sync/async
5. **System Monitor** (Monitoring) - stream mode
6. **Custom Agents** - extensible

---

## Overview

FAFVERSE adalah platform AI Development Universe dengan tema cyber-brutalist yang terdiri dari 6 modul utama:

1. **Landing** - Hero page & introduction
2. **Core Dashboard** - Identity manifesto & skill visualization
3. **Lab** - AI experiments showcase & management
4. **Agents** - Autonomous agent orchestration
5. **Logs** - Technical blog & archive
6. **Vault** - File storage & asset management

### Technology Stack

- **Backend:** Supabase (PostgreSQL + Edge Functions)
- **Database:** PostgreSQL 15
- **Real-time:** Supabase Realtime
- **Storage:** Supabase Storage
- **Auth:** Supabase Auth (JWT)
- **API:** REST + GraphQL (optional)

---

## Supabase Setup

### 1. Project Configuration

```bash
# Install Supabase CLI
npm install -g supabase

# Initialize project
supabase init

# Start local development
supabase start

# Link to production
supabase link --project-ref <project-ref>
```

### 2. Environment Variables

```env
# Supabase Configuration
SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_ANON_KEY=<your-anon-key>
SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>
SUPABASE_JWT_SECRET=<your-jwt-secret>

# Database (for direct connections)
DATABASE_URL=postgresql://postgres:[password]@db.<project-ref>.supabase.co:5432/postgres

# Storage
STORAGE_BUCKET=fafverse-vault

# OpenRouter API (AI features)
OPENROUTER_API_KEY=your-openrouter-api-key
OPENROUTER_BASE_URL=https://openrouter.ai/api/v1

# AI Models Configuration
DEFAULT_AI_MODEL=anthropic/claude-3-sonnet
MAX_AI_TOKENS=4096
AI_TEMPERATURE=0.7
```

### 3. Database Setup

Run migrations in order:
```bash
# Create tables
supabase db push

# Apply RLS policies
supabase db reset
```

### 4. Storage Buckets

Create buckets via SQL or Dashboard:
```sql
-- Create vault bucket for files
insert into storage.buckets (id, name, public) 
values ('fafverse-vault', 'fafverse-vault', false);

-- Create experiments bucket for snapshots
insert into storage.buckets (id, name, public) 
values ('experiments', 'experiments', true);
```

### 5. Edge Functions Setup

```bash
# Create edge function
supabase functions new api

# Deploy edge function
supabase functions deploy api

# Set secrets
supabase secrets set OPENROUTER_API_KEY=your-openrouter-api-key
```

---

## Base URL & Authentication

### Base URL
```
Production:  https://api.fafverse.io/v1
Staging:     https://staging-api.fafverse.io/v1
Local:       http://localhost:3001/v1
```

### Authentication Methods

Supabase Auth menggunakan JWT dengan auto-refresh:

#### 1. Supabase Auth (Primary)
```typescript
// Client-side initialization
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
)

// Auth methods
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'password123'
})
```

#### 2. JWT Bearer Token
```
Authorization: Bearer <supabase_jwt_token>
```

#### 3. Service Role (Server-side only)
```typescript
const adminSupabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)
```

### Auth Endpoints (Supabase Native)

```
POST /auth/v1/signup                    # Register (Supabase Auth)
POST /auth/v1/token?grant_type=password # Login
POST /auth/v1/logout                    # Logout
POST /auth/v1/token?grant_type=refresh_token # Refresh
POST /auth/v1/recover                   # Forgot password
POST /auth/v1/user                      # Get/Update profile
```

### Row Level Security (RLS) Policies

```sql
-- Enable RLS on all tables
alter table users enable row level security;
alter table experiments enable row level security;

-- Users can only read their own data
create policy "Users can view own data"
  on users for select
  using (auth.uid() = id);

-- Public can read published posts
create policy "Public can view published posts"
  on posts for select
  using (published = true);

-- Admins can do everything
create policy "Admins have full access"
  on experiments for all
  using (auth.jwt() ->> 'role' = 'admin');
```

---

## Public Endpoints

### 1. System Status Endpoints

#### GET /system/status
Get overall system health and status.

**Response:**
```json
{
  "success": true,
  "data": {
    "status": "operational",
    "stability": 99.9,
    "uptime": "432:15:33",
    "uptime_seconds": 1556133,
    "threat_level": "MINIMAL",
    "version": "v4.0.1",
    "last_sync": "2026-02-10T08:30:00Z",
    "encryption": "AES-256-GCM",
    "latency_ms": 12,
    "core_load": 42
  }
}
```

#### GET /system/metrics
Get real-time system metrics.

**Response:**
```json
{
  "success": true,
  "data": {
    "cpu_usage": 42,
    "memory_usage": 68,
    "disk_usage": 84,
    "network_io": {
      "in": "1.2MB/s",
      "out": "890KB/s"
    },
    "active_connections": 127,
    "queue_depth": 3,
    "timestamp": "2026-02-10T14:30:00Z"
  }
}
```

#### GET /system/health
Health check endpoint for monitoring.

**Response:**
```json
{
  "status": "healthy",
  "checks": {
    "database": "ok",
    "cache": "ok",
    "queue": "ok",
    "storage": "ok"
  }
}
```

### 2. Core Dashboard Endpoints

#### GET /core/identity
Get identity manifesto and brand statement.

**Response:**
```json
{
  "success": true,
  "data": {
    "manifesto": "I am the interface between human intent and machine execution...",
    "tagline": "Personal AI Development Universe",
    "brand": {
      "name": "FAFVERSE",
      "logo_url": "/assets/logo.svg",
      "favicon": "/assets/favicon.ico"
    },
    "social_links": {
      "github": "https://github.com/fafverse",
      "twitter": "https://twitter.com/fafverse",
      "discord": "https://discord.gg/fafverse"
    }
  }
}
```

#### GET /core/skills/graph
Get skill nodes and connections for visualization.

**Response:**
```json
{
  "success": true,
  "data": {
    "nodes": [
      {
        "id": "core_identity",
        "label": "CORE_IDENTITY",
        "type": "center",
        "x": 400,
        "y": 300,
        "connections": ["ui_ux", "llm_arch", "rust_core"]
      },
      {
        "id": "ui_ux",
        "label": "UI/UX_NEURAL",
        "type": "skill",
        "x": 200,
        "y": 200,
        "level": 95,
        "connections": ["core_identity"]
      },
      {
        "id": "llm_arch",
        "label": "LLM_ARCH",
        "type": "skill",
        "x": 600,
        "y": 200,
        "level": 88,
        "connections": ["core_identity"]
      },
      {
        "id": "rust_core",
        "label": "RUST_CORE",
        "type": "skill",
        "x": 400,
        "y": 450,
        "level": 82,
        "connections": ["core_identity"]
      }
    ],
    "edges": [
      { "from": "core_identity", "to": "ui_ux" },
      { "from": "core_identity", "to": "llm_arch" },
      { "from": "core_identity", "to": "rust_core" }
    ]
  }
}
```

#### GET /core/projects/current
Get current active project details.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "proj_void_alpha",
    "name": "Project_VOID_ALPHA",
    "description": "Advanced neural interface with cyber-brutalist aesthetics",
    "progress": 74,
    "status": "in_progress",
    "started_at": "2026-01-15T00:00:00Z",
    "estimated_completion": "2026-03-01T00:00:00Z",
    "milestones": [
      { "name": "Design System", "completed": true },
      { "name": "Core Components", "completed": true },
      { "name": "Integration", "completed": false },
      { "name": "Testing", "completed": false }
    ]
  }
}
```

#### GET /core/deployments
Get deployment/version history.

**Response:**
```json
{
  "success": true,
  "data": {
    "deployments": [
      {
        "version": "V4.0.1",
        "date": "2026-02-08T14:30:00Z",
        "changes": ["UI refinements", "Performance optimization"],
        "status": "stable"
      },
      {
        "version": "V3.8.5",
        "date": "2026-01-25T09:15:00Z",
        "changes": ["New agent system", "Bug fixes"],
        "status": "stable"
      }
    ]
  }
}

### 4.5 Crypto Trading Endpoints (Public)

#### GET /crypto/prices
Get current crypto prices.

**Query Parameters:**
- `pairs`: Comma-separated pairs (BTC/USDT,ETH/USDT)
- `exchange`: binance, coinbase, etc.

**Response:**
```json
{
  "success": true,
  "data": {
    "prices": [
      {
        "pair": "BTC/USDT",
        "price": 45230.50,
        "change_24h": 2.5,
        "change_24h_usd": 1102.50,
        "volume_24h": 28500000000,
        "high_24h": 46100.00,
        "low_24h": 44100.00,
        "timestamp": "2026-02-10T15:30:00Z"
      },
      {
        "pair": "ETH/USDT",
        "price": 2850.75,
        "change_24h": -1.2,
        "change_24h_usd": -34.50,
        "volume_24h": 15200000000,
        "high_24h": 2920.00,
        "low_24h": 2800.00,
        "timestamp": "2026-02-10T15:30:00Z"
      }
    ]
  }
}
```

#### GET /crypto/market-data/:pair
Get OHLCV market data for charting.

**Query Parameters:**
- `timeframe`: 1m, 5m, 15m, 1h, 4h, 1d, 1w
- `limit`: Number of candles (max 1000)
- `exchange`: binance, coinbase, etc.

**Response:**
```json
{
  "success": true,
  "data": {
    "pair": "BTC/USDT",
    "timeframe": "1h",
    "exchange": "binance",
    "candles": [
      {
        "timestamp": "2026-02-10T15:00:00Z",
        "open": 45200.00,
        "high": 45350.00,
        "low": 45100.00,
        "close": 45230.50,
        "volume": 1250.5,
        "quote_volume": 56568232.50
      }
    ]
  }
}
```

#### GET /crypto/signals/public
Get public trading signals (anonimized).

**Query Parameters:**
- `pair`: Filter by pair
- `limit`: Number of signals

**Response:**
```json
{
  "success": true,
  "data": {
    "signals": [
      {
        "pair": "BTC/USDT",
        "signal": "BUY",
        "confidence": 0.82,
        "indicators": ["rsi_oversold", "macd_bullish"],
        "created_at": "2026-02-10T15:00:00Z"
      }
    ],
    "accuracy_30d": 68.5
  }
}
```

#### GET /crypto/exchanges
List supported exchanges.

**Response:**
```json
{
  "success": true,
  "data": {
    "exchanges": [
      {
        "id": "binance",
        "name": "Binance",
        "logo_url": "/assets/exchanges/binance.svg",
        "supported_pairs": ["BTC/USDT", "ETH/USDT", "SOL/USDT"],
        "features": ["spot", "margin", "futures"],
        "trading_fees": {
          "maker": 0.001,
          "taker": 0.001
        }
      },
      {
        "id": "coinbase",
        "name": "Coinbase Pro",
        "logo_url": "/assets/exchanges/coinbase.svg",
        "supported_pairs": ["BTC/USD", "ETH/USD"],
        "features": ["spot"],
        "trading_fees": {
          "maker": 0.005,
          "taker": 0.006
        }
      }
    ]
  }
}
```

#### GET /crypto/pairs
List available trading pairs.

**Query Parameters:**
- `exchange`: Filter by exchange
- `quote_currency`: USDT, USD, BTC

**Response:**
```json
{
  "success": true,
  "data": {
    "pairs": [
      {
        "symbol": "BTC/USDT",
        "base": "BTC",
        "quote": "USDT",
        "min_qty": 0.0001,
        "max_qty": 100,
        "price_precision": 2,
        "qty_precision": 4
      }
    ]
  }
}
```

### 5. Logs/Blog Endpoints

#### GET /logs/posts
List all blog posts/articles.

**Query Parameters:**
- `tag` (optional): Filter by tag
- `archive` (optional): Filter by month (YYYY-MM)
- `page` (optional): Page number
- `limit` (optional): Items per page
- `sort` (optional): Sort field

**Response:**
```json
{
  "success": true,
  "data": {
    "posts": [
      {
        "id": "post_001",
        "title": "The Architecture of Neural Interfaces",
        "description": "Exploring the design patterns behind modern neural network architectures...",
        "content": "Full article content...",
        "tags": ["Research", "Lab-02", "Architecture"],
        "author": "FAF",
        "published_at": "2026-02-08T10:00:00Z",
        "read_time_minutes": 8,
        "image_url": "/assets/posts/neural_arch.png",
        "views": 1247,
        "likes": 89
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 25,
      "total_pages": 3
    }
  }
}
```

#### GET /logs/posts/:id
Get single post details.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "post_001",
    "title": "The Architecture of Neural Interfaces",
    "slug": "architecture-neural-interfaces",
    "description": "Exploring the design patterns...",
    "content": "Full markdown content...",
    "tags": ["Research", "Lab-02", "Architecture"],
    "author": {
      "name": "FAF",
      "avatar": "/assets/avatar.png"
    },
    "published_at": "2026-02-08T10:00:00Z",
    "updated_at": "2026-02-08T10:00:00Z",
    "read_time_minutes": 8,
    "image_url": "/assets/posts/neural_arch.png",
    "related_experiments": ["exp_neural_synapse_v2"],
    "views": 1247,
    "likes": 89,
    "comments_count": 12
  }
}
```

#### GET /logs/related
Get related experiments for blog posts.

**Response:**
```json
{
  "success": true,
  "data": {
    "experiments": [
      {
        "id": "exp_neural_synapse_v2",
        "title": "Neural Synapse v2",
        "status": "running",
        "relevance_score": 0.95
      },
      {
        "id": "exp_terrain_gen",
        "title": "Procedural Terrain Gen",
        "status": "paused",
        "relevance_score": 0.72
      }
    ]
  }
}
```

#### GET /logs/archive
Get archive metadata with post counts by month.

**Response:**
```json
{
  "success": true,
  "data": {
    "archive": [
      {
        "month": "2026-02",
        "month_name": "February 2026",
        "count": 8
      },
      {
        "month": "2026-01",
        "month_name": "January 2026",
        "count": 12
      },
      {
        "month": "2025-12",
        "month_name": "December 2025",
        "count": 5
      }
    ],
    "total_posts": 25
  }
}
```

### 6. Vault/File Endpoints

#### GET /vault/structure
Get folder/file tree structure.

**Response:**
```json
{
  "success": true,
  "data": {
    "root": {
      "id": "folder_root",
      "name": "FAF_VAULT",
      "type": "root",
      "children": [
        {
          "id": "folder_engine",
          "name": "ENGINE",
          "type": "folder",
          "children": []
        },
        {
          "id": "folder_projects",
          "name": "PROJECTS",
          "type": "folder",
          "expanded": true,
          "children": [
            {
              "id": "folder_protocol_x",
              "name": "PROTOCOL_X",
              "type": "folder",
              "active": true
            },
            {
              "id": "folder_void_renderer",
              "name": "VOID_RENDERER",
              "type": "folder"
            },
            {
              "id": "folder_neural_v4",
              "name": "NEURAL_NET_V4",
              "type": "folder"
            }
          ]
        }
      ]
    }
  }
}
```

#### GET /vault/folders/:id/files
List files in a specific folder.

**Response:**
```json
{
  "success": true,
  "data": {
    "folder_id": "folder_protocol_x",
    "folder_name": "PROTOCOL_X",
    "path": ["FAF_VAULT", "PROJECTS", "PROTOCOL_X"],
    "files": [
      {
        "id": "file_core_module",
        "name": "CORE_MODULE.SH",
        "type": "script",
        "size": 24580,
        "size_formatted": "24.0 KB",
        "created_at": "2026-01-15T10:00:00Z",
        "modified_at": "2026-02-08T16:30:00Z",
        "is_private": true,
        "mime_type": "text/x-shellscript",
        "extension": "sh",
        "thumbnail_url": "/assets/icons/script.png"
      },
      {
        "id": "file_ui_mockup",
        "name": "UI_MOCKUP_01.PNG",
        "type": "image",
        "size": 1567800,
        "size_formatted": "1.5 MB",
        "created_at": "2026-01-20T14:00:00Z",
        "modified_at": "2026-01-20T14:00:00Z",
        "is_private": false,
        "mime_type": "image/png",
        "extension": "png",
        "thumbnail_url": "/vault/thumbnails/file_ui_mockup.png"
      }
    ],
    "total_files": 4,
    "total_size": 5234567
  }
}
```

#### GET /vault/files/:id
Get file metadata.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "file_core_module",
    "name": "CORE_MODULE.SH",
    "uid": "FAF-77-XJ9",
    "type": "script",
    "description": "Core initialization script for Protocol X",
    "size": 24580,
    "size_formatted": "24.0 KB",
    "created_at": "2026-01-15T10:00:00Z",
    "modified_at": "2026-02-08T16:30:00Z",
    "created_by": "FAF",
    "is_private": true,
    "mime_type": "text/x-shellscript",
    "checksum": "sha256:abc123...",
    "tags": ["core", "initialization", "protocol-x"],
    "versions": [
      {
        "version": "v1.0.4",
        "date": "2026-02-08T16:30:00Z",
        "changes": "Added error handling"
      },
      {
        "version": "v1.0.3",
        "date": "2026-02-05T10:00:00Z",
        "changes": "Optimized startup sequence"
      }
    ],
    "preview_url": "/vault/previews/file_core_module.txt",
    "download_url": "/vault/download/file_core_module"
  }
}
```

#### GET /vault/files/:id/download
Download file (stream).

**Headers:**
```
Content-Type: application/octet-stream
Content-Disposition: attachment; filename="CORE_MODULE.SH"
```

#### GET /vault/usage
Get storage usage statistics.

**Response:**
```json
{
  "success": true,
  "data": {
    "total_storage_gb": 100,
    "used_storage_gb": 84.5,
    "free_storage_gb": 15.5,
    "usage_percentage": 84,
    "by_type": {
      "scripts": 2.5,
      "images": 45.2,
      "data": 28.8,
      "archives": 8.0
    },
    "recent_uploads": 12,
    "archived_files": 45
  }
}
```

### 7. Sync/Command Endpoints

#### GET /sync/status
Get last sync timestamp.

**Response:**
```json
{
  "success": true,
  "data": {
    "last_sync": "2026-02-10T08:30:00Z",
    "status": "synced",
    "next_sync": "2026-02-10T14:30:00Z",
    "delta": "6 hours ago"
  }
}
```

#### POST /sync/initialize
Trigger synchronization process.

**Response:**
```json
{
  "success": true,
  "data": {
    "sync_id": "sync_001",
    "status": "in_progress",
    "started_at": "2026-02-10T14:30:00Z",
    "estimated_completion": "2026-02-10T14:35:00Z"
  }
}
```

#### GET /commands
Get available commands for Command Palette.

**Response:**
```json
{
  "success": true,
  "data": {
    "commands": [
      {
        "id": "cmd_init_terminal",
        "name": "Initialize Terminal",
        "shortcut": "Ctrl+T",
        "action": "open_terminal"
      },
      {
        "id": "cmd_view_build",
        "name": "View Latest Build",
        "shortcut": "Ctrl+B",
        "action": "navigate_to_build"
      }
    ],
    "agents": [
      {
        "id": "agent_aura",
        "name": "Aura",
        "type": "neural_agent"
      },
      {
        "id": "agent_sentinel",
        "name": "Sentinel",
        "type": "neural_agent"
      }
    ]
  }
}
```

---

## Admin Endpoints

### Authentication Required
All admin endpoints require admin privileges (role: `admin`).

### 1. System Management

#### GET /admin/system/config
Get system configuration.

**Response:**
```json
{
  "success": true,
  "data": {
    "maintenance_mode": false,
    "allowed_origins": ["https://fafverse.io"],
    "rate_limits": {
      "public": 100,
      "authenticated": 1000
    },
    "features": {
      "registration": true,
      "agents": true,
      "experiments": true
    }
  }
}
```

#### PUT /admin/system/config
Update system configuration.

#### POST /admin/system/maintenance
Toggle maintenance mode.

**Request Body:**
```json
{
  "enabled": true,
  "message": "System maintenance in progress",
  "estimated_duration": "30 minutes"
}
```

#### GET /admin/system/logs
Get system logs (admin view).

**Query Parameters:**
- `level`: error, warn, info, debug
- `service`: Filter by service name
- `start_date`: From date
- `end_date`: To date
- `limit`: Number of entries

**Response:**
```json
{
  "success": true,
  "data": {
    "logs": [
      {
        "timestamp": "2026-02-10T14:30:00Z",
        "level": "ERROR",
        "service": "agent_manager",
        "message": "Agent Neuro-01 connection timeout",
        "trace_id": "trace_123"
      }
    ],
    "total": 456
  }
}
```

### 2. User Management

#### GET /admin/users
List all users.

**Query Parameters:**
- `role`: Filter by role
- `status`: active, suspended, pending
- `search`: Search by name/email

**Response:**
```json
{
  "success": true,
  "data": {
    "users": [
      {
        "id": "user_001",
        "email": "admin@fafverse.io",
        "name": "Administrator",
        "role": "admin",
        "status": "active",
        "created_at": "2025-01-01T00:00:00Z",
        "last_login": "2026-02-10T08:00:00Z"
      }
    ],
    "pagination": {
      "total": 150
    }
  }
}
```

#### GET /admin/users/:id
Get user details.

#### PUT /admin/users/:id
Update user.

#### DELETE /admin/users/:id
Delete user.

#### POST /admin/users/:id/suspend
Suspend user account.

#### POST /admin/users/:id/activate
Activate user account.

### 3. Experiments Management

#### POST /admin/experiments
Create new experiment.

**Request Body:**
```json
{
  "title": "New Experiment",
  "description": "Description",
  "tags": ["PYTHON", "ML"],
  "technology_stack": ["Python 3.11"],
  "status": "idea"
}
```

#### PUT /admin/experiments/:id
Update experiment.

#### DELETE /admin/experiments/:id
Delete experiment.

#### POST /admin/experiments/:id/start
Start experiment.

#### POST /admin/experiments/:id/pause
Pause experiment.

#### POST /admin/experiments/:id/stop
Stop/terminate experiment.

#### POST /admin/experiments/:id/snapshots
Create manual snapshot.

### 4. Agents Management (Flexible)

#### GET /admin/agent-types
List all available agent types.

**Response:**
```json
{
  "success": true,
  "data": {
    "types": [
      {
        "id": "type_uuid",
        "type_key": "security_scanner",
        "name": "OpenClaw",
        "category": "security",
        "description": "Security scanning and penetration testing agent",
        "execution_mode": "async",
        "webhook_support": true,
        "config_schema": {
          "type": "object",
          "properties": {
            "target_scope": {"type": "string"},
            "scan_depth": {"type": "integer", "default": 3}
          }
        }
      }
    ]
  }
}
```

#### POST /admin/agents
Create new agent with type-specific configuration.

**Request Body (OpenClaw Example):**
```json
{
  "name": "OpenClaw Alpha",
  "signature_id": "CLAW-01",
  "agent_type_id": "type_uuid_openclaw",
  "description": "Security scanner for web applications",
  "capabilities": ["scanning", "pentest", "reporting"],
  "execution_mode": "async",
  "webhook_url": "https://fafverse.io/webhooks/openclaw",
  "configuration": {
    "target_scope": "*.fafverse.io",
    "scan_depth": 5,
    "modules": ["xss", "sqli", "csrf", "ssl"]
  },
  "schedule_enabled": false,
  "tags": ["security", "automated"]
}
```

**Request Body (AI Agent Example):**
```json
{
  "name": "Neuro-01",
  "signature_id": "NLP-77",
  "agent_type_id": "type_uuid_neural",
  "description": "Natural language processor",
  "execution_mode": "sync",
  "ai_provider": "openrouter",
  "ai_model": "anthropic/claude-3-sonnet",
  "configuration": {
    "temperature": 0.7,
    "max_tokens": 4096
  }
}
```

#### PUT /admin/agents/:id
Update agent configuration. Validates against agent_type schema.

#### DELETE /admin/agents/:id
Delete agent and all associated tasks/logs.

#### POST /admin/agents/:id/activate
Force activate agent.

#### POST /admin/agents/:id/deactivate
Force deactivate agent.

#### POST /admin/agents/:id/execute
Execute task on agent with flexible input.

**Request:**
```json
{
  "task_type": "single",
  "name": "Security Scan",
  "input_data": {
    "target": "https://example.com",
    "options": {
      "aggressive": false,
      "output_format": "json"
    }
  },
  "priority": 8,
  "async": true,
  "callback_url": "https://fafverse.io/callbacks/scan-result"
}
```

**Response (Async):**
```json
{
  "success": true,
  "data": {
    "task_id": "task_uuid",
    "status": "queued",
    "estimated_duration": "5 minutes",
    "webhook_url": "https://fafverse.io/webhooks/task-updates"
  }
}
```

#### GET /admin/agents/:id/tasks
Get all tasks for an agent.

#### GET /admin/agents/:id/tasks/:taskId
Get specific task details with results.

#### POST /admin/agents/:id/tasks/:taskId/cancel
Cancel running task.

#### GET /admin/agents/:id/sessions
Get agent session history.

#### POST /admin/agents/:id/webhooks
Configure webhooks for agent events.

**Request:**
```json
{
  "webhook_url": "https://example.com/webhook",
  "webhook_secret": "secret_key",
  "event_types": ["task.completed", "task.failed", "agent.error"]
}
```

### 4.5 Crypto Trading Management (Khusus Trading Agents)

#### GET /admin/crypto/agents/:id/performance
Get trading performance metrics.

**Response:**
```json
{
  "success": true,
  "data": {
    "agent_id": "agent_crypto_01",
    "period": "30d",
    "performance": {
      "total_return": 24.5,
      "total_trades": 45,
      "winning_trades": 28,
      "losing_trades": 17,
      "win_rate": 62.2,
      "avg_profit_per_trade": 85.50,
      "avg_loss_per_trade": -42.30,
      "profit_factor": 2.1,
      "sharpe_ratio": 1.65,
      "max_drawdown": -8.5
    },
    "by_pair": {
      "BTC/USDT": { "trades": 20, "pnl": 850 },
      "ETH/USDT": { "trades": 15, "pnl": 420 },
      "SOL/USDT": { "trades": 10, "pnl": -120 }
    },
    "daily_stats": [...]
  }
}
```

#### GET /admin/crypto/agents/:id/signals
Get all trading signals with filtering.

**Query Parameters:**
- `pair` (optional): Filter by trading pair
- `signal_type`: BUY, SELL, HOLD
- `executed`: true, false
- `from`: Date range start
- `to`: Date range end

**Response:**
```json
{
  "success": true,
  "data": {
    "signals": [
      {
        "id": "sig_001",
        "pair_symbol": "BTC/USDT",
        "signal_type": "BUY",
        "confidence": 0.82,
        "entry_price": 45230.50,
        "stop_loss": 43421.28,
        "take_profit": 48848.94,
        "risk_reward_ratio": 2.0,
        "indicators": {
          "rsi": 32.5,
          "macd": "bullish_crossover",
          "trend": "uptrend"
        },
        "executed": true,
        "executed_price": 45235.00,
        "created_at": "2026-02-10T09:00:00Z"
      }
    ],
    "summary": {
      "total_signals": 150,
      "buy_signals": 78,
      "sell_signals": 45,
      "hold_signals": 27,
      "accuracy": 68.5
    }
  }
}
```

#### GET /admin/crypto/agents/:id/positions
Get current and historical positions.

**Response:**
```json
{
  "success": true,
  "data": {
    "open_positions": [
      {
        "id": "pos_001",
        "pair_symbol": "BTC/USDT",
        "side": "LONG",
        "entry_price": 45230.50,
        "amount": 0.5,
        "current_price": 46100.00,
        "unrealized_pnl": 434.75,
        "unrealized_pnl_percent": 1.92,
        "stop_loss": 43421.28,
        "take_profit": 48848.94,
        "opened_at": "2026-02-10T09:00:00Z",
        "time_in_trade": "6h 30m"
      }
    ],
    "closed_positions": [...],
    "portfolio_summary": {
      "total_value": 25000,
      "available_balance": 15000,
      "allocated": 10000,
      "unrealized_pnl": 850,
      "realized_pnl_today": 320
    }
  }
}
```

#### POST /admin/crypto/agents/:id/backtest
Run backtest on historical data.

**Request:**
```json
{
  "pair": "BTC/USDT",
  "strategy": "grid_trading",
  "start_date": "2024-01-01",
  "end_date": "2024-12-31",
  "initial_capital": 10000,
  "parameters": {
    "grid_levels": 10,
    "grid_spacing": 0.02
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "backtest_id": "bt_001",
    "status": "running",
    "estimated_completion": "2026-02-10T16:00:00Z"
  }
}
```

#### GET /admin/crypto/backtests/:id
Get backtest results.

**Response:**
```json
{
  "success": true,
  "data": {
    "backtest_id": "bt_001",
    "summary": {
      "total_return": 34.5,
      "sharpe_ratio": 1.85,
      "max_drawdown": -12.3,
      "win_rate": 62.5,
      "total_trades": 156,
      "avg_trade_duration": "3.2 days"
    },
    "monthly_returns": [...],
    "trades": [...],
    "equity_curve": [...],
    "recommendation": "Strategy shows positive expectancy"
  }
}
```

#### POST /admin/crypto/agents/:id/live-trade
Execute live trade (switch from paper).

**Request:**
```json
{
  "api_key": "encrypted_api_key",
  "api_secret": "encrypted_api_secret",
  "confirmation": {
    "understand_risks": true,
    "max_loss_acceptable": 1000,
    "acknowledge": "I understand this will use real money"
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "status": "live_mode_activated",
    "warnings": [
      "Ensure you have set stop losses",
      "Start with small position sizes"
    ],
    "test_connection": {
      "status": "success",
      "balance": 5000.50,
      "currency": "USDT"
    }
  }
}
```

#### GET /admin/crypto/market-data
Get historical market data.

**Query Parameters:**
- `pair`: BTC/USDT
- `exchange`: binance
- `timeframe`: 1h, 4h, 1d
- `limit`: Number of candles

**Response:**
```json
{
  "success": true,
  "data": {
    "pair": "BTC/USDT",
    "timeframe": "1h",
    "candles": [
      {
        "timestamp": "2026-02-10T15:00:00Z",
        "open": 45200.00,
        "high": 45350.00,
        "low": 45100.00,
        "close": 45230.50,
        "volume": 1250.5
      }
    ]
  }
}
```

### 5. Blog/Logs Management

#### POST /admin/logs/posts
Create new blog post.

**Request Body:**
```json
{
  "title": "New Post",
  "slug": "new-post",
  "description": "Description",
  "content": "Markdown content",
  "tags": ["Research"],
  "image_url": "/assets/posts/image.png",
  "published": true
}
```

#### PUT /admin/logs/posts/:id
Update blog post.

#### DELETE /admin/logs/posts/:id
Delete blog post.

#### POST /admin/logs/posts/:id/publish
Publish post.

#### POST /admin/logs/posts/:id/unpublish
Unpublish post.

### 6. Vault/File Management

#### POST /admin/vault/folders
Create new folder.

**Request Body:**
```json
{
  "parent_id": "folder_projects",
  "name": "NEW_FOLDER"
}
```

#### PUT /admin/vault/folders/:id
Rename folder.

#### DELETE /admin/vault/folders/:id
Delete folder (recursive).

#### POST /admin/vault/files/upload
Upload file (admin can set private/public).

**Multipart Form:**
- `file`: File content
- `folder_id`: Target folder
- `is_private`: boolean
- `tags`: JSON array of tags

#### PUT /admin/vault/files/:id
Update file metadata.

#### DELETE /admin/vault/files/:id
Delete file permanently.

#### POST /admin/vault/files/:id/restore
Restore archived file.

#### GET /admin/vault/audit
Get file access audit log.

### 7. Analytics & Reporting

#### GET /admin/analytics/overview
Get platform overview analytics.

**Response:**
```json
{
  "success": true,
  "data": {
    "total_users": 150,
    "active_users_today": 45,
    "total_experiments": 24,
    "running_experiments": 8,
    "total_agents": 4,
    "active_agents": 3,
    "total_posts": 25,
    "storage_used_gb": 84.5,
    "api_calls_today": 125000
  }
}
```

#### GET /admin/analytics/traffic
Get traffic analytics.

#### GET /admin/analytics/experiments
Get experiments analytics.

#### GET /admin/analytics/agents
Get agents usage analytics.

---

## WebSocket Events

### Connection
```
wss://api.fafverse.io/v1/ws
```

### Authentication
Send auth message after connection:
```json
{
  "type": "auth",
  "token": "<jwt_token>"
}
```

### Events

#### Server → Client

##### system.status
Real-time system status updates.
```json
{
  "event": "system.status",
  "data": {
    "stability": 99.9,
    "uptime": "433:00:00",
    "threat_level": "MINIMAL",
    "timestamp": "2026-02-10T15:00:00Z"
  }
}
```

##### system.metrics
Real-time metrics updates.
```json
{
  "event": "system.metrics",
  "data": {
    "cpu_usage": 42,
    "memory_usage": 68,
    "latency_ms": 12,
    "timestamp": "2026-02-10T15:00:00Z"
  }
}
```

##### agent.status
Agent status changes.
```json
{
  "event": "agent.status",
  "data": {
    "agent_id": "agent_neuro_01",
    "status": "online",
    "previous_status": "standby",
    "timestamp": "2026-02-10T15:00:00Z"
  }
}
```

##### agent.log
Real-time agent logs.
```json
{
  "event": "agent.log",
  "data": {
    "agent_id": "agent_neuro_01",
    "level": "INFO",
    "message": "Task completed successfully",
    "timestamp": "2026-02-10T15:00:00Z"
  }
}
```

##### task.created
New task created.
```json
{
  "event": "task.created",
  "data": {
    "task_id": "task_457",
    "agent_id": "agent_security_01",
    "name": "Security Scan",
    "status": "queued",
    "created_at": "2026-02-10T15:00:00Z"
  }
}
```

##### task.updated
Task progress update.
```json
{
  "event": "task.updated",
  "data": {
    "task_id": "task_457",
    "agent_id": "agent_security_01",
    "status": "running",
    "progress": 45,
    "message": "Scanning endpoint: /api/users",
    "updated_at": "2026-02-10T15:05:00Z"
  }
}
```

##### task.completed
Task completed (success or failure).
```json
{
  "event": "task.completed",
  "data": {
    "task_id": "task_457",
    "agent_id": "agent_security_01",
    "status": "completed",
    "result_summary": {
      "vulnerabilities_found": 3,
      "risk_level": "medium"
    },
    "result_url": "https://storage.fafverse.io/results/task-457.json",
    "completed_at": "2026-02-10T15:30:00Z"
  }
}
```

##### experiment.update
Experiment progress updates.
```json
{
  "event": "experiment.update",
  "data": {
    "experiment_id": "exp_neural_synapse_v2",
    "status": "running",
    "progress": 75,
    "metrics": {
      "accuracy": 94.7,
      "loss": 0.021
    },
    "timestamp": "2026-02-10T15:00:00Z"
  }
}
```

##### experiment.snapshot
New snapshot created.
```json
{
  "event": "experiment.snapshot",
  "data": {
    "experiment_id": "exp_neural_synapse_v2",
    "snapshot_id": "snap_003",
    "timestamp": "2026-02-10T15:00:00Z"
  }
}
```

##### vault.upload
File upload notification.
```json
{
  "event": "vault.upload",
  "data": {
    "file_id": "file_new_upload",
    "name": "NEW_FILE.PY",
    "size": 1024,
    "uploaded_by": "FAF",
    "timestamp": "2026-02-10T15:00:00Z"
  }
}
```

#### Client → Server

##### subscribe
Subscribe to specific events.
```json
{
  "type": "subscribe",
  "channels": ["system.metrics", "agent.log"]
}
```

##### unsubscribe
Unsubscribe from events.
```json
{
  "type": "unsubscribe",
  "channels": ["agent.log"]
}
```

##### ping
Keep connection alive.
```json
{
  "type": "ping"
}
```

##### crypto.price.update
Real-time price update for trading pairs.
```json
{
  "event": "crypto.price.update",
  "data": {
    "pair": "BTC/USDT",
    "price": 45230.50,
    "change_24h": 2.5,
    "change_24h_usd": 1102.50,
    "high_24h": 46100.00,
    "low_24h": 44100.00,
    "volume_24h": 28500000000,
    "timestamp": "2026-02-10T15:30:00Z"
  }
}
```

##### crypto.signal.generated
New trading signal generated.
```json
{
  "event": "crypto.signal.generated",
  "data": {
    "signal_id": "sig_001",
    "agent_id": "agent_crypto_01",
    "pair": "BTC/USDT",
    "signal": "BUY",
    "confidence": 0.82,
    "entry_price": 45230.50,
    "stop_loss": 43421.28,
    "take_profit": 48848.94,
    "indicators": ["rsi_oversold", "macd_bullish"],
    "timestamp": "2026-02-10T15:30:00Z"
  }
}
```

##### crypto.position.update
Position P&L update.
```json
{
  "event": "crypto.position.update",
  "data": {
    "position_id": "pos_001",
    "agent_id": "agent_crypto_01",
    "pair": "BTC/USDT",
    "current_price": 46100.00,
    "unrealized_pnl": 434.75,
    "unrealized_pnl_percent": 1.92,
    "timestamp": "2026-02-10T15:30:00Z"
  }
}
```

##### crypto.trade.executed
Trade executed confirmation.
```json
{
  "event": "crypto.trade.executed",
  "data": {
    "trade_id": "trade_001",
    "agent_id": "agent_crypto_01",
    "pair": "BTC/USDT",
    "side": "BUY",
    "amount": 0.5,
    "price": 45230.50,
    "total": 22615.25,
    "trading_mode": "paper",
    "timestamp": "2026-02-10T15:30:00Z"
  }
}
```

##### crypto.portfolio.update
Portfolio value update.
```json
{
  "event": "crypto.portfolio.update",
  "data": {
    "agent_id": "agent_crypto_01",
    "total_value": 25000,
    "available_balance": 15000,
    "allocated": 10000,
    "unrealized_pnl": 850,
    "realized_pnl_today": 320,
    "timestamp": "2026-02-10T15:30:00Z"
  }
}
```

---

## Data Models

### User
```typescript
interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user' | 'viewer';
  avatar_url?: string;
  status: 'active' | 'suspended' | 'pending';
  created_at: string;
  updated_at: string;
  last_login?: string;
  preferences: UserPreferences;
}

interface UserPreferences {
  theme: 'dark' | 'light';
  notifications: boolean;
  language: string;
}
```

### Experiment
```typescript
interface Experiment {
  id: string;
  title: string;
  status: 'running' | 'paused' | 'idea' | 'terminated';
  description: string;
  full_description?: string;
  tags: string[];
  technology_stack: string[];
  created_at: string;
  updated_at: string;
  started_at?: string;
  completed_at?: string;
  metrics: ExperimentMetrics;
  resources: ResourceUsage;
  snapshots: {
    t_minus_1?: string;
    active?: string;
  };
}

interface ExperimentMetrics {
  accuracy?: number;
  loss?: number;
  iterations?: number;
  samples_processed?: number;
}

interface ResourceUsage {
  gpu_hours: number;
  memory_gb: number;
  storage_gb: number;
}
```

### Agent Types (Flexible Architecture)
```typescript
// Agent Type Definition
interface AgentType {
  id: string;
  type_key: string; // 'neural_processor', 'security_scanner', 'crypto_trader', dll
  name: string;
  description: string;
  category: 'ai' | 'trading' | 'security' | 'automation' | 'data_processing' | 'monitoring' | 'custom';
  icon?: string;
  color?: string;
  config_schema: JSONSchema7; // JSON Schema untuk validasi
  default_capabilities: string[];
  execution_mode: 'sync' | 'async' | 'webhook' | 'stream';
  webhook_support: boolean;
  stream_support: boolean;
  max_concurrent_tasks: number;
  timeout_seconds: number;
  created_at: string;
  updated_at: string;
}

// Agent Instance
interface Agent {
  id: string;
  agent_id: string;
  name: string;
  signature_id: string;
  agent_type_id: string;
  agent_type?: AgentType;
  status: 'online' | 'standby' | 'locked' | 'error' | 'maintenance';
  description: string;
  capabilities: string[];
  image_url?: string;
  
  // Execution Configuration
  execution_mode?: 'sync' | 'async' | 'webhook' | 'stream';
  webhook_url?: string;
  stream_endpoint?: string;
  
  // AI/ML Configuration (untuk AI agents)
  ai_model?: string;
  ai_provider?: 'openrouter' | 'openai' | 'anthropic';
  
  // External Integrations
  external_api_endpoint?: string;
  external_api_headers?: Record<string, string>;
  
  // Configuration (validated against agent_type.config_schema)
  configuration: Record<string, any>;
  
  // Metrics & Statistics
  metrics: AgentMetrics;
  stats: AgentStats;
  
  // Scheduling
  schedule_enabled: boolean;
  schedule_cron?: string;
  schedule_timezone: string;
  
  // Versioning
  version: string;
  agent_code?: string; // Custom code/script
  
  // Metadata
  tags: string[];
  priority: number;
  
  created_by?: string;
  created_at: string;
  updated_at: string;
}

interface AgentMetrics {
  current_load: number;
  queue_depth: number;
  memory_usage: number;
  cpu_usage?: number;
  active_threads?: number;
  latency_ms?: number;
}

interface AgentStats {
  total_tasks: number;
  successful_tasks: number;
  failed_tasks: number;
  avg_execution_time_ms: number;
  last_active?: string;
}

// Agent Task
interface AgentTask {
  id: string;
  task_id: string;
  agent_id: string;
  
  // Task Definition
  name: string;
  description?: string;
  task_type: 'single' | 'batch' | 'scheduled' | 'recurring' | 'streaming';
  
  // Input/Output
  input_data: Record<string, any>;
  output_data?: Record<string, any>;
  output_format: 'json' | 'text' | 'file' | 'stream';
  
  // Execution Status
  status: 'pending' | 'queued' | 'running' | 'paused' | 'completed' | 'failed' | 'cancelled';
  progress: number;
  
  // Timing
  scheduled_at?: string;
  started_at?: string;
  completed_at?: string;
  duration_ms?: number;
  
  // Retry Logic
  max_retries: number;
  retry_count: number;
  last_error?: string;
  
  // Results
  result_url?: string;
  result_size_bytes?: number;
  
  // Metadata
  metadata: Record<string, any>;
  created_by?: string;
  created_at: string;
  updated_at: string;
}

// Agent Session
interface AgentSession {
  id: string;
  agent_id: string;
  session_key: string;
  status: 'active' | 'paused' | 'closed';
  started_at: string;
  last_activity_at: string;
  ended_at?: string;
  tasks_completed: number;
  tasks_failed: number;
  current_task_id?: string;
  context_data: Record<string, any>;
  client_ip?: string;
  client_user_agent?: string;
}

// Agent Log
interface AgentLog {
  id: string;
  agent_id: string;
  task_id?: string;
  level: 'DEBUG' | 'INFO' | 'WARN' | 'ERROR' | 'CRITICAL';
  message: string;
  source?: string;
  line_number?: number;
  metadata: Record<string, any>;
  timestamp: string;
}

// Agent Webhook Configuration
interface AgentWebhook {
  id: string;
  agent_id: string;
  webhook_url: string;
  webhook_secret?: string;
  event_types: string[];
  is_active: boolean;
  last_triggered_at?: string;
  last_response_status?: number;
  failure_count: number;
  created_at: string;
}

// SecurityScanner Specific Types
interface SecurityScannerConfig {
  target_scope: string;
  scan_depth: number;
  modules: ('xss' | 'sqli' | 'csrf' | 'ssl' | 'headers' | 'ports' | 'directories' | 'endpoints')[];
  timeout_per_request: number;
  max_concurrent_requests: number;
  respect_robots_txt: boolean;
  user_agent: string;
}

interface SecurityScannerResult {
  scan_summary: {
    total_requests: number;
    vulnerabilities_found: number;
    risk_level: 'low' | 'medium' | 'high' | 'critical';
    scan_duration_ms: number;
  };
  vulnerabilities: {
    type: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    url: string;
    parameter?: string;
    evidence: string;
    remediation?: string;
  }[];
  report_url: string;
}

// Crypto Trading Specific Types
interface CryptoTradingConfig {
  exchange: 'binance' | 'coinbase' | 'kraken' | 'bybit' | 'kucoin' | 'okx';
  api_credentials?: {
    api_key: string;
    api_secret: string;
    passphrase?: string;
  };
  trading_mode: 'spot' | 'margin' | 'futures' | 'paper';
  trading_pairs: string[];
  strategy: {
    name: 'grid_trading' | 'momentum' | 'mean_reversion' | 'breakout' | 'scalping' | 'custom';
    parameters: Record<string, any>;
  };
  risk_management: {
    risk_level: 'conservative' | 'moderate' | 'aggressive';
    max_position_size_usd: number;
    max_open_positions: number;
    stop_loss_percent: number;
    take_profit_percent: number;
    trailing_stop: boolean;
    trailing_stop_percent: number;
    max_daily_loss?: number;
    max_drawdown_percent: number;
  };
  technical_analysis: {
    enabled: boolean;
    timeframes: string[];
    indicators: string[];
  };
  notifications: {
    on_trade: boolean;
    on_signal: boolean;
    on_error: boolean;
    profit_threshold: number;
  };
}

interface CryptoSignal {
  id: string;
  agent_id: string;
  pair_symbol: string;
  signal_type: 'BUY' | 'SELL' | 'HOLD';
  confidence: number;
  entry_price?: number;
  stop_loss?: number;
  take_profit?: number;
  risk_reward_ratio?: number;
  indicators: {
    rsi?: number;
    macd?: string;
    ema?: string;
    trend?: string;
    [key: string]: any;
  };
  reasoning: string;
  executed: boolean;
  executed_price?: number;
  created_at: string;
}

interface CryptoPosition {
  id: string;
  agent_id: string;
  pair_symbol: string;
  side: 'LONG' | 'SHORT';
  entry_price: number;
  amount: number;
  current_price?: number;
  unrealized_pnl?: number;
  unrealized_pnl_percent?: number;
  realized_pnl: number;
  stop_loss?: number;
  take_profit?: number;
  status: 'OPEN' | 'CLOSED';
  opened_at: string;
  closed_at?: string;
  time_in_trade?: string;
}

interface CryptoOrder {
  id: string;
  agent_id: string;
  signal_id?: string;
  pair_symbol: string;
  side: 'BUY' | 'SELL';
  order_type: 'MARKET' | 'LIMIT' | 'STOP_LIMIT';
  amount: number;
  price?: number;
  status: 'PENDING' | 'OPEN' | 'FILLED' | 'CANCELLED' | 'REJECTED';
  filled_amount: number;
  avg_fill_price?: number;
  exchange_order_id?: string;
  trading_mode: 'paper' | 'live';
  created_at: string;
  updated_at: string;
}

interface CryptoTradingStats {
  agent_id: string;
  date: string;
  starting_balance: number;
  ending_balance: number;
  total_trades: number;
  winning_trades: number;
  losing_trades: number;
  total_pnl: number;
  max_drawdown?: number;
  sharpe_ratio?: number;
  win_rate?: number;
}

interface CryptoPerformance {
  agent_id: string;
  period: string;
  performance: {
    total_return: number;
    total_trades: number;
    winning_trades: number;
    losing_trades: number;
    win_rate: number;
    avg_profit_per_trade: number;
    avg_loss_per_trade: number;
    profit_factor: number;
    sharpe_ratio: number;
    max_drawdown: number;
  };
  by_pair: Record<string, {
    trades: number;
    pnl: number;
  }>;
  daily_stats: Array<{
    date: string;
    pnl: number;
    trades: number;
  }>;
}

interface CryptoBacktestResult {
  backtest_id: string;
  summary: {
    total_return: number;
    sharpe_ratio: number;
    max_drawdown: number;
    win_rate: number;
    total_trades: number;
    avg_trade_duration: string;
  };
  monthly_returns: Array<{
    month: string;
    return: number;
  }>;
  trades: Array<{
    entry_date: string;
    exit_date: string;
    side: 'BUY' | 'SELL';
    pnl: number;
    pnl_percent: number;
  }>;
  equity_curve: Array<{
    date: string;
    equity: number;
  }>;
  recommendation: string;
}

interface MarketData {
  pair: string;
  timeframe: string;
  candles: Array<{
    timestamp: string;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
    quote_volume?: number;
  }>;
}

### BlogPost
```typescript
interface BlogPost {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  tags: string[];
  author: {
    name: string;
    avatar?: string;
  };
  published_at: string;
  updated_at: string;
  read_time_minutes: number;
  image_url?: string;
  related_experiments: string[];
  views: number;
  likes: number;
  comments_count: number;
  published: boolean;
}
```

### VaultFile
```typescript
interface VaultFile {
  id: string;
  name: string;
  uid: string;
  type: string;
  description?: string;
  size: number;
  created_at: string;
  modified_at: string;
  created_by: string;
  is_private: boolean;
  mime_type: string;
  extension: string;
  checksum: string;
  tags: string[];
  versions: FileVersion[];
  folder_id: string;
}

interface FileVersion {
  version: string;
  date: string;
  changes: string;
  created_by: string;
}

interface VaultFolder {
  id: string;
  name: string;
  parent_id?: string;
  type: 'root' | 'folder';
  children: (VaultFolder | VaultFile)[];
  created_at: string;
  updated_at: string;
}
```

### SystemSnapshot
```typescript
interface SystemSnapshot {
  id: string;
  experiment_id: string;
  timestamp: string;
  data: {
    node_state: string;
    activity_index: number;
    vectors: number[];
    anomaly_score: number;
    [key: string]: any;
  };
  metadata: {
    created_by: string;
    trigger: 'manual' | 'scheduled' | 'event';
  };
}
```

---

## UI/UX Requirements

### 1. Global Components

#### Command Palette (Ctrl+K)
- **Search functionality**: Real-time search across commands
- **Keyboard navigation**: Arrow keys + Enter
- **Categories**: Commands, Neural Agents, Quick Actions
- **Dynamic commands**: Fetch from `/commands` endpoint
- **Recent commands**: Show last 5 used commands
- **Shortcuts display**: Show keyboard shortcuts

**Required Endpoints:**
- `GET /commands` - Get available commands
- `POST /commands/execute` - Execute command (optional)

#### Navbar
- **System stability indicator**: Real-time updates from WebSocket
- **Navigation links**: Active state management
- **Terminal button**: Opens Command Palette
- **Notifications**: Badge with unread count
- **User avatar**: Profile dropdown

**Required Endpoints:**
- `WS system.status` - Real-time stability updates
- `GET /auth/me` - User profile

#### Sidebar
- **Navigation icons**: 5 main sections with tooltips
- **Active state**: Highlight current route
- **Power button**: System menu (restart, logout)

**Required Endpoints:**
- `POST /auth/logout` - Logout

### 2. Landing Page (`/`)

**UI Elements:**
- Animated neural link status badge
- Hero title with glow animation
- "ENTER VOID" CTA button
- Feature cards (Core, Lab, Agents)
- Footer with social links

**Required Endpoints:**
- None (static content)

**UX Flow:**
1. User lands on page
2. Sees animated status badge
3. Can click CTA to enter
4. Feature cards link to respective sections

### 3. Core Dashboard (`/core`)

**UI Elements:**
- Identity Manifesto section with Initialize Sync button
- Skill Graph (SVG visualization)
- Now Building card with progress bar
- Deployment Logs timeline
- System Metrics display

**Required Endpoints:**
- `GET /core/identity` - Manifesto content
- `GET /core/skills/graph` - Skill nodes data
- `GET /core/projects/current` - Current project
- `GET /core/deployments` - Deployment history
- `POST /sync/initialize` - Sync button action

**UX Flow:**
1. Load dashboard
2. Fetch and render skill graph
3. Display current project progress
4. Show deployment timeline
5. On "Initialize Sync" click:
   - Show loading state
   - Call POST /sync/initialize
   - Show success/error notification

**Skill Graph Features:**
- Interactive nodes (hover/click)
- Animated connections
- Center node always visible
- Zoom and pan (optional)

### 4. Lab View (`/lab`)

**UI Elements:**
- Filter tabs: All, Running, Idea, Paused (with counts)
- Experiment cards grid
- Card components:
  - Status badge (color-coded)
  - Title and description
  - Technology tags
  - Code preview or thumbnail
  - Details & Demo buttons
- ObservationModal (popup)
  - Before/after JSON diff
  - Node state visualization
  - Anomaly scores
  - Export logs button

**Required Endpoints:**
- `GET /lab/experiments?status={}` - List with filter
- `GET /lab/experiments/:id` - Experiment details
- `GET /lab/experiments/:id/snapshots` - Snapshots
- `POST /lab/experiments/:id/start` - Start experiment
- `POST /lab/experiments/:id/pause` - Pause experiment
- `GET /lab/experiments/:id/logs` - Export logs
- `WS experiment.update` - Real-time updates

**UX Flow:**
1. Load experiments list
2. Display filter counts from summary
3. On filter click:
   - Update active filter UI
   - Refetch with status parameter
4. On card Details click:
   - Open ObservationModal
   - Fetch snapshots
   - Show before/after comparison
5. On action button (start/pause):
   - Call respective endpoint
   - Update card status
   - Show notification

**Experiment Card States:**
- Running: Green pulse animation
- Paused: Yellow static
- Idea: Gray outline
- Terminated: Red strikethrough

### 5. Agents View (`/agents`)

**UI Elements:**
- **Metrics row:** System_Uptime, Active Agents, Queue Depth, Tasks Completed Today
- **Filter bar:**
  - Status dropdown (All, Online, Standby, Error, Maintenance)
  - Type dropdown (AI Agents, Security, Trading, etc.)
  - Category tabs (All, Neural, Security, Trading, Custom)
- **Create Agent Button:** Opens modal to select agent type
- **Agent cards grid:**
  - Agent image (type-specific icon)
  - Type badge (e.g., "AI", "Security", "Trading")
  - Status indicator (online/standby/locked/error/maintenance)
  - Signature ID
  - Name and description
  - Execution mode badge (sync/async/stream)
  - Capability tags
  - Stats: Total tasks, Success rate
  - Quick actions: ACTIVATE, CONFIGURE, VIEW LOGS
- **Live System Log stream** (filterable by agent)
- **Task Queue Panel:** Shows running/pending tasks

**Required Endpoints:**
- `GET /agents` - List agents with filtering
- `GET /agents/types` - Available agent types
- `GET /agents/:id` - Agent details
- `POST /agents/:id/execute` - Execute task (sync/async)
- `GET /agents/:id/tasks` - Agent task history
- `POST /agents/:id/tasks/:taskId/cancel` - Cancel task
- `POST /agents/:id/activate` - Activate agent
- `POST /agents/:id/deactivate` - Deactivate
- `GET /system/metrics` - System metrics
- `WS system.metrics` - Real-time metrics
- `WS agent.status` - Agent status changes
- `WS agent.log` - Live log stream
- `WS task.updated` - Task progress updates

**UX Flow:**
1. Load agents list with filters
2. Fetch available agent types
3. Fetch system metrics
4. Start WebSocket connections for real-time updates
5. **On agent card:**
   - Hover: Show quick actions
   - Click: Navigate to detail view
   - Type badge click: Filter by type
6. **On ACTIVATE button:**
   - Validate configuration
   - Call POST endpoint
   - Show loading spinner
   - Update status on success
7. **On EXECUTE button:**
   - Open task configuration modal
   - Show input fields based on agent type schema
   - Submit task (sync → show result, async → show task queue)
8. **Live updates:**
   - Task progress bars update via WebSocket
   - Log stream auto-scrolls
   - Status indicators pulse on changes

**Agent Type Specific UI:**

**AI Agents (Neural Processor):**
- Show model name (GPT-4, Claude, etc.)
- Quick chat interface
- Temperature/max_tokens sliders

**Security Agents (SecurityScanner):**
- Scan progress visualization
- Vulnerability count badges
- Report download buttons
- Last scan timestamp

**Trading Agents:**
- Live P&L display
- Open positions count
- Trading pair badge
- Exchange connection status

**Agent Status Visuals:**
- **Online:** Green pulse dot + "ONLINE" badge
- **Standby:** Yellow static dot + "STANDBY" badge
- **Locked:** Red lock icon + disabled controls
- **Error:** Red X icon + error message tooltip
- **Maintenance:** Orange wrench icon

**Agent Type Color Coding:**
- **AI Agents:** Purple gradient
- **Security:** Red gradient (SecurityScanner)
- **Trading:** Green gradient
- **Monitoring:** Blue gradient
- **Custom:** Gray gradient

### 5.5 Crypto Trading Dashboard (`/agents/:id/trading`) ⭐⭐

**UI Elements:**

#### Header Section
- **Agent Info Card:**
  - Trading mode badge (PAPER 🟡 / LIVE 🔴)
  - Agent name & signature ID
  - Exchange logo & connection status
  - Last update timestamp

- **Portfolio Summary:**
  - Total Portfolio Value (USD)
  - Available Balance
  - Allocated in Positions
  - Daily P&L (with % change)
  - All-time P&L

#### Main Dashboard Grid

**Left Column:**
- **Live Price Ticker:**
  - Selected pairs with 24h change
  - Mini sparkline charts
  - Color-coded (green up, red down)
  - Click to select for detailed view

- **Open Positions Table:**
  - Pair | Side | Entry | Current | Size | P&L | Actions
  - Real-time price updates
  - Progress bar for unrealized P&L
  - Close position button
  - Stop loss / Take profit levels

**Center Column:**
- **TradingView Chart Integration:**
  - Candlestick chart (selectable timeframe)
  - Technical indicators overlay (RSI, MACD, EMA)
  - Buy/Sell signal markers
  - Entry/exit points标注
  - Volume bars

- **Signal Feed:**
  - Latest generated signals
  - Confidence score (0-100%)
  - Signal type badge (BUY/SELL/HOLD)
  - Supporting indicators list
  - Execute button (paper/live)

**Right Column:**
- **Performance Stats:**
  - Win Rate (circular progress)
  - Total Trades count
  - Profit Factor
  - Sharpe Ratio
  - Max Drawdown
  - Average Trade Duration

- **Recent Trades:**
  - Trade history table
  - Timestamp, Pair, Side, P&L
  - Filter by date range
  - Export to CSV button

#### Control Panel (Bottom)
- **Quick Actions:**
  - "Analyze Market" button
  - "Generate Signals" button
  - "Backtest Strategy" button
  - Switch Paper/Live toggle
  - Emergency Stop All button (red)

- **Configuration Shortcut:**
  - Edit Strategy Parameters
  - Risk Management Settings
  - Notification Preferences

#### Modals & Overlays

**Market Analysis Modal:**
- Pair selector dropdown
- Timeframe selector (15m, 1h, 4h, 1d)
- Technical analysis checklist
- "Run Analysis" button with progress
- Results: Indicator values, trend analysis, recommendation

**Signal Execution Modal:**
- Signal details card
- Confidence meter
- Entry/Stop Loss/Take Profit levels
- Position size calculator
- "Execute Paper Trade" button
- "Execute Live Trade" button (with confirmation)

**Backtest Modal:**
- Date range picker
- Strategy selector
- Initial capital input
- Parameter tuning sliders
- "Run Backtest" button
- Results: Equity curve, metrics, trade list

**Configuration Panel:**
- Tab 1: Exchange & API Keys (encrypted)
- Tab 2: Strategy Parameters
- Tab 3: Risk Management
- Tab 4: Trading Pairs Selection
- Tab 5: Notifications

#### Real-time Updates (WebSocket)
- Price tick updates (every 1-5 seconds)
- Position P&L recalculation
- New signal notifications (sound + toast)
- Trade execution confirmations
- Portfolio value updates

**Required Endpoints:**
- `GET /crypto/prices` - Live prices
- `GET /crypto/market-data/:pair` - OHLCV data
- `GET /agents/:id` - Agent config
- `POST /agents/:id/execute` - Run analysis
- `GET /admin/crypto/agents/:id/positions` - Positions
- `GET /admin/crypto/agents/:id/signals` - Signals
- `GET /admin/crypto/agents/:id/performance` - Stats
- `WS price.updates` - Real-time prices
- `WS position.updates` - Position changes
- `WS signal.generated` - New signals

**UX Flow:**

1. **Dashboard Load:**
   ```
   Load agent configuration
   Fetch current prices
   Load open positions
   Fetch performance stats
   Connect WebSocket channels
   ```

2. **Market Analysis:**
   ```
   Click "Analyze Market"
   Select pair & timeframe
   Show loading spinner
   POST /agents/:id/execute
   Display results: indicators, trend, signals
   ```

3. **Execute Signal:**
   ```
   Click signal from feed
   Review signal details
   Adjust position size
   Click "Execute Paper Trade"
   Show confirmation toast
   Add to open positions table
   ```

4. **Monitor Position:**
   ```
   Watch P&L update in real-time
   Visual indicators near SL/TP levels
   Alert when approaching SL
   One-click close position
   ```

5. **Review Performance:**
   ```
   Switch to "Performance" tab
   View charts: Equity curve, Monthly returns
   Filter by time period (7d, 30d, 90d, All)
   Compare with buy & hold
   Export detailed report
   ```

**Visual Design:**

**Color Scheme:**
- **Profits:** Neon green (#00ff88)
- **Losses:** Neon red (#ff3366)
- **Neutral:** Cyan (#00f6ff)
- **Paper Trading:** Yellow badge
- **Live Trading:** Red badge with pulse
- **Chart:** Dark theme with neon gridlines

**Animations:**
- Price change: Number slide animation
- P&L updates: Color flash (green/red)
- Signal generation: Pulse animation on badge
- Trade execution: Success checkmark animation
- Loading states: Skeleton screens

**Responsive Behavior:**
- Desktop: 3-column layout
- Tablet: 2-column (chart + positions)
- Mobile: Stacked, tabbed interface

**Safety Features:**
- Paper trading mode indicator (always visible)
- Live mode confirmation dialog
- Emergency stop button
- Max position size warnings
- Daily loss limit alerts

### 6. Logs View (`/logs`)

**UI Elements:**
- Large "Logs." serif header
- Delta indicator card with last sync time
- Article feed with:
  - Date/timestamp
  - Tags
  - Title and description
  - Optional image
  - Reference system link
- Sidebar:
  - Related experiments list
  - "Enter the Lab" button
  - Archive section with monthly counts

**Required Endpoints:**
- `GET /logs/posts` - List posts
- `GET /logs/posts/:id` - Single post
- `GET /logs/related` - Related experiments
- `GET /logs/archive` - Archive counts
- `GET /sync/status` - Last sync time
- `POST /posts/:id/like` - Like post (optional)

**UX Flow:**
1. Load posts list
2. Fetch archive counts
3. Fetch related experiments
4. On post click:
   - Navigate to detail view
   - Load full content
5. On archive month click:
   - Filter posts by month
   - Update URL parameter
6. Infinite scroll or pagination

**Article Card Features:**
- Hover: Subtle lift effect
- Image: Lazy loading
- Tags: Clickable filters

### 7. Vault View (`/vault`)

**UI Elements:**
- Left sidebar (file tree):
  - FAF_VAULT root
  - ENGINE folder
  - PROJECTS folder (expandable)
  - Subfolders with active indicator
  - Storage usage bar
- Main grid:
  - Breadcrumb navigation
  - Upload Asset button
  - File cards:
    - Icon/type indicator
    - File name
    - Size and date
    - Private badge
    - Selection highlight
- Right sidebar (metadata inspector):
  - File preview
  - Name and UID
  - Version history
  - Download & Archive buttons

**Required Endpoints:**
- `GET /vault/structure` - Folder tree
- `GET /vault/folders/:id/files` - Files in folder
- `GET /vault/files/:id` - File metadata
- `GET /vault/files/:id/download` - Download
- `POST /vault/files` - Upload file
- `GET /vault/usage` - Storage stats
- `DELETE /vault/files/:id` - Delete

**UX Flow:**
1. Load vault structure
2. Expand PROJECTS folder by default
3. Load files in active folder
4. On folder click:
   - Update breadcrumb
   - Fetch files
   - Update URL
5. On file click:
   - Highlight selection
   - Show metadata in right panel
   - Load preview if available
6. On upload:
   - Show drag-drop zone or file picker
   - Upload progress indicator
   - Refresh file list on complete
7. On download:
   - Stream file download
   - Show progress

**File Card Visuals:**
- Selected: Cyan border highlight
- Private: Badge overlay
- Hover: Show action buttons

**Storage Bar:**
- Color gradient based on usage
- Warning at 90%
- Critical at 95%

---

## Agent Types & Usage Guide

### 1. Overview

FAFVERSE mendukung **berbagai jenis agent** yang dapat dikonfigurasi sesuai kebutuhan. Setiap agent type memiliki:
- **Config Schema** (JSON Schema untuk validasi konfigurasi)
- **Execution Mode** (sync, async, webhook, stream)
- **Capabilities** yang berbeda-beda

### 2. Built-in Agent Types

#### A. Neural Processor (AI Agent)
**Category:** AI  
**Execution Mode:** sync  
**Use Case:** NLP, text generation, analysis

**Configuration:**
```json
{
  "model": "anthropic/claude-3-sonnet",
  "temperature": 0.7,
  "max_tokens": 4096,
  "system_prompt": "You are a helpful AI assistant..."
}
```

**Example Usage:**
```typescript
// Create agent
const { data: agent } = await supabase
  .from('agents')
  .insert({
    name: 'Sentiment Analyzer',
    signature_id: 'SENT-01',
    agent_type_id: 'type_neural',
    configuration: {
      model: 'anthropic/claude-3-haiku',
      temperature: 0.3
    }
  })

// Execute task
const response = await fetch(`/api/agents/${agent.id}/execute`, {
  method: 'POST',
  body: JSON.stringify({
    task_type: 'single',
    input_data: {
      text: 'This product is amazing!',
      analysis_type: 'sentiment'
    },
    async: false
  })
})
```

---

#### B. SecurityScanner Agent ⭐
**Category:** Security  
**Execution Mode:** async  
**Use Case:** Penetration testing, vulnerability scanning, security audit

**Note:** Agent type ini terinspirasi oleh berbagai security scanning frameworks. Untuk implementasi aktual, bisa menggunakan tools seperti OWASP ZAP, Burp Suite API, atau custom security scanning engine.

**Configuration:**
```json
{
  "target_scope": "*.example.com",
  "scan_depth": 5,
  "modules": ["xss", "sqli", "csrf", "ssl", "headers", "ports"],
  "timeout_per_request": 30,
  "max_concurrent_requests": 50,
  "respect_robots_txt": true,
  "user_agent": "SecurityScanner/2.1.0"
}
```

**Available Modules:**
- `xss` - Cross-site scripting detection
- `sqli` - SQL injection detection
- `csrf` - CSRF vulnerability check
- `ssl` - SSL/TLS configuration analysis
- `headers` - Security headers check
- `ports` - Port scanning
- `directories` - Directory enumeration
- `endpoints` - API endpoint discovery

**Example Usage - SecurityScanner:**
```typescript
// 1. Create SecurityScanner agent
const { data: securityAgent } = await supabase
  .from('agents')
  .insert({
    name: 'Security Scanner Production',
    signature_id: 'SEC-PROD-01',
    agent_type_id: 'type_security_scanner',
    description: 'Security scanner for production environment',
    execution_mode: 'async',
    webhook_url: 'https://fafverse.io/webhooks/security-report',
    configuration: {
      "target_scope": "*.fafverse.io",
      "scan_depth": 3,
      "modules": ["xss", "sqli", "csrf", "ssl"],
      "timeout_per_request": 30
    }
  })

// 2. Execute security scan
const response = await fetch(`/api/agents/${securityAgent.id}/execute`, {
  method: 'POST',
  headers: { 'Authorization': `Bearer ${token}` },
  body: JSON.stringify({
    task_type: 'single',
    name: 'Weekly Security Scan',
    input_data: {
      target: 'https://app.fafverse.io',
      scan_config: {
        modules: ['xss', 'sqli', 'csrf'],
        depth: 3,
        aggressive: false
      },
      output_format: 'json',
      include_evidence: true
    },
    priority: 9,
    async: true,
    callback_url: 'https://fafverse.io/webhooks/security-report'
  })
})

// 3. Check task status
const checkStatus = async (taskId) => {
  const { data } = await supabase
    .from('agent_tasks')
    .select('*')
    .eq('id', taskId)
    .single()
  
  console.log(`Progress: ${data.progress}%`)
  return data
}

// 4. Handle webhook (when scan completes)
// Webhook payload:
{
  "event": "task.completed",
  "task_id": "task_uuid",
  "agent_id": "agent_uuid",
  "result": {
    "scan_summary": {
      "total_requests": 15000,
      "vulnerabilities_found": 3,
      "risk_level": "medium"
    },
    "vulnerabilities": [...],
    "report_url": "https://storage.fafverse.io/reports/scan-457.pdf"
  }
}
```

**SecurityScanner Scheduled Scan:**
```typescript
// Setup recurring scan
await supabase
  .from('agents')
  .update({
    schedule_enabled: true,
    schedule_cron: '0 2 * * 0', // Every Sunday at 2 AM
    schedule_timezone: 'Asia/Jakarta'
  })
  .eq('id', securityAgent.id)
```

**Available Modules:**
- `xss` - Cross-site scripting detection
- `sqli` - SQL injection detection
- `csrf` - CSRF vulnerability check
- `ssl` - SSL/TLS configuration analysis
- `headers` - Security headers check
- `ports` - Port scanning
- `directories` - Directory enumeration
- `endpoints` - API endpoint discovery

**Example Usage - OpenClaw:**
```typescript
// 1. Create SecurityScanner agent
const { data: securityAgent } = await supabase
  .from('agents')
  .insert({
    name: 'Security Scanner Production',
    signature_id: 'SEC-PROD-01',
    agent_type_id: 'type_security_scanner',
    description: 'Security scanner for production environment',
    execution_mode: 'async',
    webhook_url: 'https://fafverse.io/webhooks/security-scanner',
    configuration: {
      target_scope: '*.fafverse.io',
      scan_depth: 3,
      modules: ['xss', 'sqli', 'csrf', 'ssl'],
      timeout_per_request: 30
    }
  })

// 2. Execute security scan
const response = await fetch(`/api/agents/${securityAgent.id}/execute`, {
  method: 'POST',
  headers: { 'Authorization': `Bearer ${token}` },
  body: JSON.stringify({
    task_type: 'single',
    name: 'Weekly Security Scan',
    input_data: {
      target: 'https://app.fafverse.io',
      scan_config: {
        modules: ['xss', 'sqli', 'csrf'],
        depth: 3,
        aggressive: false
      },
      output_format: 'json',
      include_evidence: true
    },
    priority: 9,
    async: true,
    callback_url: 'https://fafverse.io/callbacks/security-report'
  })
})

// 3. Check task status
const checkStatus = async (taskId) => {
  const { data } = await supabase
    .from('agent_tasks')
    .select('*')
    .eq('id', taskId)
    .single()
  
  console.log(`Progress: ${data.progress}%`)
  return data
}

// 4. Handle webhook (when scan completes)
// Webhook payload:
{
  "event": "task.completed",
  "task_id": "task_uuid",
  "agent_id": "agent_uuid",
  "result": {
    "scan_summary": {
      "total_requests": 15000,
      "vulnerabilities_found": 3,
      "risk_level": "medium"
    },
    "vulnerabilities": [...],
    "report_url": "https://storage.fafverse.io/reports/scan-457.pdf"
  }
}
```

**SecurityScanner Scheduled Scan:**
```typescript
// Setup recurring scan
await supabase
  .from('agents')
  .update({
    schedule_enabled: true,
    schedule_cron: '0 2 * * 0', // Every Sunday at 2 AM
    schedule_timezone: 'Asia/Jakarta'
  })
  .eq('id', securityAgent.id)
```

---

#### C. Crypto Trading Agent ⭐⭐
**Category:** Trading  
**Execution Mode:** async/stream  
**Use Case:** Automated trading, market analysis, technical analysis, portfolio management, arbitrage, signals

**Configuration Schema:**
```json
{
  "type": "object",
  "properties": {
    "exchange": {
      "type": "string",
      "enum": ["binance", "coinbase", "kraken", "bybit", "kucoin", "okx"]
    },
    "api_credentials": {
      "type": "object",
      "properties": {
        "api_key": {"type": "string"},
        "api_secret": {"type": "string"},
        "passphrase": {"type": "string"}
      },
      "required": ["api_key", "api_secret"]
    },
    "trading_mode": {
      "type": "string",
      "enum": ["spot", "margin", "futures", "paper"],
      "default": "paper"
    },
    "trading_pairs": {
      "type": "array",
      "items": {"type": "string"},
      "default": ["BTC/USDT"]
    },
    "strategy": {
      "type": "object",
      "properties": {
        "name": {
          "type": "string",
          "enum": ["grid_trading", "momentum", "mean_reversion", "breakout", "scalping", "custom"]
        },
        "parameters": {"type": "object"}
      }
    },
    "risk_management": {
      "type": "object",
      "properties": {
        "risk_level": {"type": "string", "enum": ["conservative", "moderate", "aggressive"]},
        "max_position_size_usd": {"type": "number"},
        "max_open_positions": {"type": "integer", "default": 5},
        "stop_loss_percent": {"type": "number", "default": 5},
        "take_profit_percent": {"type": "number", "default": 10},
        "trailing_stop": {"type": "boolean", "default": false},
        "trailing_stop_percent": {"type": "number", "default": 3},
        "max_daily_loss": {"type": "number"},
        "max_drawdown_percent": {"type": "number", "default": 15}
      }
    },
    "technical_analysis": {
      "type": "object",
      "properties": {
        "enabled": {"type": "boolean", "default": true},
        "timeframes": {
          "type": "array",
          "items": {"type": "string"},
          "default": ["1h", "4h", "1d"]
        },
        "indicators": {
          "type": "array",
          "items": {"type": "string"},
          "default": ["rsi", "macd", "ema", "bollinger", "volume"]
        }
      }
    },
    "notifications": {
      "type": "object",
      "properties": {
        "on_trade": {"type": "boolean", "default": true},
        "on_signal": {"type": "boolean", "default": true},
        "on_error": {"type": "boolean", "default": true},
        "profit_threshold": {"type": "number", "default": 100}
      }
    }
  },
  "required": ["exchange", "trading_mode"]
}
```

**Available Trading Strategies:**
- `grid_trading` - Buy low, sell high in a price range
- `momentum` - Follow trend direction
- `mean_reversion` - Trade against extreme moves
- `breakout` - Enter on price breakouts
- `scalping` - Quick small-profit trades
- `custom` - User-defined strategy code

**Available Technical Indicators:**
- Price Action: `sma`, `ema`, `wma`
- Momentum: `rsi`, `macd`, `stochastic`, `cci`
- Volatility: `bollinger`, `atr`, `keltner`
- Volume: `volume`, `obv`, `vwap`, `mfi`
- Trend: `adx`, `supertrend`, `ichimoku`

**Example 1: Create Paper Trading Agent for Analysis**
```typescript
// 1. Create Crypto Trading Agent (Paper Trading for safe testing)
const { data: cryptoAgent } = await supabase
  .from('agents')
  .insert({
    name: 'BTC Swing Analyzer',
    signature_id: 'CRYPTO-01',
    agent_type_id: 'type_crypto_trader',
    description: 'Technical analysis and swing trading for BTC/USDT',
    execution_mode: 'async',
    webhook_url: 'https://fafverse.io/webhooks/crypto-signals',
    configuration: {
      exchange: 'binance',
      trading_mode: 'paper', // Start with paper trading!
      trading_pairs: ['BTC/USDT', 'ETH/USDT'],
      strategy: {
        name: 'momentum',
        parameters: {
          entry_rsi_threshold: 30,
          exit_rsi_threshold: 70,
          ema_fast: 9,
          ema_slow: 21
        }
      },
      risk_management: {
        risk_level: 'moderate',
        max_position_size_usd: 500,
        max_open_positions: 3,
        stop_loss_percent: 4,
        take_profit_percent: 8,
        trailing_stop: true,
        trailing_stop_percent: 2
      },
      technical_analysis: {
        enabled: true,
        timeframes: ['15m', '1h', '4h'],
        indicators: ['rsi', 'macd', 'ema', 'bollinger', 'volume']
      },
      notifications: {
        on_trade: true,
        on_signal: true,
        profit_threshold: 50
      }
    }
  })

console.log('✅ Crypto agent created:', cryptoAgent.id)
```

**Example 2: Market Analysis Task**
```typescript
// 2. Execute market analysis
const analysisTask = await fetch(`/api/agents/${cryptoAgent.id}/execute`, {
  method: 'POST',
  headers: { 
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    task_type: 'single',
    name: 'BTC Technical Analysis',
    input_data: {
      action: 'analyze_market',
      pair: 'BTC/USDT',
      timeframe: '4h',
      indicators: ['rsi', 'macd', 'ema', 'bollinger', 'fibonacci'],
      analysis_depth: 'detailed' // 'quick' | 'standard' | 'detailed'
    },
    priority: 8,
    async: true,
    callback_url: 'https://fafverse.io/callbacks/analysis-complete'
  })
})

const { data: task } = await analysisTask.json()
console.log('📊 Analysis task queued:', task.task_id)
```

**Example 3: Real-time Price Stream**
```typescript
// 3. Subscribe to real-time price updates (WebSocket)
const priceChannel = supabase
  .channel('crypto-prices')
  .on('broadcast', { event: 'price_update' }, (payload) => {
    const { pair, price, change_24h, volume } = payload
    
    // Update UI
    updatePriceDisplay(pair, price, change_24h)
    
    // Check for signals
    if (Math.abs(change_24h) > 5) {
      showPriceAlert(pair, change_24h)
    }
  })
  .subscribe()

// Or use agent's stream mode
await fetch(`/api/agents/${cryptoAgent.id}/stream`, {
  method: 'POST',
  body: JSON.stringify({
    stream_type: 'price_ticks',
    pairs: ['BTC/USDT', 'ETH/USDT'],
    interval: '1s'
  })
})
```

**Example 4: Generate Trading Signals**
```typescript
// 4. Generate buy/sell signals
const signalTask = await fetch(`/api/agents/${cryptoAgent.id}/execute`, {
  method: 'POST',
  body: JSON.stringify({
    task_type: 'single',
    name: 'Generate Trading Signals',
    input_data: {
      action: 'generate_signals',
      pairs: ['BTC/USDT', 'ETH/USDT', 'SOL/USDT'],
      strategy: 'momentum',
      min_confidence: 0.75, // 75% confidence threshold
      lookback_periods: 100
    },
    async: true
  })
})

// Webhook response when signals generated:
{
  "event": "task.completed",
  "task_id": "task_crypto_001",
  "result": {
    "signals": [
      {
        "pair": "BTC/USDT",
        "signal": "BUY",
        "confidence": 0.82,
        "entry_price": 45230.50,
        "stop_loss": 43421.28,
        "take_profit": 48848.94,
        "risk_reward_ratio": 2.0,
        "indicators": {
          "rsi": 32.5,
          "macd": "bullish_crossover",
          "ema": "price_above_ema21",
          "trend": "uptrend"
        },
        "reasoning": "RSI oversold (<35) + MACD bullish crossover + Price above EMA21"
      },
      {
        "pair": "ETH/USDT",
        "signal": "HOLD",
        "confidence": 0.45,
        "reasoning": "Mixed signals - RSI neutral, MACD flat"
      }
    ],
    "market_summary": {
      "btc_dominance": 52.3,
      "market_sentiment": "neutral_bullish",
      "fear_greed_index": 65
    }
  }
}
```

**Example 5: Backtest Strategy**
```typescript
// 5. Backtest strategy on historical data
const backtestTask = await fetch(`/api/agents/${cryptoAgent.id}/execute`, {
  method: 'POST',
  body: JSON.stringify({
    task_type: 'batch',
    name: 'Strategy Backtest',
    input_data: {
      action: 'backtest',
      pair: 'BTC/USDT',
      strategy: 'grid_trading',
      start_date: '2024-01-01',
      end_date: '2024-12-31',
      initial_capital: 10000,
      parameters: {
        grid_levels: 10,
        grid_spacing: 0.02 // 2%
      }
    },
    async: true
  })
})

// Backtest results:
{
  "success": true,
  "data": {
    "backtest_summary": {
      "total_return": 34.5,
      "total_return_usd": 3450,
      "sharpe_ratio": 1.85,
      "max_drawdown": -12.3,
      "win_rate": 62.5,
      "total_trades": 156,
      "profitable_trades": 97,
      "losing_trades": 59,
      "avg_trade_duration": "3.2 days",
      "best_trade": 8.5,
      "worst_trade": -4.2
    },
    "monthly_returns": [...],
    "equity_curve": [...],
    "trades": [...],
    "recommendation": "Strategy shows positive expectancy. Consider using with 2% risk per trade."
  }
}
```

**Example 6: Portfolio Analysis**
```typescript
// 6. Analyze current portfolio
const portfolioTask = await fetch(`/api/agents/${cryptoAgent.id}/execute`, {
  method: 'POST',
  body: JSON.stringify({
    task_type: 'single',
    name: 'Portfolio Health Check',
    input_data: {
      action: 'analyze_portfolio',
      include_correlations: true,
      risk_metrics: ['var', 'cvar', 'beta', 'sharpe'],
      rebalance_suggestions: true
    },
    async: false // Quick sync response
  })
})

const { data } = await portfolioTask.json()
console.log('Portfolio Analysis:', data.result)
```

**Example 7: Arbitrage Detection**
```typescript
// 7. Cross-exchange arbitrage scanning
const arbitrageTask = await fetch(`/api/agents/${cryptoAgent.id}/execute`, {
  method: 'POST',
  body: JSON.stringify({
    task_type: 'recurring', // Run continuously
    name: 'Arbitrage Scanner',
    input_data: {
      action: 'scan_arbitrage',
      pairs: ['BTC/USDT', 'ETH/USDT'],
      exchanges: ['binance', 'coinbase', 'kraken'],
      min_profit_percent: 0.5,
      include_fees: true
    },
    schedule: {
      interval: '30s', // Scan every 30 seconds
      duration: '1h'   // Run for 1 hour
    }
  })
})

// Arbitrage opportunity found:
{
  "event": "arbitrage.opportunity",
  "data": {
    "pair": "BTC/USDT",
    "buy_exchange": "kraken",
    "buy_price": 45120.00,
    "sell_exchange": "binance",
    "sell_price": 45350.00,
    "profit_percent": 0.51,
    "profit_usd": 115.20,
    "fees": 22.50,
    "net_profit": 92.70,
    "timestamp": "2026-02-10T15:30:00Z"
  }
}
```

**Scheduled Trading (Cron):**
```typescript
// Setup daily market scan
await supabase
  .from('agents')
  .update({
    schedule_enabled: true,
    schedule_cron: '0 9 * * *', // Every day at 9 AM
    schedule_timezone: 'Asia/Jakarta'
  })
  .eq('id', cryptoAgent.id)

// Auto-execute on schedule
await supabase
  .from('agent_schedules')
  .insert({
    agent_id: cryptoAgent.id,
    name: 'Daily Market Scan',
    task_config: {
      action: 'generate_signals',
      pairs: ['BTC/USDT', 'ETH/USDT'],
      min_confidence: 0.70
    },
    enabled: true
  })
```
      strategy: 'grid_trading',
      risk_level: 'conservative'
    }
  })

// Execute trade analysis
await fetch(`/api/agents/${trader.id}/execute`, {
  method: 'POST',
  body: JSON.stringify({
    task_type: 'single',
    input_data: {
      action: 'analyze_market',
      timeframe: '1h',
      indicators: ['rsi', 'macd', 'bollinger']
    }
  })
})
```

---

#### D. Data Scraper (Data Processing Agent)
**Category:** Data Processing  
**Execution Mode:** sync/async  
**Use Case:** Web scraping, data extraction, content aggregation

**Configuration:**
```json
{
  "source_url": "https://news.example.com",
  "selectors": {
    "title": "h1.article-title",
    "content": "div.article-content",
    "author": "span.author-name",
    "date": "time.publish-date"
  },
  "output_format": "json",
  "pagination": {
    "enabled": true,
    "selector": "a.next-page",
    "max_pages": 10
  }
}
```

---

#### E. System Monitor (Monitoring Agent)
**Category:** Monitoring  
**Execution Mode:** stream  
**Use Case:** Real-time monitoring, alerting, health checks

**Configuration:**
```json
{
  "metrics": ["cpu", "memory", "disk", "network"],
  "threshold": {
    "cpu": 80,
    "memory": 85,
    "disk": 90
  },
  "alert_webhook": "https://fafverse.io/alerts",
  "check_interval_seconds": 60
}
```

---

### 3. Creating Custom Agent Types

#### Step 1: Define Agent Type
```sql
insert into public.agent_types (
  type_key,
  name,
  category,
  description,
  config_schema,
  execution_mode,
  webhook_support,
  max_concurrent_tasks
) values (
  'custom_analyzer',
  'Custom Analyzer',
  'custom',
  'Custom data analyzer',
  '{
    "type": "object",
    "properties": {
      "data_source": {"type": "string"},
      "analysis_type": {"type": "string"},
      "output_format": {"type": "string", "enum": ["json", "csv"]}
    },
    "required": ["data_source"]
  }'::jsonb,
  'async',
  true,
  5
);
```

#### Step 2: Create Edge Function Handler
```typescript
// supabase/functions/agents/custom-analyzer/index.ts
import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'

serve(async (req) => {
  const { agent_id, task_id, input_data, configuration } = await req.json()
  
  // Custom logic here
  const result = await analyzeData(input_data, configuration)
  
  // Update task result
  await supabase
    .from('agent_tasks')
    .update({
      status: 'completed',
      output_data: result,
      completed_at: new Date().toISOString()
    })
    .eq('id', task_id)
  
  return new Response(JSON.stringify({ success: true }))
})
```

#### Step 3: Register Handler
```sql
update public.agent_types
set handler_endpoint = '/functions/v1/agents/custom-analyzer'
where type_key = 'custom_analyzer';
```

---

### 4. Agent Execution Modes Explained

#### Sync Mode
- **Use Case:** Quick operations (< 30 seconds)
- **Examples:** Text analysis, calculations, data lookup
- **Response:** Immediate result
- **Timeout:** 60 seconds default

#### Async Mode
- **Use Case:** Long-running tasks (minutes to hours)
- **Examples:** Security scans, batch processing, ML training
- **Response:** Task ID + status URL
- **Features:** Progress tracking, webhook callbacks

#### Webhook Mode
- **Use Case:** External integrations
- **Examples:** Third-party APIs, notifications
- **Response:** Acknowledgment
- **Features:** Configurable webhook endpoints

#### Stream Mode
- **Use Case:** Real-time data
- **Examples:** Monitoring, live feeds, logs
- **Response:** WebSocket stream
- **Features:** Continuous updates

---

### 5. Best Practices

#### Security
- Never store API keys in plain text (use encrypted fields)
- Validate all inputs against JSON Schema
- Use webhook signatures for verification
- Implement rate limiting per agent

#### Performance
- Use async mode for tasks > 30 seconds
- Implement proper error handling and retries
- Monitor agent metrics and resource usage
- Use caching for frequently accessed data

#### Monitoring
- Enable detailed logging for debugging
- Set up alerts for failed tasks
- Monitor queue depth and processing times
- Track agent performance metrics

---

## Feature Flows

### 1. Authentication Flow

```
[Login Page]
    ↓
[Enter Credentials]
    ↓
POST /auth/login
    ↓
[Success] → Store JWT → Redirect to /core
    ↓
[Failure] → Show error message
```

**UI Components:**
- Login form (email, password)
- Remember me checkbox
- Forgot password link
- Register link

### 2. Experiment Management Flow

```
[Lab View]
    ↓
Load experiments (GET /lab/experiments)
    ↓
[Display Grid]
    ↓
[Filter Click] → Refetch with status param
    ↓
[Details Click] → Open Modal
    ↓
Fetch snapshots (GET /lab/experiments/:id/snapshots)
    ↓
[Show Before/After Diff]
    ↓
[Action Button]
    ↓
POST /lab/experiments/:id/{start|pause|stop}
    ↓
[Update UI + Show Notification]
```

**State Management:**
- Track active filters
- Cache experiment data
- Real-time updates via WebSocket

### 3. Agent Orchestration Flow (Flexible)

#### A. View Agents Flow
```
[Agents View]
    ↓
Load agents + agent types + metrics
    ↓
Connect WebSocket channels
    ↓
[Real-time Updates]
    ├─ system.metrics → Update metrics row
    ├─ agent.status → Update card status
    ├─ agent.log → Append to log stream
    └─ task.updated → Update task progress
    ↓
[Filter Applied]
    ↓
Refetch with filters (type, status, category)
```

#### B. Create Agent Flow
```
[Create Button Click]
    ↓
Show "Select Agent Type" Modal
    ↓
Choose Type (Neural, OpenClaw, Trader, etc.)
    ↓
[Configuration Form]
    ├─ Load config_schema dari agent_type
    ├─ Render dynamic form fields
    └─ Validate real-time
    ↓
POST /admin/agents
    ↓
[Validation] → [Success] → Show new agent in grid
```

#### C. Execute Task Flow (Sync Agent)
```
[EXECUTE Click on AI Agent]
    ↓
Show Task Configuration Modal
    ├─ Input textarea (text to analyze)
    ├─ Options (analysis type)
    └─ Priority slider
    ↓
POST /agents/:id/execute (async: false)
    ↓
[Loading Spinner] → [Processing...]
    ↓
[Response Received]
    ├─ Show result in modal
    ├─ Display execution time
    └─ Option to save result
```

#### D. Execute Task Flow (Async Agent - OpenClaw Example)
```
[SCAN Click on SecurityScanner Agent]
    ↓
Show Security Scan Configuration
    ├─ Target URL input
    ├─ Modules checkboxes (XSS, SQLi, CSRF, etc.)
    ├─ Scan depth slider (1-10)
    └─ Callback URL (optional)
    ↓
POST /agents/:id/execute (async: true)
    ↓
[Queued] → Show Task Queue Panel
    ├─ Task ID
    ├─ Queue position
    └─ Estimated time
    ↓
[WebSocket: task.updated]
    ├─ Update progress bar (0-100%)
    ├─ Show current module scanning
    └─ Update ETA
    ↓
[WebSocket: task.completed]
    ├─ Play notification sound
    ├─ Show result summary
    ├─ Display vulnerability count
    └─ Provide download report button
```

#### E. Configure Agent Flow
```
[CONFIGURE Click]
    ↓
Open Agent Configuration Modal
    ↓
Fetch agent_type.config_schema
    ↓
Render Dynamic Form
    ├─ Populate current values
    ├─ Validate against schema
    └─ Show field descriptions
    ↓
[Save Click]
    ↓
PUT /admin/agents/:id
    ↓
[Validation] → [Success] → Update agent card
```

**UI States:**
- **Loading:** Spinner on button + overlay
- **Processing:** Progress bar with % for async tasks
- **Success:** Green checkmark + toast notification
- **Error:** Red toast with error details + retry button
- **Queued:** Yellow badge with queue position
- **Streaming:** Live data feed with scroll

**Type-Specific Visual Feedback:**
- **AI Agents:** Show model name + token usage
- **Security (OpenClaw):** Show vulnerability severity badges
- **Trading:** Live P&L with color coding
- **Monitoring:** Real-time graph updates

### 4. File Management Flow

```
[Vault View]
    ↓
Load folder structure
    ↓
[Folder Click] → Fetch files
    ↓
[File Click] → Show metadata panel
    ↓
[Upload Button]
    ↓
Show upload dialog
    ↓
POST /vault/files (multipart)
    ↓
[Progress Bar] → [Success] → Refresh list
    ↓
[Download Button]
    ↓
Stream GET /vault/files/:id/download
```

**Upload Features:**
- Drag & drop support
- Multiple file upload
- Progress tracking
- File type validation
- Size limits

### 5. Blog Publishing Flow (Admin)

```
[Admin Dashboard]
    ↓
[New Post Button]
    ↓
[Editor Page]
    ├─ Title input
    ├─ Slug auto-generate
    ├─ Rich text editor
    ├─ Tag selector
    ├─ Image upload
    └─ Preview toggle
    ↓
POST /admin/logs/posts
    ↓
[Save Draft] or [Publish]
    ↓
[Success] → Redirect to post list
```

**Editor Features:**
- Markdown support
- Image drag-drop
- Auto-save drafts
- SEO preview

### 6. Sync Initialization Flow

```
[Core Dashboard]
    ↓
[Initialize Sync Button]
    ↓
POST /sync/initialize
    ↓
[Loading State]
    ├─ Show spinner
    ├─ Disable button
    └─ Progress indicator (optional)
    ↓
[Success]
    ├─ Update last sync time
    ├─ Refresh dashboard data
    └─ Show success toast
    ↓
[Failure]
    └─ Show error with retry
```

### 7. Command Palette Flow

```
[Global] Press Ctrl+K
    ↓
[Open Palette]
    ↓
Load commands (GET /commands)
    ↓
[Type Query] → Filter results
    ↓
[Arrow Keys] → Navigate
    ↓
[Enter] → Execute
    ↓
[Action]
    ├─ Navigate to route
    ├─ Open modal
    ├─ Execute API call
    └─ Trigger system action
```

---

## Error Handling

### HTTP Status Codes

| Code | Meaning | Action |
|------|---------|--------|
| 200 | Success | Continue |
| 201 | Created | Show success |
| 400 | Bad Request | Show validation errors |
| 401 | Unauthorized | Redirect to login |
| 403 | Forbidden | Show access denied |
| 404 | Not Found | Show 404 page |
| 422 | Validation Error | Highlight fields |
| 429 | Rate Limited | Show retry after |
| 500 | Server Error | Show error message |
| 503 | Maintenance | Show maintenance page |

### Error Response Format
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": {
      "field": "email",
      "issue": "must be a valid email"
    }
  }
}
```

### UI Error States

#### Toast Notifications
- Success: Green, auto-dismiss
- Error: Red, manual dismiss
- Warning: Yellow, auto-dismiss
- Info: Blue, auto-dismiss

#### Form Validation
- Inline field errors
- Shake animation on submit
- Focus on first error

#### Loading States
- Skeleton screens
- Spinner overlays
- Progress bars for uploads

#### Empty States
- Illustrations
- Descriptive text
- Call-to-action buttons

---

## Security Requirements

### 1. Authentication
- JWT with 15-minute expiration
- Refresh token rotation
- Secure cookie flags (HttpOnly, Secure, SameSite)
- CSRF protection for state-changing operations

### 2. Authorization
- Role-based access control (RBAC)
- Resource-level permissions
- API rate limiting per user/role

### 3. Data Protection
- HTTPS only
- AES-256 encryption at rest
- Sensitive data masking in logs
- File upload virus scanning

### 4. CORS Policy
```
Allowed Origins: https://fafverse.io, https://*.fafverse.io
Allowed Methods: GET, POST, PUT, DELETE, OPTIONS
Allowed Headers: Authorization, Content-Type, X-Request-ID
```

---

## Performance Requirements

### API Response Times
- GET requests: < 200ms (p95)
- POST/PUT/DELETE: < 500ms (p95)
- File downloads: Stream with progress
- Search queries: < 100ms (p95)

### Pagination
- Default limit: 24 items
- Max limit: 100 items
- Cursor-based for large datasets

### Caching
- Static assets: 1 year
- API responses: Cache-Control headers
- Real-time data: No cache

### Frontend Optimizations
- Lazy load images
- Code splitting by route
- Prefetch on hover
- Skeleton loaders

---

## Rate Limiting

### Public Endpoints
- 100 requests/minute per IP
- 1000 requests/hour per IP

### Authenticated Endpoints
- 1000 requests/minute per user
- 10000 requests/hour per user

### Admin Endpoints
- 500 requests/minute per admin

### WebSocket
- Max 5 connections per user
- 100 messages/minute per connection

---

## Additional Features (Future)

### 1. Search
- Global search endpoint
- Full-text search on posts
- Fuzzy matching on experiments
- File content search (vault)

### 2. Notifications
- In-app notification system
- Email notifications
- Push notifications (PWA)
- WebSocket real-time updates

### 3. Collaboration
- Multi-user experiment editing
- Comments on blog posts
- Agent task assignment
- Shared vault folders

### 4. Analytics Dashboard
- User activity tracking
- Experiment success rates
- Agent performance metrics
- Content engagement stats

### 5. API Access
- API key generation
- Webhook configuration
- Third-party integrations
- Developer documentation

### 6. Agent Types Marketplace

#### Agent Type Registry
Central registry untuk agent types yang bisa digunakan:

```sql
-- Community agent types
create table public.agent_type_registry (
  id uuid default gen_random_uuid() primary key,
  type_key text not null unique,
  name text not null,
  description text,
  author text,
  category text,
  config_schema jsonb not null,
  icon_url text,
  documentation_url text,
  github_url text,
  downloads integer default 0,
  rating numeric(2,1),
  is_official boolean default false,
  is_verified boolean default false,
  created_at timestamptz default now()
);
```

**Features:**
- Browse agent types by category
- Install with one click
- Rate and review
- View documentation
- Submit custom agent types

#### Popular Agent Types
1. **Social Media Manager** - Auto-posting, analytics
2. **Code Reviewer** - Automated PR reviews
3. **Database Optimizer** - Query analysis, indexing
4. **Backup Manager** - Automated backups
5. **Alert Manager** - Smart alerting with AI

### 7. Custom Agent Development

#### SDK for Custom Agents
```typescript
// @fafverse/agent-sdk
import { Agent, Task } from '@fafverse/agent-sdk'

class MyCustomAgent extends Agent {
  async configure(config: MyConfig) {
    // Setup configuration
  }

  async execute(task: Task) {
    // Task execution logic
    this.updateProgress(50, 'Halfway done')
    
    const result = await processData(task.input)
    
    return {
      status: 'completed',
      output: result
    }
  }
}
```

**Features:**
- TypeScript SDK
- Local testing environment
- Automated deployment
- Version management

### 8. OpenRouter AI Integration

#### Configuration
```typescript
// OpenRouter client setup
const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1"
const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY')

async function callOpenRouter(model: string, messages: any[]) {
  const response = await fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://fafverse.io',
      'X-Title': 'FAFVERSE AI'
    },
    body: JSON.stringify({
      model: model,
      messages: messages,
      temperature: 0.7,
      max_tokens: 4096
    })
  })
  return await response.json()
}
```

#### Available Models
```typescript
const AVAILABLE_MODELS = {
  // Anthropic
  'claude-3-opus': 'anthropic/claude-3-opus',
  'claude-3-sonnet': 'anthropic/claude-3-sonnet',
  'claude-3-haiku': 'anthropic/claude-3-haiku',
  
  // OpenAI
  'gpt-4o': 'openai/gpt-4o',
  'gpt-4-turbo': 'openai/gpt-4-turbo',
  'gpt-3.5-turbo': 'openai/gpt-3.5-turbo',
  
  // Meta
  'llama-3-70b': 'meta-llama/llama-3-70b-instruct',
  'llama-3-8b': 'meta-llama/llama-3-8b-instruct',
  
  // Google
  'gemini-pro': 'google/gemini-pro',
  'gemini-flash': 'google/gemini-flash-1.5',
  
  // Mistral
  'mistral-large': 'mistralai/mistral-large',
  'mistral-medium': 'mistralai/mistral-medium'
}
```

#### AI Features Endpoints

##### POST /ai/analyze-experiment
Analyze experiment data using AI.

**Request:**
```json
{
  "experiment_id": "exp_neural_synapse_v2",
  "analysis_type": "performance_review",
  "model": "claude-3-sonnet"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "summary": "The neural network shows 94.5% accuracy...",
    "recommendations": [
      "Increase learning rate for faster convergence",
      "Add dropout layers to prevent overfitting"
    ],
    "confidence": 0.92,
    "model_used": "anthropic/claude-3-sonnet",
    "tokens_used": 1250
  }
}
```

##### POST /ai/generate-content
Generate blog post content.

**Request:**
```json
{
  "topic": "Neural Network Architecture",
  "style": "technical",
  "length": "medium",
  "model": "gpt-4o"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "title": "Understanding Neural Network Architectures",
    "content": "Full markdown content...",
    "tags": ["AI", "Neural Networks", "Deep Learning"],
    "model_used": "openai/gpt-4o",
    "tokens_used": 2100
  }
}
```

##### POST /ai/agent-task
Execute agent task with AI.

**Request:**
```json
{
  "agent_id": "agent_neuro_01",
  "task": "analyze_sentiment",
  "data": {
    "texts": ["Sample text 1", "Sample text 2"]
  },
  "model": "claude-3-haiku"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "results": [
      {"text": "Sample text 1", "sentiment": "positive", "score": 0.85},
      {"text": "Sample text 2", "sentiment": "neutral", "score": 0.52}
    ],
    "model_used": "anthropic/claude-3-haiku",
    "processing_time_ms": 450
  }
}
```

##### POST /ai/chat
General chat completion endpoint.

**Request:**
```json
{
  "messages": [
    {"role": "system", "content": "You are FAFVERSE AI assistant..."},
    {"role": "user", "content": "What is the current system status?"}
  ],
  "model": "gpt-4o",
  "stream": false
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "message": {
      "role": "assistant",
      "content": "The system is currently operational with 99.9% stability..."
    },
    "model_used": "openai/gpt-4o",
    "tokens_used": 450
  }
}
```

#### Edge Function Implementation
```typescript
// supabase/functions/ai/index.ts
import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'

const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY')
const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'

serve(async (req) => {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 })
  }

  const { messages, model = 'anthropic/claude-3-sonnet', temperature = 0.7 } = await req.json()

  try {
    const response = await fetch(OPENROUTER_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://fafverse.io',
        'X-Title': 'FAFVERSE AI'
      },
      body: JSON.stringify({
        model: model,
        messages: messages,
        temperature: temperature,
        max_tokens: 4096
      })
    })

    const data = await response.json()

    return new Response(JSON.stringify({
      success: true,
      data: {
        message: data.choices[0].message,
        model_used: data.model,
        tokens_used: data.usage?.total_tokens || 0
      }
    }), {
      headers: { 'Content-Type': 'application/json' }
    })
  } catch (error) {
    return new Response(JSON.stringify({
      success: false,
      error: error.message
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    })
  }
})
```

#### Usage Tracking
Store AI usage in database:
```sql
create table public.ai_usage (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users(id),
  endpoint text not null,
  model text not null,
  tokens_input integer,
  tokens_output integer,
  cost_usd numeric(10,6),
  timestamp timestamptz default now()
);

-- Track costs per model
create view public.ai_costs_summary as
select 
  model,
  count(*) as total_requests,
  sum(tokens_input + tokens_output) as total_tokens,
  sum(cost_usd) as total_cost,
  date_trunc('day', timestamp) as date
from public.ai_usage
group by model, date_trunc('day', timestamp)
order by date desc;
```

---

## Appendix

### A. Environment Variables

```env
# Supabase Configuration
SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_ANON_KEY=<your-anon-key>
SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>
SUPABASE_JWT_SECRET=<your-jwt-secret>

# Direct Database (for migrations)
DATABASE_URL=postgresql://postgres:[password]@db.<project-ref>.supabase.co:5432/postgres

# Storage Buckets
STORAGE_BUCKET_VAULT=fafverse-vault
STORAGE_BUCKET_EXPERIMENTS=experiments

# Edge Functions
SUPABASE_FUNCTION_HOOK_SECRET=<webhook-secret>

# External APIs
OPENROUTER_API_KEY=your-openrouter-api-key
OPENROUTER_BASE_URL=https://openrouter.ai/api/v1

# AI Models Configuration
DEFAULT_AI_MODEL=anthropic/claude-3-sonnet
MAX_AI_TOKENS=4096
AI_TEMPERATURE=0.7
```

### B. Supabase Database Schema

#### Migration Files Structure
```
supabase/
├── migrations/
│   ├── 001_create_tables.sql
│   ├── 002_setup_rls.sql
│   ├── 003_create_functions.sql
│   └── 004_seed_data.sql
└── functions/
    ├── api/
    │   └── index.ts
    ├── sync-handler/
    │   └── index.ts
    └── agent-webhook/
        └── index.ts
```

#### 1. Users Table (extends auth.users)
```sql
-- Users profile table (extends Supabase Auth)
create table public.users (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  name text not null,
  avatar_url text,
  role text not null default 'user' check (role in ('admin', 'user', 'viewer')),
  status text not null default 'active' check (status in ('active', 'suspended', 'pending')),
  preferences jsonb default '{"theme": "dark", "notifications": true, "language": "en"}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Trigger to sync with auth.users
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email, name, role)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)), 'user');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
```

#### 2. System Status Table
```sql
create table public.system_status (
  id uuid default gen_random_uuid() primary key,
  status text not null default 'operational',
  stability numeric(4,1) default 99.9,
  uptime_seconds bigint default 0,
  threat_level text default 'MINIMAL',
  version text not null default 'v1.0.0',
  last_sync timestamptz,
  encryption text default 'AES-256-GCM',
  latency_ms integer default 12,
  core_load integer default 42,
  updated_at timestamptz default now()
);

-- Insert default row
insert into public.system_status (id) values ('00000000-0000-0000-0000-000000000000');
```

#### 3. Core Tables
```sql
-- Skills/Identity
create table public.skills (
  id uuid default gen_random_uuid() primary key,
  node_id text not null unique,
  label text not null,
  node_type text not null check (node_type in ('center', 'skill')),
  position_x integer not null,
  position_y integer not null,
  level integer,
  connections jsonb default '[]',
  created_at timestamptz default now()
);

-- Current Project
create table public.projects (
  id uuid default gen_random_uuid() primary key,
  project_id text not null unique,
  name text not null,
  description text,
  progress integer default 0 check (progress between 0 and 100),
  status text default 'in_progress' check (status in ('in_progress', 'completed', 'on_hold')),
  milestones jsonb default '[]',
  started_at timestamptz,
  estimated_completion timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Deployment History
create table public.deployments (
  id uuid default gen_random_uuid() primary key,
  version text not null,
  date timestamptz not null,
  changes jsonb not null,
  status text default 'stable',
  created_at timestamptz default now()
);
```

#### 4. Lab/Experiments Tables
```sql
create table public.experiments (
  id uuid default gen_random_uuid() primary key,
  experiment_id text not null unique,
  title text not null,
  status text not null default 'idea' check (status in ('running', 'paused', 'idea', 'terminated')),
  description text not null,
  full_description text,
  tags jsonb default '[]',
  technology_stack jsonb default '[]',
  metrics jsonb default '{}',
  resources jsonb default '{}',
  thumbnail_path text,
  code_preview text,
  created_by uuid references public.users(id),
  started_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Experiment Snapshots
create table public.experiment_snapshots (
  id uuid default gen_random_uuid() primary key,
  experiment_id uuid references public.experiments(id) on delete cascade,
  snapshot_type text not null check (snapshot_type in ('t_minus_1', 'active')),
  data jsonb not null,
  timestamp timestamptz default now(),
  created_at timestamptz default now()
);

-- Experiment Logs
create table public.experiment_logs (
  id uuid default gen_random_uuid() primary key,
  experiment_id uuid references public.experiments(id) on delete cascade,
  level text not null check (level in ('DEBUG', 'INFO', 'WARN', 'ERROR')),
  message text not null,
  metadata jsonb default '{}',
  timestamp timestamptz default now()
);

-- Indexes for performance
create index idx_experiments_status on public.experiments(status);
create index idx_experiments_created_at on public.experiments(created_at desc);
create index idx_experiment_logs_experiment_id on public.experiment_logs(experiment_id);
create index idx_experiment_logs_timestamp on public.experiment_logs(timestamp desc);
```

#### 5. Agents Tables (Flexible & Extensible)

##### Agent Types (Definisi Jenis Agent)
```sql
create table public.agent_types (
  id uuid default gen_random_uuid() primary key,
  type_key text not null unique, -- 'neural_processor', 'crypto_trader', 'security_scanner', dll
  name text not null,
  description text,
  category text not null check (category in (
    'ai', 'trading', 'security', 'automation', 
    'data_processing', 'monitoring', 'custom'
  )),
  icon text, -- icon identifier
  color text, -- brand color
  config_schema jsonb not null, -- JSON Schema untuk validasi config
  default_capabilities jsonb default '[]',
  execution_mode text not null default 'sync' check (execution_mode in ('sync', 'async', 'webhook', 'stream')),
  webhook_support boolean default false,
  stream_support boolean default false,
  max_concurrent_tasks integer default 1,
  timeout_seconds integer default 60,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Insert default agent types
insert into public.agent_types (type_key, name, category, config_schema, execution_mode) values
  ('neural_processor', 'Neural Processor', 'ai', '{
    "type": "object",
    "properties": {
      "model": {"type": "string", "default": "claude-3-sonnet"},
      "temperature": {"type": "number", "default": 0.7},
      "max_tokens": {"type": "integer", "default": 4096}
    }
  }'::jsonb, 'sync'),
  
  ('crypto_trader', 'Crypto Trader', 'trading', '{
    "type": "object",
    "properties": {
      "exchange": {"type": "string", "enum": ["binance", "coinbase", "kraken"]},
      "api_key": {"type": "string"},
      "trading_pair": {"type": "string"},
      "strategy": {"type": "string"}
    }
  }'::jsonb, 'async'),
  
  ('security_scanner', 'SecurityScanner', 'security', '{
    "type": "object",
    "properties": {
      "target_scope": {"type": "string"},
      "scan_depth": {"type": "integer", "default": 3},
      "modules": {"type": "array", "items": {"type": "string"}}
    }
  }'::jsonb, 'async'),
    "type": "object",
    "properties": {
      "target_scope": {"type": "string"},
      "scan_depth": {"type": "integer", "default": 3},
      "modules": {"type": "array", "items": {"type": "string"}}
    }
  }'::jsonb, 'async'),
  
  ('data_scraper', 'Data Scraper', 'data_processing', '{
    "type": "object",
    "properties": {
      "source_url": {"type": "string"},
      "selectors": {"type": "object"},
      "output_format": {"type": "string", "enum": ["json", "csv", "xml"]}
    }
  }'::jsonb, 'sync'),
  
  ('monitor', 'System Monitor', 'monitoring', '{
    "type": "object",
    "properties": {
      "metrics": {"type": "array", "items": {"type": "string"}},
      "threshold": {"type": "number"},
      "alert_webhook": {"type": "string"}
    }
  }'::jsonb, 'stream');
```

##### Agents (Instance Agent)
```sql
create table public.agents (
  id uuid default gen_random_uuid() primary key,
  agent_id text not null unique,
  name text not null,
  signature_id text not null,
  agent_type_id uuid references public.agent_types(id),
  status text not null default 'standby' check (status in ('online', 'standby', 'locked', 'error', 'maintenance')),
  description text not null,
  capabilities jsonb default '[]',
  image_path text,
  
  -- Konfigurasi dinamis berdasarkan agent_type
  configuration jsonb default '{}',
  
  -- Execution settings
  execution_mode text, -- override dari agent_type
  webhook_url text, -- untuk webhook mode
  stream_endpoint text, -- untuk stream mode
  
  -- AI/ML specific (nullable untuk non-AI agents)
  ai_model text, -- misal: gpt-4, claude-3, dll
  ai_provider text, -- openrouter, openai, anthropic
  
  -- External integrations
  external_api_endpoint text,
  external_api_headers jsonb default '{}',
  
  -- Metrics & Stats
  metrics jsonb default '{}',
  stats jsonb default '{
    "total_tasks": 0,
    "successful_tasks": 0,
    "failed_tasks": 0,
    "avg_execution_time_ms": 0,
    "last_active": null
  }',
  
  -- Scheduling
  schedule_enabled boolean default false,
  schedule_cron text, -- cron expression
  schedule_timezone text default 'UTC',
  
  -- Versioning
  version text not null default '1.0.0',
  agent_code text, -- Custom code/script untuk agent
  
  -- Metadata
  tags jsonb default '[]',
  priority integer default 5, -- 1-10, untuk task queue
  
  created_by uuid references public.users(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Indexes untuk performa
 create index idx_agents_status on public.agents(status);
create index idx_agents_type on public.agents(agent_type_id);
create index idx_agents_category on public.agents using gin(tags);
```

##### Agent Tasks (Task Management)
```sql
create table public.agent_tasks (
  id uuid default gen_random_uuid() primary key,
  task_id text not null unique,
  agent_id uuid references public.agents(id) on delete cascade,
  
  -- Task definition
  name text not null,
  description text,
  task_type text not null check (task_type in (
    'single', 'batch', 'scheduled', 'recurring', 'streaming'
  )),
  
  -- Input/Output
  input_data jsonb not null,
  output_data jsonb,
  output_format text default 'json', -- json, text, file, stream
  
  -- Execution
  status text not null default 'pending' check (status in (
    'pending', 'queued', 'running', 'paused', 'completed', 'failed', 'cancelled'
  )),
  progress integer default 0 check (progress between 0 and 100),
  
  -- Timing
  scheduled_at timestamptz,
  started_at timestamptz,
  completed_at timestamptz,
  duration_ms integer,
  
  -- Retry logic
  max_retries integer default 3,
  retry_count integer default 0,
  last_error text,
  
  -- Results
  result_url text, -- untuk output file
  result_size_bytes integer,
  
  -- Metadata
  metadata jsonb default '{}',
  created_by uuid references public.users(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Indexes
create index idx_agent_tasks_agent on public.agent_tasks(agent_id);
create index idx_agent_tasks_status on public.agent_tasks(status);
create index idx_agent_tasks_created_at on public.agent_tasks(created_at desc);
```

##### Agent Sessions
```sql
create table public.agent_sessions (
  id uuid default gen_random_uuid() primary key,
  agent_id uuid references public.agents(id) on delete cascade,
  session_key text not null unique, -- untuk reconnect
  
  status text not null default 'active' check (status in ('active', 'paused', 'closed')),
  
  started_at timestamptz default now(),
  last_activity_at timestamptz default now(),
  ended_at timestamptz,
  
  tasks_completed integer default 0,
  tasks_failed integer default 0,
  current_task_id uuid references public.agent_tasks(id),
  
  -- Session context
  context_data jsonb default '{}',
  
  -- Client info
  client_ip inet,
  client_user_agent text
);
```

##### Agent Logs
```sql
create table public.agent_logs (
  id uuid default gen_random_uuid() primary key,
  agent_id uuid references public.agents(id) on delete cascade,
  task_id uuid references public.agent_tasks(id) on delete set null,
  
  level text not null check (level in ('DEBUG', 'INFO', 'WARN', 'ERROR', 'CRITICAL')),
  message text not null,
  
  -- Context
  source text, -- nama function/module
  line_number integer,
  
  metadata jsonb default '{}',
  timestamp timestamptz default now()
);

create index idx_agent_logs_agent_id on public.agent_logs(agent_id);
create index idx_agent_logs_task_id on public.agent_logs(task_id);
create index idx_agent_logs_timestamp on public.agent_logs(timestamp desc);
create index idx_agent_logs_level on public.agent_logs(level);
```

##### Agent Webhooks (untuk async callbacks)
```sql
create table public.agent_webhooks (
  id uuid default gen_random_uuid() primary key,
  agent_id uuid references public.agents(id) on delete cascade,
  
  webhook_url text not null,
  webhook_secret text, -- untuk verify signature
  
  event_types jsonb default '["task.completed", "task.failed"]',
  
  is_active boolean default true,
  last_triggered_at timestamptz,
  last_response_status integer,
  failure_count integer default 0,
  
  created_at timestamptz default now()
);
```

##### 5.5 Crypto Trading Tables (Khusus untuk Trading Agents)

Tabel tambahan untuk mendukung fitur trading yang komprehensif:

```sql
-- Trading Pairs yang dimonitor
CREATE TABLE public.crypto_trading_pairs (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    agent_id uuid REFERENCES public.agents(id) ON DELETE CASCADE,
    pair_symbol text NOT NULL, -- e.g., 'BTC/USDT'
    exchange text NOT NULL,
    is_active boolean DEFAULT true,
    created_at timestamptz DEFAULT now()
);

-- Historical Market Data (OHLCV)
CREATE TABLE public.crypto_market_data (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    pair_id uuid REFERENCES public.crypto_trading_pairs(id) ON DELETE CASCADE,
    timestamp timestamptz NOT NULL,
    open numeric NOT NULL,
    high numeric NOT NULL,
    low numeric NOT NULL,
    close numeric NOT NULL,
    volume numeric NOT NULL,
    UNIQUE (pair_id, timestamp)
);

-- Trading Signals yang dihasilkan oleh agent
CREATE TABLE public.crypto_signals (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    agent_id uuid REFERENCES public.agents(id) ON DELETE CASCADE,
    pair_symbol text NOT NULL,
    signal_type text NOT NULL CHECK (signal_type IN ('BUY', 'SELL', 'HOLD')),
    confidence numeric CHECK (confidence BETWEEN 0 AND 1),
    entry_price numeric,
    stop_loss numeric,
    take_profit numeric,
    risk_reward_ratio numeric,
    indicators jsonb, -- Detail teknikal
    reasoning text,
    executed boolean DEFAULT false,
    created_at timestamptz DEFAULT now()
);

-- Trading Orders (Paper & Live)
CREATE TABLE public.crypto_orders (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    agent_id uuid REFERENCES public.agents(id) ON DELETE CASCADE,
    signal_id uuid REFERENCES public.crypto_signals(id),
    pair_symbol text NOT NULL,
    side text NOT NULL CHECK (side IN ('BUY', 'SELL')),
    order_type text NOT NULL CHECK (order_type IN ('MARKET', 'LIMIT', 'STOP_LIMIT')),
    amount numeric NOT NULL,
    price numeric,
    status text NOT NULL CHECK (status IN ('PENDING', 'OPEN', 'FILLED', 'CANCELLED', 'REJECTED')),
    filled_amount numeric DEFAULT 0,
    avg_fill_price numeric,
    exchange_order_id text,
    trading_mode text NOT NULL CHECK (trading_mode IN ('paper', 'live')),
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

-- Trading Positions (Portfolio tracking)
CREATE TABLE public.crypto_positions (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    agent_id uuid REFERENCES public.agents(id) ON DELETE CASCADE,
    pair_symbol text NOT NULL,
    side text NOT NULL CHECK (side IN ('LONG', 'SHORT')),
    entry_price numeric NOT NULL,
    amount numeric NOT NULL,
    current_price numeric,
    unrealized_pnl numeric,
    realized_pnl numeric DEFAULT 0,
    stop_loss numeric,
    take_profit numeric,
    status text NOT NULL CHECK (status IN ('OPEN', 'CLOSED')),
    opened_at timestamptz DEFAULT now(),
    closed_at timestamptz
);

-- Trading Performance & Analytics
CREATE TABLE public.crypto_trading_stats (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    agent_id uuid REFERENCES public.agents(id) ON DELETE CASCADE,
    date date NOT NULL,
    starting_balance numeric,
    ending_balance numeric,
    total_trades integer DEFAULT 0,
    winning_trades integer DEFAULT 0,
    losing_trades integer DEFAULT 0,
    total_pnl numeric DEFAULT 0,
    max_drawdown numeric,
    sharpe_ratio numeric,
    win_rate numeric,
    UNIQUE (agent_id, date)
);

-- Indexes untuk performa
CREATE INDEX idx_market_data_pair_timestamp ON public.crypto_market_data(pair_id, timestamp DESC);
CREATE INDEX idx_signals_agent_created ON public.crypto_signals(agent_id, created_at DESC);
CREATE INDEX idx_orders_agent_status ON public.crypto_orders(agent_id, status);
CREATE INDEX idx_positions_agent_status ON public.crypto_positions(agent_id, status);
```

#### 6. Blog/Logs Tables
```sql
create table public.posts (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  slug text not null unique,
  description text not null,
  content text not null,
  tags jsonb default '[]',
  author_id uuid references public.users(id),
  image_path text,
  related_experiments jsonb default '[]',
  published boolean default false,
  views integer default 0,
  likes integer default 0,
  read_time_minutes integer,
  published_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Post Views (analytics)
create table public.post_views (
  id uuid default gen_random_uuid() primary key,
  post_id uuid references public.posts(id) on delete cascade,
  viewer_ip inet,
  viewed_at timestamptz default now()
);

-- Archive view (materialized)
create materialized view public.posts_archive as
select 
  date_trunc('month', published_at) as month,
  to_char(date_trunc('month', published_at), 'Month YYYY') as month_name,
  count(*) as count
from public.posts
where published = true
group by date_trunc('month', published_at)
order by month desc;

-- Indexes
create index idx_posts_slug on public.posts(slug);
create index idx_posts_published on public.posts(published);
create index idx_posts_published_at on public.posts(published_at desc);
create index idx_posts_tags on public.posts using gin(tags);
```

#### 7. Vault/Files Tables
```sql
create table public.vault_folders (
  id uuid default gen_random_uuid() primary key,
  folder_id text not null unique,
  name text not null,
  parent_id uuid references public.vault_folders(id),
  created_by uuid references public.users(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Root folder
insert into public.vault_folders (folder_id, name) values ('fafverse-vault', 'FAF_VAULT');

create table public.vault_files (
  id uuid default gen_random_uuid() primary key,
  file_id text not null unique,
  name text not null,
  uid text not null unique,
  description text,
  folder_id uuid references public.vault_folders(id),
  size bigint not null,
  mime_type text not null,
  extension text not null,
  checksum text,
  is_private boolean default false,
  storage_path text not null,
  tags jsonb default '[]',
  created_by uuid references public.users(id),
  created_at timestamptz default now(),
  modified_at timestamptz default now()
);

-- File Versions
create table public.file_versions (
  id uuid default gen_random_uuid() primary key,
  file_id uuid references public.vault_files(id) on delete cascade,
  version text not null,
  changes text,
  storage_path text not null,
  created_by uuid references public.users(id),
  created_at timestamptz default now()
);

-- Storage usage view
create view public.vault_usage as
select 
  sum(size) as total_used_bytes,
  count(*) as total_files,
  count(*) filter (where is_private) as private_files,
  count(*) filter (where not is_private) as public_files
from public.vault_files;

-- Indexes
create index idx_vault_files_folder on public.vault_files(folder_id);
create index idx_vault_files_created_at on public.vault_files(created_at desc);
create index idx_vault_files_private on public.vault_files(is_private);
```

#### 8. System Logs & Sync
```sql
create table public.system_logs (
  id uuid default gen_random_uuid() primary key,
  level text not null check (level in ('DEBUG', 'INFO', 'WARN', 'ERROR')),
  service text not null,
  message text not null,
  metadata jsonb default '{}',
  trace_id text,
  timestamp timestamptz default now()
);

create table public.sync_history (
  id uuid default gen_random_uuid() primary key,
  sync_id text not null unique,
  status text not null default 'in_progress' check (status in ('in_progress', 'completed', 'failed')),
  started_at timestamptz default now(),
  completed_at timestamptz,
  duration_seconds integer,
  details jsonb default '{}'
);

-- Indexes
create index idx_system_logs_level on public.system_logs(level);
create index idx_system_logs_service on public.system_logs(service);
create index idx_system_logs_timestamp on public.system_logs(timestamp desc);
create index idx_sync_history_status on public.sync_history(status);
```

### C. Row Level Security (RLS) Policies

```sql
-- Enable RLS on all tables
alter table public.users enable row level security;
alter table public.experiments enable row level security;
alter table public.agents enable row level security;
alter table public.posts enable row level security;
alter table public.vault_files enable row level security;

-- Users policies
create policy "Users can view own profile"
  on public.users for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.users for update
  using (auth.uid() = id);

-- Experiments policies
create policy "Public can view all experiments"
  on public.experiments for select
  to anon, authenticated
  using (true);

create policy "Admins can manage experiments"
  on public.experiments for all
  to authenticated
  using (auth.jwt() ->> 'role' = 'admin');

-- Posts policies
create policy "Public can view published posts"
  on public.posts for select
  using (published = true);

create policy "Admins can manage posts"
  on public.posts for all
  to authenticated
  using (auth.jwt() ->> 'role' = 'admin');

-- Vault files policies
create policy "Public can view public files"
  on public.vault_files for select
  using (not is_private);

create policy "Authenticated can view private files"
  on public.vault_files for select
  to authenticated
  using (true);

create policy "Admins can manage files"
  on public.vault_files for all
  to authenticated
  using (auth.jwt() ->> 'role' = 'admin');
```

### D. Supabase Realtime Configuration

Enable Realtime for live updates:

```sql
-- Enable realtime for agent logs
alter publication supabase_realtime add table public.agent_logs;

-- Enable realtime for experiment updates
alter publication supabase_realtime add table public.experiments;

-- Enable realtime for system status
alter publication supabase_realtime add table public.system_status;
```

Client subscription example:
```typescript
// Subscribe to agent logs
const channel = supabase
  .channel('agent-logs')
  .on('postgres_changes', 
    { event: 'INSERT', schema: 'public', table: 'agent_logs' },
    (payload) => {
      console.log('New log:', payload.new)
    }
  )
  .subscribe()

// Subscribe to experiment updates
supabase
  .channel('experiment-updates')
  .on('postgres_changes',
    { event: 'UPDATE', schema: 'public', table: 'experiments' },
    (payload) => {
      console.log('Experiment updated:', payload.new)
    }
  )
  .subscribe()
```

### E. Edge Functions Structure

```typescript
// supabase/functions/api/index.ts
import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.0'

serve(async (req) => {
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  )

  const { pathname } = new URL(req.url)
  
  // Route handling
  switch (pathname) {
    case '/api/system/status':
      return await getSystemStatus(supabase)
    case '/api/experiments':
      return await handleExperiments(supabase, req)
    // ... more routes
  }

  return new Response('Not Found', { status: 404 })
})

async function getSystemStatus(supabase) {
  const { data, error } = await supabase
    .from('system_status')
    .select('*')
    .single()

  if (error) {
    return new Response(JSON.stringify({ error: error.message }), { 
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    })
  }

  return new Response(JSON.stringify({ success: true, data }), {
    headers: { 'Content-Type': 'application/json' }
  })
}
```

### F. Storage Configuration

```typescript
// Bucket policies for vault
// Upload files
const { data, error } = await supabase.storage
  .from('fafverse-vault')
  .upload('projects/protocol-x/core_module.sh', file)

// Download files
const { data } = await supabase.storage
  .from('fafverse-vault')
  .download('projects/protocol-x/core_module.sh')

// Get public URL
const { data } = supabase.storage
  .from('fafverse-vault')
  .getPublicUrl('projects/protocol-x/ui_mockup.png')
```

Storage bucket policies:
```sql
-- Allow authenticated uploads
CREATE POLICY "Authenticated users can upload"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'fafverse-vault');

-- Allow public read for non-private files
CREATE POLICY "Public can read public files"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'fafverse-vault');
```

### C. Testing Checklist

#### General
- [ ] All endpoints return correct status codes
- [ ] Authentication works for protected routes
- [ ] Authorization prevents unauthorized access
- [ ] Rate limiting is enforced
- [ ] Error messages are user-friendly
- [ ] File uploads handle large files
- [ ] WebSocket connections are stable
- [ ] Pagination works correctly
- [ ] Search returns relevant results
- [ ] Caching headers are set properly

#### AI/OpenRouter
- [ ] OpenRouter API integration works
- [ ] AI endpoints handle different models correctly
- [ ] AI usage tracking is accurate

#### Supabase Infrastructure
- [ ] RLS policies enforce security correctly
- [ ] Supabase Realtime updates work
- [ ] Edge Functions deploy successfully
- [ ] Storage bucket policies work correctly

#### Agent System (Flexible) ⭐
- [ ] Agent types load correctly from database
- [ ] Agent type schema validation works
- [ ] Create agent with type-specific config
- [ ] Sync agent execution (immediate result)
- [ ] Async agent execution (queued task)
- [ ] Task progress updates via WebSocket
- [ ] Task completion webhooks trigger correctly
- [ ] SecurityScanner security scan works end-to-end
- [ ] Agent scheduling (cron) executes on time
- [ ] Custom agent type registration works
- [ ] Agent logs stream in real-time
- [ ] Task cancellation works correctly
- [ ] Agent metrics update accurately

#### Crypto Trading ⭐⭐
- [ ] Live price feed updates via WebSocket
- [ ] Historical market data (OHLCV) loads correctly
- [ ] Technical indicators calculate accurately
- [ ] Trading signals generate with correct confidence scores
- [ ] Paper trading mode works without real money
- [ ] Live trading mode validates API credentials
- [ ] Position tracking updates in real-time
- [ ] P&L calculations are accurate
- [ ] Backtest runs successfully on historical data
- [ ] Backtest results show realistic metrics
- [ ] Stop loss and take profit orders execute correctly
- [ ] Risk management limits enforce properly
- [ ] Trading strategy parameters save and load
- [ ] Signal execution respects minimum confidence threshold
- [ ] Exchange connection handles errors gracefully
- [ ] Portfolio rebalancing suggestions work
- [ ] Arbitrage detection finds valid opportunities
- [ ] Daily/weekly performance reports generate
- [ ] Trading fees calculation includes in P&L
- [ ] Emergency stop button cancels all open orders

#### Security
- [ ] SecurityScanner respects target_scope configuration
- [ ] Agent webhook signatures verify correctly
- [ ] Private agents are inaccessible to unauthorized users
- [ ] Agent code execution is sandboxed
- [ ] File uploads are scanned for malware

---

**End of Document**

*This document is a living specification and should be updated as requirements evolve.*
