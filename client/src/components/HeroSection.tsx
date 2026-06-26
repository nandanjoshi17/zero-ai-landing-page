/**
 * HeroSection Component
 * Premium hero with navigation and CTA
 */

import { useState, useEffect } from "react";
import { ChevronDown, Search } from "./SvgIcon";
import { useTheme } from "@/contexts/ThemeContext";
import { Moon, Sun } from "lucide-react";

export function HeroSection() {
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/80 backdrop-blur-md border-b border-border shadow-sm"
            : "bg-transparent"
        }`}
      >
        <nav className="container flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center p-1.5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-full h-full text-primary-foreground">
                <ellipse cx="12" cy="12" rx="6" ry="10" />
              </svg>
            </div>
            <span className="font-bold text-lg hidden sm:inline">Zero AI</span>
          </div>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Pricing
            </a>
            <a
              href="#faq"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              FAQ
            </a>
          </div>

          {/* CTA buttons */}
          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-secondary/10 rounded-lg transition-colors">
              <Search className="w-5 h-5" />
            </button>
            {toggleTheme && (
              <button 
                onClick={toggleTheme}
                className="p-2 hover:bg-secondary/10 rounded-lg transition-colors"
                aria-label="Toggle Theme"
              >
                {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </button>
            )}
            <button className="px-4 py-2 text-sm font-semibold rounded-lg border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200 active:scale-95">
              Sign In
            </button>
          </div>
        </nav>
      </header>

      {/* Hero content */}
      <section className="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-b from-background via-background to-secondary/5 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-50" />
        </div>

        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-block mb-6 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <span className="text-sm font-semibold text-primary">
                🚀 Now available for enterprise
              </span>
            </div>

            {/* Main heading */}
            <h1 className="mb-6 animate-fadeInUp">
              Power Your Future with AI
            </h1>

            {/* Subheading */}
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fadeInUp stagger-1">
              Advanced data automation platform for enterprise-scale intelligence.
              Build, deploy, and scale autonomous workflows in minutes.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fadeInUp stagger-2">
              <button className="px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200 active:scale-95 flex items-center gap-2">
                Start Free Trial
                <span className="text-lg">→</span>
              </button>
              <button className="px-8 py-4 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary hover:text-primary-foreground transition-all duration-200 active:scale-95">
                Watch Demo
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 py-12 border-t border-b border-border animate-fadeInUp stagger-3">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">10k+</div>
                <p className="text-sm text-muted-foreground">Active Users</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">99.99%</div>
                <p className="text-sm text-muted-foreground">Uptime SLA</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">50ms</div>
                <p className="text-sm text-muted-foreground">Avg Response</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-muted-foreground" />
        </div>
      </section>
    </>
  );
}
