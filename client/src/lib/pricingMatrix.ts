/**
 * Pricing Matrix Configuration
 * Dynamic multi-currency pricing with annual discount
 * No hardcoded values - all computed from matrix
 */

export interface PricingTier {
  id: string;
  name: string;
  description: string;
  basePrice: number; // Base price in USD
  features: string[];
  highlighted?: boolean;
}

export interface CurrencyRate {
  code: string;
  symbol: string;
  rate: number; // Conversion rate from USD
}

export interface PricingMatrix {
  tiers: PricingTier[];
  currencies: Record<string, CurrencyRate>;
  annualDiscountMultiplier: number;
}

// Currency conversion rates (example rates, can be updated)
const CURRENCIES: Record<string, CurrencyRate> = {
  USD: {
    code: "USD",
    symbol: "$",
    rate: 1,
  },
  INR: {
    code: "INR",
    symbol: "₹",
    rate: 83.12, // 1 USD = 83.12 INR (example)
  },
  EUR: {
    code: "EUR",
    symbol: "€",
    rate: 0.92, // 1 USD = 0.92 EUR (example)
  },
};

// Pricing tiers with base prices in USD
const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    description: "Perfect for small teams",
    basePrice: 99,
    features: [
      "Up to 1,000 automations",
      "Basic analytics",
      "Email support",
      "1 team member",
      "API access",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    description: "For growing businesses",
    basePrice: 299,
    features: [
      "Up to 10,000 automations",
      "Advanced analytics",
      "Priority support",
      "Up to 5 team members",
      "API access",
      "Custom integrations",
      "Webhook support",
    ],
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "For large organizations",
    basePrice: 999,
    features: [
      "Unlimited automations",
      "Real-time analytics",
      "24/7 dedicated support",
      "Unlimited team members",
      "API access",
      "Custom integrations",
      "Webhook support",
      "SLA guarantee",
      "Custom deployment",
    ],
  },
];

// Annual discount: 20% off (multiply by 0.8)
const ANNUAL_DISCOUNT_MULTIPLIER = 0.8;

export const pricingMatrix: PricingMatrix = {
  tiers: PRICING_TIERS,
  currencies: CURRENCIES,
  annualDiscountMultiplier: ANNUAL_DISCOUNT_MULTIPLIER,
};

/**
 * Calculate price for a tier in a specific currency
 * @param tierId - Tier ID
 * @param currencyCode - Currency code (USD, INR, EUR)
 * @param isAnnual - Whether to apply annual discount
 * @returns Calculated price
 */
export function calculatePrice(
  tierId: string,
  currencyCode: string,
  isAnnual: boolean
): number {
  const tier = pricingMatrix.tiers.find((t) => t.id === tierId);
  const currency = pricingMatrix.currencies[currencyCode];

  if (!tier || !currency) {
    return 0;
  }

  let price = tier.basePrice * currency.rate;

  if (isAnnual) {
    price = price * 12 * pricingMatrix.annualDiscountMultiplier;
  }

  return Math.round(price * 100) / 100; // Round to 2 decimals
}

/**
 * Format price with currency symbol
 * @param price - Price value
 * @param currencyCode - Currency code
 * @returns Formatted price string
 */
export function formatPrice(price: number, currencyCode: string): string {
  const currency = pricingMatrix.currencies[currencyCode];
  if (!currency) return `${price}`;

  // Format based on currency
  if (currencyCode === "INR") {
    return `${currency.symbol}${Math.round(price).toLocaleString("en-IN")}`;
  } else if (currencyCode === "EUR") {
    return `${currency.symbol}${price.toLocaleString("en-DE", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  } else {
    // USD
    return `${currency.symbol}${price.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
}

/**
 * Get all available currencies
 */
export function getAvailableCurrencies(): string[] {
  return Object.keys(pricingMatrix.currencies);
}

/**
 * Get all pricing tiers
 */
export function getPricingTiers(): PricingTier[] {
  return pricingMatrix.tiers;
}
