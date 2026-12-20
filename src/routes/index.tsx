import type { CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { MarketingCompass } from "@/components/service/services/MarketingCompass";
import { PillarsSection } from "@/components/home/PillarsSection";
import { RoiCalculator } from "@/components/home/RoiCalculator";
import { WorkflowSimulator } from "@/components/home/WorkflowSimulator";
import { FaqSection } from "@/components/home/FaqSection";
import { WhoWeWorkWith } from "@/components/home/WhoWeWorkWith";
import { MeetYourTeam } from "@/components/home/MeetYourTeam";
import { ClientReviews } from "@/components/home/ClientReviews";
import { NexusSection } from "@/components/home/NexusSection";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AutomateMe® | Marketing Strategy, Execution & Technology" },
      {
        name: "description",
        content:
          "AutomateMe® helps established service-based businesses attract qualified leads, improve conversions, and grow through marketing strategy, hands-on execution, and smarter technology.",
      },
      {
        property: "og:title",
        content: "AutomateMe® | Your Entire Marketing Department. Without Hiring an Entire Team.",
      },
      {
        property: "og:description",
        content:
          "Marketing strategy, digital advertising, website development, sales funnels, CRM, and marketing automation — all under one roof.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const disciplines = [
  {
    n: "01",
    t: "Strategy & Messaging",
    d: "Understand what motivates your ideal clients, position your offer effectively, and create messaging that speaks directly to the people you want to attract.",
  },
  {
    n: "02",
    t: "Conversion Systems",
    d: "Turn interest into action with expertly built sales funnels, websites, and advertising campaigns designed to guide prospects toward becoming clients.",
  },
  {
    n: "03",
    t: "Marketing Automation",
    d: "Improve your lead follow-up, nurture potential clients, and streamline your sales process with automated systems that keep opportunities from slipping through the cracks.",
  },
];

function HomePage() {
  return (
    <div className="page-aura relative">
      <HeroSection />

      {/* Section 2: The Marketing Compass assessment — compact variant (no intro copy, no step bar) */}
      <MarketingCompass compact />

      {/* Section 3: Three Core Disciplines — transparent so the page canvas
          keeps drifting through it (no opaque band, no seam) */}
      <section className="sect py-28 relative">
        <div
          className="glow glow-navy"
          style={{ width: "55rem", height: "45rem", top: "18rem", left: "25%" }}
        />
        <div className="bg-grid absolute inset-0 opacity-70" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-5xl font-serif font-bold mt-2 mb-5 text-white leading-tight">
                Why <span className="shimmer">Generating More Leads</span> Isn&apos;t Always the
                Answer
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                It&apos;s about having the right messaging, conversion strategies, and automated
                follow-up working together to turn more prospects into paying clients.
              </p>
            </div>
          </Reveal>

          {/* Three Steps with Connected Circles and Line */}
          <Reveal delay={120}>
            <div className="relative">
              {/* Desktop connected track: the line passes directly through each circle */}
              <div className="hidden lg:block relative mb-12">
                {/* Continuous connecting line in Slate Navy (#333F5D) with a travelling light */}
                <div className="track-line absolute top-1/2 left-[16.6667%] right-[16.6667%] h-[2px] -translate-y-1/2 z-0" />
                {/* 3 Aligned Circles — breathing glow + expanding ring */}
                <div className="grid grid-cols-3 relative z-10">
                  {disciplines.map((c, i) => (
                    <div key={c.n} className="flex justify-center">
                      <div
                        className="track-node relative w-10 h-10 rounded-full border-2 flex items-center justify-center"
                        style={{ "--d": `${i * 0.55}s` } as CSSProperties}
                      >
                        <span className="track-num">{c.n}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Desktop Content Grid (aligned under the circles) */}
              <div className="hidden lg:grid grid-cols-3 gap-10 text-center">
                {disciplines.map((c) => (
                  <div key={c.n} className="group px-4">
                    <h3 className="text-2xl font-serif font-bold mb-3 text-white group-hover:text-electric transition-colors">
                      {c.t}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed max-w-sm mx-auto">
                      {c.d}
                    </p>
                  </div>
                ))}
              </div>

              {/* Mobile Content Stack with Vertical Connected Line */}
              <div className="lg:hidden relative pl-12 space-y-10">
                {/* Vertical line through circles on mobile, with a travelling light */}
                <div className="track-line track-line-v absolute left-[18px] top-4 bottom-4 w-[2px] -translate-x-1/2" />
                {disciplines.map((c, i) => (
                  <div key={c.n} className="relative">
                    <div
                      className="track-node absolute -left-12 top-0.5 w-10 h-10 rounded-full border-2 flex items-center justify-center"
                      style={{ "--d": `${i * 0.55}s` } as CSSProperties}
                    >
                      <span className="track-num">{c.n}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-serif font-bold text-white mb-2">{c.t}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{c.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <PillarsSection />
      <RoiCalculator />
      <WorkflowSimulator />
      <WhoWeWorkWith />
      <MeetYourTeam />
      <ClientReviews />
      <NexusSection />
      <FaqSection />

      {/* Section 12: Final Call to Action — electric finale */}
      <section className="sect py-32">
        <div
          className="glow glow-electric"
          style={{
            width: "50rem",
            height: "50rem",
            top: "-8rem",
            left: "50%",
            transform: "translateX(-50%)",
          }}
        />
        <div
          className="glow glow-navy"
          style={{ width: "44rem", height: "44rem", bottom: "-14rem", left: "-10rem" }}
        />
        <div className="bg-grid absolute inset-0" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Reveal>
            <span className="num-tag">Let&apos;s Talk About Your Business</span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold mt-4 mb-6 leading-tight">
              Ready to Get More Out of <span className="shimmer">Your Marketing?</span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              Whether you&apos;re looking to attract better leads, improve your conversions, or
              build a more effective marketing system, we&apos;ll help you identify the right
              opportunities for your business. Let&apos;s talk about where you are, where you want
              to go, and how we can help you get there.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-xl shadow-electric/30 hover:shadow-electric/60 hover:scale-[1.03] transition-all"
              >
                <span>Book Demo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full panel border border-border px-7 py-4 text-sm font-medium text-foreground hover:border-electric/50 hover:text-electric transition-all"
              >
                <span>Explore Our Services</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <p className="text-xs text-muted-foreground mt-6">
              A conversation about your business, your marketing challenges, and what&apos;s
              possible.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
