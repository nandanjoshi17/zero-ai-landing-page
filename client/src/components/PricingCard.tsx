/**
 * PricingCard Component
 * Displays pricing for a single tier with isolated state updates
 * No parent re-renders on price changes
 */

import { useRef, useEffect } from "react";
import { PricingTier, calculatePrice, formatPrice } from "@/lib/pricingMatrix";
import { ChevronRight } from "./SvgIcon";
import { use3DTilt } from "@/hooks/use3DTilt";

interface PricingCardProps {
  tier: PricingTier;
  isAnnual: boolean;
  currency: string;
}

export function PricingCard({ tier, isAnnual, currency }: PricingCardProps) {
  const priceRef = useRef<HTMLSpanElement>(null);
  const billingRef = useRef<HTMLParagraphElement>(null);
  const cardRef = use3DTilt<HTMLDivElement>();

  // Calculate price
  const price = calculatePrice(tier.id, currency, isAnnual);
  const formattedPrice = formatPrice(price, currency);
  const monthlyPrice = calculatePrice(tier.id, currency, false);
  const savingsPercentage = isAnnual ? 20 : 0;

  // Update price text directly without re-rendering parent
  useEffect(() => {
    if (priceRef.current) {
      // Use CSS transition for smooth price change
      priceRef.current.style.transition = "opacity 200ms ease-out";
      priceRef.current.style.opacity = "0.5";

      setTimeout(() => {
        if (priceRef.current) {
          priceRef.current.textContent = formattedPrice;
          priceRef.current.style.opacity = "1";
        }
      }, 100);
    }

    if (billingRef.current) {
      const billingText = isAnnual
        ? `${formatPrice(price / 12, currency)}/month (billed annually)`
        : `${formattedPrice}/month`;
      billingRef.current.textContent = billingText;
    }
  }, [price, formattedPrice, isAnnual, currency]);

  return (
    <div
      ref={cardRef}
      className={`relative rounded-xl border-2 transition-all duration-300 ${
        tier.highlighted
          ? "border-primary bg-gradient-to-br from-primary/5 to-accent/5 shadow-xl scale-105"
          : "border-border bg-card hover:border-primary/50"
      }`}
    >
      {/* Badge for highlighted tier */}
      {tier.highlighted && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
            Most Popular
          </div>
        </div>
      )}

      <div className="p-8">
        {/* Tier name and description */}
        <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
        <p className="text-muted-foreground mb-6">{tier.description}</p>

        {/* Price display */}
        <div className="mb-6">
          <div className="flex items-baseline gap-2">
            <span
              ref={priceRef}
              className="text-4xl font-bold text-primary will-animate"
            >
              {formattedPrice}
            </span>
          </div>
          <p
            ref={billingRef}
            className="text-sm text-muted-foreground mt-2 will-animate"
          >
            {isAnnual
              ? `${formatPrice(price / 12, currency)}/month (billed annually)`
              : `${formattedPrice}/month`}
          </p>

          {/* Savings badge for annual */}
          {isAnnual && (
            <div className="mt-3 inline-block bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-semibold">
              Save {savingsPercentage}%
            </div>
          )}
        </div>

        {/* CTA Button */}
        <button
          className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 mb-8 flex items-center justify-center gap-2 ${
            tier.highlighted
              ? "bg-primary text-primary-foreground hover:shadow-lg hover:scale-105"
              : "border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          } active:scale-95`}
        >
          Get Started
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Features list */}
        <div className="space-y-4">
          {tier.features.map((feature, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>
              <span className="text-sm text-foreground">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
