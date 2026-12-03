/**
 * Demo data seeder for Zaneko Lending Intelligence local development.
 * Run with: node scripts/seed-demo.js
 */

export const DEMO_COUNTRIES = [
  { code: 'KE', name: 'Kenya', currency: 'KES', rail: 'M-Pesa', pauseThreshold: 50000 },
  { code: 'GH', name: 'Ghana', currency: 'GHS', rail: 'MTN MoMo', pauseThreshold: 3000 },
  { code: 'NG', name: 'Nigeria', currency: 'NGN', rail: 'Flutterwave', pauseThreshold: 500000 },
  { code: 'SN', name: 'Senegal', currency: 'XOF', rail: 'Wave', pauseThreshold: 300000 },
];

export const DEMO_APPLICATIONS = [
  {
    id: 'demo-loan-1',
    applicant: 'Grace Achieng',
    occupation: 'market_vendor',
    countryCode: 'KE',
    amount: 12000,
    purpose: 'Maize restock',
    status: 'approved',
  },
  {
    id: 'demo-loan-2',
    applicant: 'Kofi Mensah',
    occupation: 'cocoa_farmer',
    countryCode: 'GH',
    amount: 4500,
    purpose: 'Harvest inputs',
    status: 'under_review',
  },
];

if (process.argv[1] && process.argv[1].endsWith('seed-demo.js')) {
  console.log('Seeded countries:', DEMO_COUNTRIES.length);
  console.log('Seeded applications:', DEMO_APPLICATIONS.length);
}
