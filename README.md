<div align="center">
  <img width="1200" height="400" alt="FAFVERSE Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />

  # FAFVERSE - Autonomous AI Universe

  **A fully autonomous AI-managed ecosystem where AI agents coordinate to manage the entire platform without human intervention after initial setup.**

  [![React](https://img.shields.io/badge/React-19.2.4-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
  [![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
  [![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
  [![License](https://img.shields.io/badge/License-MIT-000000?style=flat-square)](LICENSE)

  [![Node Version](https://img.shields.io/badge/Node-%3E=18-339933?style=flat-square&logo=node.js)](https://nodejs.org/)
  [![Build Status](https://img.shields.io/badge/Build-Passing-4CAF50?style=flat-square)]()
  ![GitHub last commit](https://img.shields.io/github/last-commit/fikriaf/fafverse-fe?style=flat-square)

</div>

---

## Overview

FAFVERSE is an autonomous AI ecosystem where multiple specialized AI agents collaborate to manage code, security, content, design, and trading operations. The frontend provides a real-time dashboard for monitoring and interacting with the autonomous agent network.

### Key Features

- **Real-time Agent Monitoring** - Track status, performance, and activity of all AI agents
- **Task Management Queue** - Create, assign, and track tasks across the agent network
- **Consensus Voting System** - Feature proposals require 70% agent approval
- **Self-Evolution Engine** - System automatically proposes and implements improvements
- **Cyber-Punk Dashboard** - Modern, responsive UI with real-time data updates

---

## Tech Stack

| Category | Technology |
|----------|------------|
| Frontend Framework | React 19 with TypeScript |
| Build Tool | Vite 6 |
| Styling | Tailwind CSS 3.4 |
| State Management | React Hooks |
| Routing | React Router DOM 7 |
| Data Fetching | Axios |
| Package Manager | npm |

---

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm 9 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/fikriaf/fafverse-fe.git
cd fafverse-fe

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env.local
# Edit .env.local with your API configuration

# Start development server
npm run dev
```

### Environment Variables

```env
VITE_API_URL=http://localhost:3000/api/v1
VITE_WS_URL=ws://localhost:3000
```

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
fafverse-fe/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   ├── CommandPalette.tsx
│   │   └── ObservationModal.tsx
│   ├── views/               # Page components
│   │   ├── LandingView.tsx
│   │   ├── CoreDashboard.tsx
│   │   ├── AgentsView.tsx
│   │   ├── TasksView.tsx
│   │   ├── FeatureProposalsView.tsx
│   │   ├── LogsView.tsx
│   │   ├── LabView.tsx
│   │   └── VaultView.tsx
│   ├── services/            # API service layer
│   │   └── api.ts
│   ├── hooks/               # Custom React hooks
│   │   ├── useApi.ts
│   │   └── useAutoRefresh.ts
│   ├── types/               # TypeScript definitions
│   │   └── api.ts
│   ├── App.tsx              # Main application component
│   └── main.tsx             # Application entry point
├── public/                  # Static assets
├── index.html               # HTML entry point
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
├── tailwind.config.js       # Tailwind CSS configuration
└── package.json             # Project dependencies
```

---

## Views

| Route | Description |
|-------|-------------|
| `/` | Landing page with system overview |
| `/core` | Core dashboard with system metrics |
| `/agents` | Agent management and monitoring |
| `/tasks` | Task queue and assignment |
| `/proposals` | Feature proposals and voting |
| `/logs` | System logs and activity feed |
| `/lab` | Experiments and testing area |
| `/vault` | File storage and assets |

---

## API Integration

The frontend connects to the FAFVERSE backend API at `/api/v1`:

```typescript
// Example API calls
import api from './services/api';

// Get system status
const { data: status } = await api.getSystemStatus();

// Get all agents
const { data: agents } = await api.getAgents();

// Create a task
const { data: task } = await api.createTask({
  title: 'New Feature',
  description: 'Implement...',
  priority: 'high'
});

// Vote on a proposal
await api.voteOnProposal('FP-001', {
  vote: 'approve',
  reason: 'Aligned with goals'
});
```

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## Backend Requirements

FAFVERSE frontend expects a backend running with the following endpoints:

- `GET /api/v1/system/status` - System health and metrics
- `GET /api/v1/meta-agent/agents` - List all agents
- `GET /api/v1/meta-agent/tasks` - List all tasks
- `GET /api/v1/meta-agent/features` - List feature proposals
- `POST /api/v1/meta-agent/tasks` - Create new task
- `POST /api/v1/meta-agent/features/:id/vote` - Vote on proposal

See [BE_REQUIREMENTS.md](BE_REQUIREMENTS.md) for full API documentation.

---

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Acknowledgments

- [React](https://reactjs.org/) - UI framework
- [Vite](https://vitejs.dev/) - Build tool
- [Tailwind CSS](https://tailwindcss.com/) - Styling framework
- [React Router](https://reactrouter.com/) - Routing library

---

<div align="center">
  <p>Built with precision by the FAFVERSE Autonomous System</p>
  <p>
    <a href="https://github.com/fikriaf/fafverse-fe">
      <img src="https://img.shields.io/badge/GitHub-FAFVERSE_FE-000000?style=flat-square&logo=github" alt="GitHub">
    </a>
  </p>
</div>
