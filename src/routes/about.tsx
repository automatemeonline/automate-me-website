import { createFileRoute } from "@tanstack/react-router";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutStats } from "@/components/about/AboutStats";
import { AboutStory } from "@/components/about/AboutStory";
import { AboutFounders } from "@/components/about/AboutFounders";
import { AboutMission } from "@/components/about/AboutMission";
import { AboutClosingCta } from "@/components/about/AboutClosingCta";
import { ClientReviews } from "@/components/home/ClientReviews";

const HERO_PHOTO =
  "https://vibe.filesafe.space/1796405430449183583/attachments/3f394f0d-a4a8-48a8-94c1-a4377ff1e364.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About AutomateMe® | A Boutique Marketing Agency" },
      {
        name: "description",
        content:
          "Meet Andy and Meghan Clor, the husband-and-wife team behind AutomateMe® — a boutique marketing agency helping service-based businesses grow.",
      },
      { property: "og:title", content: "About AutomateMe® | A Boutique Marketing Agency" },
      {
        property: "og:description",
        content:
          "A Scottsdale, Arizona-based marketing agency helping service-based businesses nationwide attract their ideal clients, improve conversions, and grow.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: HERO_PHOTO },
      { name: "twitter:image", content: HERO_PHOTO },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="page-aura relative">
      <AboutHero />
      <AboutStats />
      <AboutStory />
      <AboutFounders />
      <AboutMission />
      <ClientReviews />
      <AboutClosingCta />
    </div>
  );
}
