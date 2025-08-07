# Overview

TireMax Pro is a full-stack tire catalog and inventory management system designed for automotive professionals. The application provides a comprehensive platform for browsing tire products with real-time inventory tracking across multiple distribution centers (CEDIS). Built with modern web technologies, it features a React frontend with shadcn/ui components for a polished user interface, an Express.js backend API, and PostgreSQL database with Drizzle ORM for data management.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development tooling
- **UI Library**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and caching
- **Forms**: React Hook Form with Zod validation
- **Styling**: Tailwind CSS with custom automotive-themed color scheme (red, black, gray, white)

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API with protected routes requiring authentication
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Build System**: esbuild for production bundling, tsx for development

## Authentication & Authorization
- **Provider**: Replit Auth with OpenID Connect integration
- **Session Management**: Express sessions stored in PostgreSQL with connect-pg-simple
- **Security**: JWT-based authentication with session cookies, HTTPS enforcement
- **Route Protection**: Middleware-based authentication guards for API endpoints

## Database Architecture
- **Database**: PostgreSQL with Neon serverless driver
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Core Entities**:
  - Users (authentication profiles)
  - Tires (product catalog with brands, categories, specifications)
  - Distribution Centers (CEDIS locations)
  - Inventory (stock levels per location)
  - Orders and Order Items (transaction management)
- **Relationships**: Normalized schema with foreign key constraints and indexed queries

## Key Features
- **Catalog Browsing**: Advanced filtering by brand, category, season, size, price range, and distribution center
- **Real-time Inventory**: Live stock tracking across multiple distribution centers
- **Responsive Design**: Mobile-first responsive interface with automotive branding
- **Search & Filter**: Comprehensive search with multiple filter combinations
- **User Management**: Profile management with Replit OAuth integration

# External Dependencies

## Authentication Services
- **Replit Auth**: Primary authentication provider using OpenID Connect protocol
- **Session Storage**: PostgreSQL-based session management for persistent login state

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database operations with automatic migration support

## UI Component Libraries
- **Radix UI**: Headless UI components for accessibility and functionality
- **shadcn/ui**: Pre-built component library with consistent design system
- **Lucide React**: Icon library for consistent iconography

## Development Tools
- **Vite**: Build tool and development server with hot module replacement
- **TypeScript**: Type safety across frontend and backend
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **TanStack React Query**: Server state management with caching and synchronization

## Production Dependencies
- **Express.js**: Web server framework with middleware support
- **date-fns**: Date manipulation and formatting utilities
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- **memoizee**: Function memoization for performance optimization