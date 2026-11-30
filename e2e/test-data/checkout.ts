type CheckoutConfig = {
  baseUrl: string;
  credentials: {
    standardUser: {
      username: string;
      password: string;
    };
  };
};

const checkoutConfig = require('./checkout.config.json') as CheckoutConfig;

export const baseUrl = checkoutConfig.baseUrl;

export const user = checkoutConfig.credentials.standardUser;

export const customer = {
  firstName: 'Alex',
  lastName: 'Tester',
  postalCode: '12345',
};

export const products = {
  backpack: {
    name: 'Sauce Labs Backpack',
    id: 'sauce-labs-backpack',
    price: '$29.99',
  },
  bikeLight: {
    name: 'Sauce Labs Bike Light',
    id: 'sauce-labs-bike-light',
    price: '$9.99',
  },
} as const;

export const totals = {
  single: { item: '$29.99', tax: '$2.40', total: '$32.39' },
  multiple: { item: '$39.98', tax: '$3.20', total: '$43.18' },
} as const;

export const checkoutInformationErrors = [
  {
    title: 'Reject checkout when first name is missing',
    customer: { firstName: '', lastName: customer.lastName, postalCode: customer.postalCode },
    error: 'Error: First Name is required',
  },
  {
    title: 'Reject checkout when last name is missing',
    customer: { firstName: customer.firstName, lastName: '', postalCode: customer.postalCode },
    error: 'Error: Last Name is required',
  },
  {
    title: 'Reject checkout when postal code is missing',
    customer: { firstName: customer.firstName, lastName: customer.lastName, postalCode: '' },
    error: 'Error: Postal Code is required',
  },
] as const;
