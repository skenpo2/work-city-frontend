# Client & Project Management Application

A modern, responsive web application for managing clients and projects built with React, React Router, Tailwind CSS, and following accessibility best practices.

## Features

- **React Router Integration**: Proper client-side routing with protected routes and navigation
- **Responsive Design**: Mobile-first approach with seamless experience across all devices
- **Client Management**: Add, edit, view, and manage client profiles with detailed information
- **Project Management**: Create and track projects with status, budgets, and deadlines
- **Dashboard Views**: Comprehensive dashboards for both clients and projects
- **Authentication**: Login/Signup functionality with demo credentials and route protection
- **Accessibility**: WCAG compliant with proper ARIA labels, keyboard navigation, and screen reader support
- **Modern UI**: Clean, professional interface using Tailwind CSS
- **Persistent Sessions**: LocalStorage integration for maintaining user sessions

## Technologies Used

- **React**: Modern React with hooks and functional components
- **React Router**: Client-side routing with nested routes and protected routes
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Lucide React**: Beautiful, customizable SVG icons
- **Axios**: HTTP client for API requests (currently mock implementation)
- **Context API**: State management for authentication
- **LocalStorage**: Session persistence

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd client-project-management
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Demo Credentials

For testing the application, use these demo credentials:

- **Email**: demo@example.com
- **Password**: password

## Routes

### Public Routes

- `/` - Home page
- `/login` - Login page
- `/signup` - Signup page

### Protected Routes

- `/dashboard` - Client dashboard
- `/clients/add` - Add new client
- `/clients/:id` - View client profile
- `/clients/:id/edit` - Edit client
- `/projects` - Project dashboard
- `/projects/add` - Add new project
- `/projects/:id/edit` - Edit project
- `/clients/:clientId/projects/add` - Add project for specific client

## Key Features

### React Router Integration

- **Nested Routes**: Clean URL structure with meaningful paths
- **Protected Routes**: Automatic redirection to login for unauthorized users
- **URL Parameters**: Dynamic routes for client and project IDs
- **Navigation Guards**: Proper handling of authentication state
- **Browser History**: Full back/forward button support

### Authentication & Security

- **Protected Routes**: Automatic redirection with return URL handling
- **Session Persistence**: User sessions maintained across browser refreshes
- **Authentication Context**: Centralized auth state management
- **Logout Handling**: Proper cleanup and redirection

### Client Management

- **RESTful URLs**: `/clients/:id` for individual client pages
- **CRUD Operations**: Create, read, update operations with proper routing
- **Client Profile**: Detailed view with associated projects
- **Status Management**: Active/Inactive client status tracking

### Project Management

- **Client Association**: Projects linked to specific clients
- **Status Tracking**: Planning, In Progress, On Hold, Completed statuses
- **Budget Management**: Financial tracking with proper formatting
- **Deadline Management**: Date handling and display

### Responsive Design

- **Mobile Navigation**: Collapsible menu with proper accessibility
- **Breakpoint Optimization**: Tailwind responsive utilities
- **Touch-Friendly**: Optimized for mobile interactions
- **Cross-Device**: Consistent experience across all screen sizes

### Accessibility Features

- **Semantic HTML**: Proper HTML5 structure
- **ARIA Labels**: Screen reader support
- **Keyboard Navigation**: Full keyboard accessibility
- **Focus Management**: Proper focus indicators and management
- **High Contrast**: Support for high contrast mode
- **Screen Reader**: Optimized for assistive technologies

## API Integration

The application currently uses a mock API service (`services/api.js`) that simulates real API calls with delays. To integrate with a real backend:

1. Replace the mock functions in `api.js` with actual Axios calls
2. Update the API endpoints to match your backend
3. Add error handling and loading states as needed
4. Configure authentication tokens and headers

Example real API integration:

```javascript
import axios from 'axios';

const API_BASE_URL = 'https://your-api.com/api';

//  axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// auth token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const api = {
  auth: {
    login: async (credentials) => {
      const response = await apiClient.post('/auth/login', credentials);
      return response.data;
    },
    signup: async (userData) => {
      const response = await apiClient.post('/auth/signup', userData);
      return response.data;
    },
  },
  clients: {
    getAll: async () => {
      const response = await apiClient.get('/clients');
      return response.data;
    },
    getById: async (id) => {
      const response = await apiClient.get(`/clients/${id}`);
      return response.data;
    },
    create: async (clientData) => {
      const response = await apiClient.post('/clients', clientData);
      return response.data;
    },
    update: async (id, clientData) => {
      const response = await apiClient.put(`/clients/${id}`, clientData);
      return response.data;
    },
  },
  projects: {
    getAll: async () => {
      const response = await apiClient.get('/projects');
      return response.data;
    },
    getByClient: async (clientId) => {
      const response = await apiClient.get(`/clients/${clientId}/projects`);
      return response.data;
    },
    create: async (projectData) => {
      const response = await apiClient.post('/projects', projectData);
      return response.data;
    },
    update: async (id, projectData) => {
      const response = await apiClient.put(`/projects/${id}`, projectData);
      return response.data;
    },
  },
};
```

### Styling

- All styles are built with Tailwind CSS

## 🔍 SEO & Performance

- **React Router**: Proper client-side routing with SEO-friendly URLs
- **Semantic HTML**: Proper HTML structure for search engines

## Testing

The application structure supports easy testing:

```javascript
// Example to test protected route
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import App from './App';

test('redirects to login when not authenticated', () => {
  render(
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  );

  // Test implementation
});
```

## Deployment

### Build for Production

```bash
npm run build
```
