import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { trails, getTrailBySlug, Trail } from "@/lib/trails";
import {
  Clock,
  MapPin,
  TrendingUp,
  Calendar,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return trails.map((trail) => ({
    slug: trail.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const trail = getTrailBySlug(slug);

  if (!trail) {
    return {
      title: "Trail Not Found",
    };
  }

  return {
    title: trail.title,
    description: trail.description,
    openGraph: {
      title: `${trail.title} | Hiking Morocco`,
      description: trail.subtitle,
      images: [trail.heroImage],
    },
  };
}

function DifficultyBadge({ difficulty }: { difficulty: Trail["difficulty"] }) {
  const classes = {
    easy: "badge-easy",
    moderate: "badge-moderate",
    challenging: "badge-challenging",
    expert: "badge-expert",
  };

  return (
    <span
      className={`inline-block px-4 py-1.5 text-xs tracking-wider uppercase ${classes[difficulty]}`}
    >
      {difficulty}
    </span>
  );
}

export default async function TrailDetailPage({ params }: Props) {
  const { slug } = await params;
  const trail = getTrailBySlug(slug);

  if (!trail) {
    notFound();
  }

  const relatedTrails = trails
    .filter((t) => t.region === trail.region && t.slug !== trail.slug)
    .slice(0, 2);

  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] overflow-hidden">
        <Image
          src={trail.heroImage}
          alt={trail.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/20" />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
          <div className="container mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <Link
                href="/trails"
                className="text-white/70 text-xs tracking-[0.15em] uppercase hover:text-white transition-colors"
              >
                Trails
              </Link>
              <ChevronRight className="w-3 h-3 text-white/50" />
              <span className="text-white/70 text-xs tracking-[0.15em] uppercase">
                {trail.region.replace("-", " ")}
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-4">
              {trail.title}
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mb-6">
              {trail.subtitle}
            </p>
            <DifficultyBadge difficulty={trail.difficulty} />
          </div>
        </div>
      </section>

      {/* Trail Info Bar */}
      <section className="bg-sand py-6 border-b border-border">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-sm">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-terracotta" />
              <span className="text-muted-foreground">Duration:</span>
              <span className="font-medium">{trail.duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-terracotta" />
              <span className="text-muted-foreground">Distance:</span>
              <span className="font-medium">{trail.distance}</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-terracotta" />
              <span className="text-muted-foreground">Elevation:</span>
              <span className="font-medium">{trail.elevation}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-terracotta" />
              <span className="text-muted-foreground">Best Season:</span>
              <span className="font-medium">{trail.bestSeason}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Description */}
              <div className="mb-12">
                <h2 className="font-serif text-2xl mb-6">About This Trek</h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {trail.description}
                </p>
              </div>

              {/* Highlights */}
              <div className="mb-12">
                <h2 className="font-serif text-2xl mb-6">Trail Highlights</h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {trail.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-terracotta flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Itinerary */}
              <div>
                <h2 className="font-serif text-2xl mb-6">Sample Itinerary</h2>
                <div className="space-y-6">
                  {trail.itinerary.map((day) => (
                    <div
                      key={day.day}
                      className="border-l-2 border-terracotta pl-6 pb-6"
                    >
                      <p className="text-xs tracking-[0.15em] uppercase text-terracotta mb-2">
                        Day {day.day}
                      </p>
                      <h3 className="font-serif text-lg mb-2">{day.title}</h3>
                      <p className="text-muted-foreground">{day.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Booking Card */}
              <div className="bg-card border border-border p-8 sticky top-24">
                <h3 className="font-serif text-xl mb-4">Plan This Trek</h3>
                <p className="text-muted-foreground text-sm mb-6">
                  Every trek is customized to your group. Tell us your dates,
                  experience level, and any special requests.
                </p>
                <Link
                  href={`/contact?trail=${trail.slug}`}
                  className="block text-center bg-foreground text-background px-6 py-4 text-xs tracking-[0.15em] uppercase hover:bg-foreground/90 transition-colors mb-4"
                >
                  Request This Trek
                </Link>
                <Link
                  href="/contact"
                  className="block text-center border border-foreground px-6 py-4 text-xs tracking-[0.15em] uppercase hover:bg-muted transition-colors"
                >
                  Ask a Question
                </Link>

                <div className="mt-8 pt-8 border-t border-border">
                  <h4 className="text-xs tracking-[0.15em] uppercase text-muted-foreground mb-4">
                    What's Included
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Experienced local guide</li>
                    <li>• All transportation</li>
                    <li>• Accommodation (gîtes/camps)</li>
                    <li>• All meals on trek</li>
                    <li>• Permits and fees</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Trails */}
      {relatedTrails.length > 0 && (
        <section className="py-16 bg-sand">
          <div className="container mx-auto px-6 lg:px-16">
            <h2 className="font-serif text-3xl text-center mb-12">
              More in {trail.region.replace("-", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {relatedTrails.map((relatedTrail) => (
                <Link
                  key={relatedTrail.slug}
                  href={`/trails/${relatedTrail.slug}`}
                  className="group"
                >
                  <article className="bg-card border border-border overflow-hidden hover:border-foreground/30 transition-colors">
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image
                        src={relatedTrail.heroImage}
                        alt={relatedTrail.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-serif text-lg mb-2">
                        {relatedTrail.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {relatedTrail.duration} · {relatedTrail.difficulty}
                      </p>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
