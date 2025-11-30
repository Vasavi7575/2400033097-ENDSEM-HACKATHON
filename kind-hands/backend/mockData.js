// Mock data for demo purposes
const users = [
  { id: 1, name: 'Admin User', email: 'admin@kindhands.com', password: 'admin', role: 'admin', location: 'City', phone: '1234567890' },
  { id: 2, name: 'Donor User', email: 'donor@kindhands.com', password: 'donor', role: 'donor', location: 'City', phone: '1234567890' },
  { id: 3, name: 'Recipient User', email: 'recipient@kindhands.com', password: 'recipient', role: 'recipient', location: 'City', phone: '1234567890' },
  { id: 4, name: 'Logistics User', email: 'logistics@kindhands.com', password: 'logistics', role: 'logistics', location: 'City', phone: '1234567890' }
];

const drives = [
  { id: 1, title: 'Emergency Food Drive', description: 'Providing food to disaster victims', location: 'City Center', startDate: '2025-01-01', endDate: '2025-01-31', status: 'active', createdBy: 1 },
  { id: 2, title: 'Clothing Donation', description: 'Winter clothes for needy', location: 'Downtown', startDate: '2025-02-01', endDate: '2025-02-28', status: 'active', createdBy: 1 }
];

const donations = [];

const requests = [];

const feedbacks = [];

const inventory = [
  { id: 1, name: 'Rice', category: 'Food', quantity: 100, unit: 'kg' },
  { id: 2, name: 'Clothes', category: 'Clothing', quantity: 50, unit: 'pieces' }
];

const transports = [
  { id: 1, vehicle: 'Truck', capacity: 500, driver: 'John Doe', status: 'available' },
  { id: 2, vehicle: 'Van', capacity: 200, driver: 'Jane Smith', status: 'available' }
];

const deliveries = [
  // Example: { id: 1, donationId: 1, transportId: 1, destination: 'Recipient Location', status: 'pending', deliveryDate: '2025-01-15' }
];

module.exports = { users, drives, donations, requests, feedbacks, inventory, transports, deliveries };