/**
 * Azure Function for managing subscriptions (V4 Programming Model)
 */

import { app } from '@azure/functions';

// Mock subscription data
const mockSubscriptions = [
  {
    id: 1,
    name: "Netflix Premium",
    cost: 19.99,
    renewalDate: "2025-11-05",
    isActive: true,
    category: "Entertainment"
  },
  {
    id: 2,
    name: "Spotify Premium",
    cost: 9.99,
    renewalDate: "2025-10-15",
    isActive: true,
    category: "Music"
  },
  {
    id: 3,
    name: "Adobe Creative Cloud",
    cost: 52.99,
    renewalDate: "2025-12-01",
    isActive: true,
    category: "Software"
  },
  {
    id: 4,
    name: "Gym Membership",
    cost: 45.00,
    renewalDate: "2025-10-01",
    isActive: true,
    category: "Fitness"
  },
  {
    id: 5,
    name: "AWS Premium Plan",
    cost: 99.99,
    renewalDate: "2025-11-20",
    isActive: true,
    category: "Cloud Services"
  }
];

app.http('subscriptions', {
  methods: ['GET'],
  authLevel: 'anonymous',
  handler: async (request, context) => {
    context.log('Subscriptions function triggered by GET request');
    
    return {
      status: 200,
      headers: {
        'Content-Type': 'application/json'
      },
      jsonBody: {
        data: mockSubscriptions
      }
    };
  }
});

