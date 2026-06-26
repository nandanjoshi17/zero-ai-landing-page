/**
 * SocialProofSection Component
 * Testimonials and enterprise logos
 */

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Chen",
    role: "VP of Operations",
    company: "TechCorp",
    content:
      "Zero AI transformed our data workflows. We reduced manual processing by 80% and improved accuracy significantly.",
    rating: 5,
  },
  {
    id: "2",
    name: "Marcus Johnson",
    role: "CTO",
    company: "DataFlow Systems",
    content:
      "The platform is incredibly intuitive. Our team was productive within days, not weeks. Highly recommended.",
    rating: 5,
  },
  {
    id: "3",
    name: "Elena Rodriguez",
    role: "Head of Analytics",
    company: "InsightAI",
    content:
      "Security and compliance were our top concerns. Zero AI exceeded all our requirements with flying colors.",
    rating: 5,
  },
];

const COMPANY_LOGOS = [
  "TechCorp",
  "DataFlow",
  "InsightAI",
  "CloudScale",
  "AutomateX",
  "SmartData",
];

export function SocialProofSection() {
  return (
    <section className="section-padding bg-background">
      <div className="container">
        {/* Testimonials */}
        <div className="mb-20">
          <h2 className="text-center mb-12">Trusted by Leading Companies</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, idx) => (
              <div
                key={testimonial.id}
                className="p-8 rounded-xl border-2 border-border bg-card hover:border-primary/50 transition-all duration-300"
                style={{
                  animation: `fadeInUp 500ms ease-out ${idx * 100}ms forwards`,
                  opacity: 0,
                }}
              >
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <span key={i} className="text-primary text-lg">
                      ★
                    </span>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="border-t border-border pt-4">
                  <p className="font-bold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Company logos */}
        <div className="border-t border-border pt-12">
          <p className="text-center text-muted-foreground mb-8">
            Trusted by 10,000+ companies worldwide
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {COMPANY_LOGOS.map((company, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center h-16 px-4 rounded-lg border-2 border-border bg-card/50 hover:border-primary/50 transition-all duration-300"
              >
                <span className="text-sm font-semibold text-muted-foreground">
                  {company}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
