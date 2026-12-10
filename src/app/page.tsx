import Link from "next/link";
import { Hero } from "@/components/home/hero";
import { Features } from "@/components/home/features";
import { IntelligenceRoute } from "@/components/home/intelligence-route";
import { HowItWorks } from "@/components/home/how-it-works";
import { FeaturedModelCard } from "@/components/models/model-card";
import { DemoBanner } from "@/components/ui/demo-banner";
import { Badge } from "@/components/ui/badge";
import { announcements, getFeaturedModels, models, providers } from "@/lib/data";

export default function HomePage() {
  const featured = getFeaturedModels();

  return (
    <>
      <DemoBanner />
      <Hero />
      <Features />
      <IntelligenceRoute />

      <section className="py-20 border-t border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Models</h2>
              <p className="text-muted">Explore {models.length} sample models across {providers.length} providers</p>
            </div>
            <Link href="/models" className="text-sm text-accent hover:text-accent-hover font-medium hidden sm:block">
              View all →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((model) => (
              <FeaturedModelCard key={model.id} model={model} />
            ))}
          </div>
        </div>
      </section>

      <HowItWorks />

      <section className="py-20 border-t border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold mb-10">Recent Announcements</h2>
          <div className="space-y-4">
            {announcements.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-border bg-background p-6 hover:border-accent/30 transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-foreground">{item.title}</h3>
                      {item.isNew && <Badge variant="accent">New</Badge>}
                    </div>
                    <p className="text-sm text-muted leading-relaxed">{item.excerpt}</p>
                  </div>
                  <time className="text-xs text-muted shrink-0">{item.date}</time>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
