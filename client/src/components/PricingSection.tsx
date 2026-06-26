/**
 * PricingSection Component
 * Features isolated state management for billing toggle and currency switcher
 * No parent re-renders on state changes
 */

import { useState, useRef, useEffect } from "react";
import { getPricingTiers, getAvailableCurrencies } from "@/lib/pricingMatrix";
import { PricingCard } from "./PricingCard";

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [currency, setCurrency] = useState("USD");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const currencyRef = useRef<HTMLSelectElement>(null);

  const tiers = getPricingTiers();
  const currencies = getAvailableCurrencies();

  // Handle billing toggle with isolated state update
  const handleBillingToggle = () => {
    setIsAnnual(!isAnnual);

    // Trigger smooth animation on toggle
    if (toggleRef.current) {
      toggleRef.current.style.transition = "transform 200ms ease-out";
      toggleRef.current.style.transform = "scale(0.95)";
      setTimeout(() => {
        if (toggleRef.current) {
          toggleRef.current.style.transform = "scale(1)";
        }
      }, 100);
    }
  };

  // Handle currency change with isolated state update
  const handleCurrencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCurrency(e.target.value);

    // Trigger animation on currency change
    if (currencyRef.current) {
      currencyRef.current.style.transition = "opacity 200ms ease-out";
      currencyRef.current.style.opacity = "0.5";
      setTimeout(() => {
        if (currencyRef.current) {
          currencyRef.current.style.opacity = "1";
        }
      }, 100);
    }
  };

  return (
    <section className="section-padding bg-gradient-to-b from-background to-secondary/5">
      <div className="container">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="mb-4">Simple, Transparent Pricing</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect plan for your team. Scale as you grow.
          </p>
        </div>

        {/* Controls: Billing toggle and currency switcher */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-12">
          {/* Billing toggle */}
          <div className="flex items-center gap-4">
            <span
              className={`text-sm font-medium transition-colors ${
                !isAnnual ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              Monthly
            </span>
            <button
              ref={toggleRef}
              onClick={handleBillingToggle}
              className="relative w-14 h-8 bg-primary rounded-full transition-all duration-300 flex items-center px-1"
              aria-label="Toggle billing cycle"
            >
              <div
                className={`w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-300 ${
                  isAnnual ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
            <span
              className={`text-sm font-medium transition-colors ${
                isAnnual ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              Annual
              {isAnnual && (
                <span className="ml-2 inline-block bg-accent/20 text-accent px-2 py-0.5 rounded text-xs font-semibold">
                  Save 20%
                </span>
              )}
            </span>
          </div>

          {/* Currency switcher */}
          <div className="flex items-center gap-3">
            <label htmlFor="currency" className="text-sm font-medium">
              Currency:
            </label>
            <select
              ref={currencyRef}
              id="currency"
              value={currency}
              onChange={handleCurrencyChange}
              className="px-4 py-2 rounded-lg border-2 border-border bg-card text-foreground font-medium cursor-pointer transition-all duration-200 hover:border-primary focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            >
              {currencies.map((curr) => (
                <option key={curr} value={curr}>
                  {curr}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Pricing cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier) => (
            <PricingCard
              key={tier.id}
              tier={tier}
              isAnnual={isAnnual}
              currency={currency}
            />
          ))}
        </div>

        {/* FAQ note */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground">
            All plans include 14-day free trial. No credit card required.
          </p>
        </div>
      </div>
    </section>
  );
}
