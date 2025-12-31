# Midora AI Admin Frontend

Admin dashboard frontend application for managing the Midora AI platform.

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Docker and Docker Compose (for containerized deployment)

### Installation

#### Local Development (without Docker)

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp env.example .env.local
```

3. Update `.env.local` with your configuration values.

4. Run the development server:
```bash
npm run dev
```

The application will be available at [http://localhost:3001](http://localhost:3001).

#### Docker Development

1. Copy environment variables:
```bash
cp env.example .env
```

2. Update `.env` with your configuration values.

3. Run with Docker Compose:
```bash
# For local development
docker-compose -f docker-compose.local.yml up --build

# For development environment
docker-compose -f docker-compose.dev.yml up --build

# For production/live environment
docker-compose -f docker-compose.live.yml up --build
```

The application will be available at [http://localhost:3001](http://localhost:3001).

**Note:** The admin frontend uses port **3001** (different from the main frontend which uses port 3000).

## Project Structure

```
src/
├── app/              # Next.js App Router pages
├── components/       # React components
├── hooks/            # Custom React hooks
├── lib/              # Utility functions
├── i18n/             # Internationalization
├── config/           # Application configuration
├── store/            # Redux store
└── types/            # TypeScript type definitions
```

## Features

- Theme system (light/dark/system)
- Internationalization (i18n)
- TypeScript support
- Tailwind CSS styling
- Redux state management
- Responsive design

## Development

### NPM Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

### Docker Commands

- `docker-compose -f docker-compose.local.yml up` - Start local development container
- `docker-compose -f docker-compose.dev.yml up` - Start development environment container
- `docker-compose -f docker-compose.live.yml up` - Start production container
- `docker-compose -f docker-compose.local.yml down` - Stop and remove local container
- `docker-compose -f docker-compose.local.yml logs -f` - View container logs

## Coding Guidelines

Please refer to `FRONTEND_CODING_GUIDELINES.txt` for detailed coding standards and best practices.

