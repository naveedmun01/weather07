# Weather App Project

## Overview

This is a professional weather forecasting application built with React, TypeScript, and Express. The app provides real-time weather data, 5-day forecasts, weather alerts, and interactive maps with a modern, responsive interface. It uses the OpenWeatherMap API for weather data and includes monetization features through ad placements and analytics tracking.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and better development experience
- **Build Tool**: Vite for fast development builds and optimized production bundles
- **UI Framework**: Shadcn/UI components built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

### Backend Architecture
- **Server**: Express.js with TypeScript running in ESM mode
- **Database ORM**: Drizzle ORM configured for PostgreSQL with migration support
- **Session Storage**: Connect-pg-simple for PostgreSQL-backed session management
- **API Design**: RESTful endpoints with proper error handling and logging middleware
- **Development**: Hot reload with Vite integration for seamless full-stack development

### Data Storage Solutions
- **Primary Database**: PostgreSQL via Neon serverless database
- **Schema Management**: Drizzle Kit for migrations and schema synchronization
- **Caching**: In-memory storage for development with production-ready session management
- **Weather Data**: External API integration with OpenWeatherMap with 10-minute cache headers

### Authentication and Authorization
- **Session-based Authentication**: Express sessions with PostgreSQL storage
- **User Management**: Basic user schema with username/password authentication
- **Security**: Password hashing and secure session configuration

### External Service Integrations
- **Weather API**: OpenWeatherMap API for current weather, forecasts, and alerts
- **Geolocation**: Browser Geolocation API for automatic location detection
- **Analytics**: Custom event tracking system for usage monitoring
- **Font Services**: Google Fonts (Inter) and Font Awesome for icons
- **Development Tools**: Replit integration with cartographer and runtime error overlay

### Key Design Patterns
- **Component Architecture**: Modular React components with separation of concerns
- **Custom Hooks**: Reusable hooks for geolocation, weather data, and UI state
- **Error Boundaries**: Comprehensive error handling with user-friendly error states
- **Responsive Design**: Mobile-first approach with breakpoint-specific layouts
- **Type Safety**: End-to-end TypeScript with strict configuration and Zod validation
- **Performance Optimization**: Query caching, image optimization, and lazy loading strategies

## External Dependencies

### Weather Services
- **OpenWeatherMap API**: Primary weather data provider for current conditions, forecasts, and alerts
- **Default API Key**: Includes fallback API key for development/demo purposes

### Database and Storage
- **Neon Database**: Serverless PostgreSQL hosting
- **Connect-pg-simple**: PostgreSQL session store

### UI and Styling
- **Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Font Awesome**: Icon library
- **Google Fonts**: Web font service

### Development and Build Tools
- **Vite**: Frontend build tool and development server
- **Replit**: Cloud development environment with specialized plugins
- **PostCSS**: CSS processing with Autoprefixer

### Analytics and Monetization
- **Custom Analytics**: Event tracking system for user behavior analysis
- **Ad Placement System**: Structured ad slots for revenue generation