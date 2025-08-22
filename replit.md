# Portfolio Website

## Overview

This is a modern, multilingual portfolio website for Youssef DIDI, a Systems & Network Administrator with expertise in AI. The application features a responsive design with smooth animations, internationalization support (French/English), and a contact form. Built as a full-stack application with React frontend and Express backend, it showcases professional experience, education, skills, and provides a way for potential clients or employers to make contact.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for theming and Radix UI components for accessibility
- **Animations**: Framer Motion for smooth page transitions and component animations
- **State Management**: TanStack Query for server state management and custom React Context for language switching
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Development Setup**: Custom Vite integration for seamless development experience
- **API Design**: RESTful endpoints with centralized error handling and request/response logging
- **Validation**: Zod schemas shared between frontend and backend for consistent data validation

### Component Structure
- **UI Components**: Comprehensive shadcn/ui component library with Radix UI primitives
- **Layout**: Modular section-based architecture (Hero, About, Experience, Education, Skills, Contact, Footer)
- **Responsive Design**: Mobile-first approach with progressive enhancement
- **Internationalization**: Context-based language switching with translation key system

### Data Management
- **Database Ready**: Drizzle ORM configured for PostgreSQL with schema definitions for contacts
- **Type Safety**: Full TypeScript integration with Drizzle-Zod for runtime validation
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development

### Styling and Design System
- **Design Tokens**: CSS custom properties for consistent theming
- **Component Variants**: Class-variance-authority for systematic component styling
- **Responsive Grid**: CSS Grid and Flexbox for complex layouts
- **Color Palette**: Professional blue/purple gradient theme with dark mode support

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Router (Wouter)
- **TypeScript**: Full TypeScript support across frontend and backend
- **Build Tools**: Vite with React plugin and development enhancements

### UI and Styling
- **Radix UI**: Complete set of accessible UI primitives (@radix-ui/react-*)
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **Framer Motion**: Animation library for smooth user interactions
- **Lucide React**: Modern icon library

### Backend Infrastructure
- **Express.js**: Web application framework for Node.js
- **Database**: Drizzle ORM with PostgreSQL dialect (Neon Database serverless)
- **Validation**: Zod for schema validation and type inference

### Development and Quality
- **TypeScript**: Static type checking and enhanced developer experience
- **ESBuild**: Fast bundling for production builds
- **Replit Integration**: Development environment optimizations for Replit platform

### Form and Data Management
- **TanStack Query**: Powerful data synchronization for React applications
- **React Hook Form**: Performant forms with minimal re-renders
- **Date Utilities**: date-fns for date manipulation and formatting

### Session and Storage
- **PostgreSQL Session Store**: connect-pg-simple for session management
- **Environment Configuration**: Process environment variables for database connection