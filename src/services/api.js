const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
  auth: {
    login: async (credentials) => {
      await delay(1000);
      if (
        credentials.email === 'demo@example.com' &&
        credentials.password === 'password'
      ) {
        return {
          token: 'mock-token',
          user: { id: 1, name: 'John Doe', email: 'demo@example.com' },
        };
      }
      throw new Error('Invalid credentials');
    },

    signup: async (userData) => {
      await delay(1000);
      return {
        token: 'mock-token',
        user: { id: 1, ...userData },
      };
    },
  },

  clients: {
    getAll: async () => {
      await delay(500);
      return [
        {
          id: 1,
          name: 'Acme Corp',
          email: 'contact@acme.com',
          phone: '+1-555-0123',
          address: '123 Business St, NY',
          status: 'Active',
          projects: 3,
        },
        {
          id: 2,
          name: 'Tech Solutions Inc',
          email: 'info@techsol.com',
          phone: '+1-555-0124',
          address: '456 Tech Ave, CA',
          status: 'Active',
          projects: 2,
        },
        {
          id: 3,
          name: 'Global Industries',
          email: 'hello@global.com',
          phone: '+1-555-0125',
          address: '789 Industry Blvd, TX',
          status: 'Inactive',
          projects: 1,
        },
      ];
    },

    getById: async (id) => {
      const clients = await api.clients.getAll();
      return clients.find((c) => c.id === parseInt(id));
    },

    create: async (clientData) => {
      await delay(500);
      return {
        id: Date.now(),
        ...clientData,
        projects: 0,
        status: 'Active',
      };
    },

    update: async (id, clientData) => {
      await delay(500);
      return { id: parseInt(id), ...clientData };
    },
  },

  projects: {
    getAll: async () => {
      await delay(500);
      return [
        {
          id: 1,
          name: 'Website Redesign',
          clientId: 1,
          clientName: 'Acme Corp',
          status: 'In Progress',
          budget: 25000,
          deadline: '2024-12-15',
          description: 'Complete website overhaul with modern design',
        },
        {
          id: 2,
          name: 'Mobile App Development',
          clientId: 1,
          clientName: 'Acme Corp',
          status: 'Planning',
          budget: 50000,
          deadline: '2025-03-20',
          description: 'Native mobile app for iOS and Android',
        },
        {
          id: 3,
          name: 'E-commerce Platform',
          clientId: 2,
          clientName: 'Tech Solutions Inc',
          status: 'Completed',
          budget: 75000,
          deadline: '2024-10-30',
          description: 'Custom e-commerce solution',
        },
      ];
    },

    getByClient: async (clientId) => {
      const projects = await api.projects.getAll();
      return projects.filter((p) => p.clientId === parseInt(clientId));
    },

    create: async (projectData) => {
      await delay(500);
      return { id: Date.now(), ...projectData };
    },

    update: async (id, projectData) => {
      await delay(500);
      return { id: parseInt(id), ...projectData };
    },
  },
};
