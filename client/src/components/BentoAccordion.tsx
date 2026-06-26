/**
 * BentoAccordion Component
 * Responsive Bento grid on desktop → Accordion on mobile
 * Context lock: maintains active index when resizing
 * No external animation libraries - pure CSS and React
 */

import { useState, useRef, useEffect } from "react";
import {
  Cube,
  Settings,
  TrendingUp,
  ChartPie,
  ChevronDown,
} from "./SvgIcon";
import { use3DTilt } from "@/hooks/use3DTilt";

interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  details: string[];
}

const FEATURES: Feature[] = [
  {
    id: "secure",
    title: "Secure Guard",
    description: "Enterprise-grade security",
    icon: <Settings className="w-8 h-8" />,
    details: [
      "End-to-end encryption",
      "SOC 2 Type II certified",
      "Zero-knowledge architecture",
      "Compliance: GDPR, HIPAA, SOC 2",
    ],
  },
  {
    id: "agent",
    title: "Agent Build",
    description: "Create intelligent workflows",
    icon: <Cube className="w-8 h-8" />,
    details: [
      "Visual workflow builder",
      "No-code automation",
      "Pre-built templates",
      "Custom logic support",
    ],
  },
  {
    id: "scale",
    title: "Cloud Scale",
    description: "Unlimited growth potential",
    icon: <TrendingUp className="w-8 h-8" />,
    details: [
      "Auto-scaling infrastructure",
      "99.99% uptime SLA",
      "Global CDN",
      "Horizontal scaling",
    ],
  },
  {
    id: "mining",
    title: "Data Mining",
    description: "Extract actionable insights",
    icon: <ChartPie className="w-8 h-8" />,
    details: [
      "Real-time analytics",
      "Advanced reporting",
      "Custom dashboards",
      "Data export capabilities",
    ],
  },
];

function BentoCard({ feature, idx, activeIndex, onHover, onLeave }: {
  feature: Feature;
  idx: number;
  activeIndex: number | null;
  onHover: (idx: number) => void;
  onLeave: () => void;
}) {
  const cardRef = use3DTilt<HTMLDivElement>();

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => onHover(idx)}
      onMouseLeave={onLeave}
      className={`relative p-8 rounded-xl border-2 cursor-pointer transition-all duration-300 will-animate ${
        activeIndex === idx
          ? "border-primary bg-gradient-to-br from-primary/10 to-accent/10 shadow-xl scale-105"
          : "border-border bg-card hover:border-primary/50"
      }`}
    >
      {/* Icon */}
      <div
        className={`mb-4 transition-all duration-300 ${
          activeIndex === idx ? "text-primary scale-110" : "text-muted-foreground"
        }`}
      >
        {feature.icon}
      </div>

      {/* Title and description */}
      <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
      <p className="text-sm text-muted-foreground mb-4">
        {feature.description}
      </p>

      {/* Details (shown on hover) */}
      <div
        className={`overflow-hidden transition-all duration-300 ${
          activeIndex === idx ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="space-y-2 pt-4 border-t border-border">
          {feature.details.map((detail, i) => (
            <li
              key={i}
              className="text-sm text-foreground flex items-start gap-2"
              style={{
                animation:
                  activeIndex === idx
                    ? `slideInLeft 300ms ease-out ${i * 50}ms forwards`
                    : "none",
                opacity: activeIndex === idx ? 1 : 0,
              }}
            >
              <span className="text-primary font-bold">•</span>
              {detail}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function BentoAccordion() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<(HTMLDivElement | null)[]>([]);
  const prevIsMobile = useRef(false);

  // Detect mobile breakpoint and handle context lock
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      
      // If we just crossed from Desktop to Mobile and there's an active hover
      if (mobile && !prevIsMobile.current && activeIndex !== null) {
        const panel = panelsRef.current[activeIndex];
        if (panel) {
          // Temporarily remove transition and collapse
          panel.style.transition = "none";
          panel.style.maxHeight = "0px";
          
          // Force layout recalculation
          void panel.offsetHeight;
          
          // Restore transition and animate to full height
          panel.style.transition = "max-height 500ms cubic-bezier(0.4, 0, 0.2, 1)";
          panel.style.maxHeight = "24rem"; // equivalent to max-h-96
          
          // Clean up inline styles after animation
          setTimeout(() => {
            panel.style.transition = "";
            panel.style.maxHeight = "";
          }, 500);
        }
      }

      prevIsMobile.current = mobile;
      setIsMobile(mobile);
    };

    // Initial check
    handleResize();

    // Add listener
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeIndex]);

  // Handle accordion item toggle
  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  // Handle bento item hover (desktop only)
  const handleBentoHover = (index: number) => {
    if (!isMobile) {
      setActiveIndex(index);
    }
  };

  const handleBentoLeave = () => {
    if (!isMobile) {
      setActiveIndex(null);
    }
  };

  return (
    <section className="section-padding bg-background">
      <div className="container">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="mb-4">Core Capabilities</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed for enterprise automation
          </p>
        </div>

        {/* Desktop Bento Grid (hidden on mobile) */}
        <div
          ref={containerRef}
          className="hidden lg:grid grid-cols-2 gap-6 mb-12"
        >
          {FEATURES.map((feature, idx) => (
            <BentoCard
              key={feature.id}
              feature={feature}
              idx={idx}
              activeIndex={activeIndex}
              onHover={handleBentoHover}
              onLeave={handleBentoLeave}
            />
          ))}
        </div>

        {/* Mobile Accordion (hidden on desktop) */}
        <div className="lg:hidden space-y-3">
          {FEATURES.map((feature, idx) => (
            <div
              key={feature.id}
              className="border-2 border-border rounded-lg overflow-hidden transition-all duration-300"
            >
              {/* Accordion header */}
              <button
                onClick={() => toggleAccordion(idx)}
                className={`w-full px-6 py-4 flex items-center justify-between transition-all duration-300 ${
                  activeIndex === idx
                    ? "bg-primary/10 border-b-2 border-primary"
                    : "bg-card hover:bg-card/80"
                }`}
              >
                <div className="flex items-center gap-4 text-left">
                  <div
                    className={`transition-colors duration-300 ${
                      activeIndex === idx ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${
                    activeIndex === idx ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Accordion content */}
              <div
                ref={(el) => (panelsRef.current[idx] = el)}
                className={`overflow-hidden transition-all duration-300 ${
                  activeIndex === idx ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="px-6 py-4 bg-card/50 border-t border-border">
                  <ul className="space-y-3">
                    {feature.details.map((detail, i) => (
                      <li
                        key={i}
                        className="text-sm text-foreground flex items-start gap-3"
                      >
                        <span className="text-primary font-bold flex-shrink-0">
                          ✓
                        </span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
