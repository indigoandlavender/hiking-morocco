"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Mountain, Compass, Sun, Users } from "lucide-react";
import { useState } from "react";
import { trails, Trail } from "@/lib/trails";

const testimonials = [
  {
    quote:
      "The Toubkal trek was the highlight of our Morocco trip. Our guide's knowledge of the mountains and Berber culture made every moment meaningful.",
    author: "Sarah M., United Kingdom",
  },
  {
    quote:
      "Sleeping under the stars in the Sahara changed something in me. The silence, the dunes at sunrise—absolutely unforgettable.",
    author: "Thomas K., Germany",
  },
  {
    quote:
      "We wanted an authentic experience away from tourist crowds. The M'Goun traverse delivered beyond our expectations.",
    author: "Marie & Pierre, France",
  },
];

function DifficultyBadge({ difficulty }: { difficulty: Trail["difficulty"] }) {
  const classes = {
    easy: "badge-easy",
    moderate: "badge-moderate",
    challenging: "badge-challenging",
    expert: "badge-expert",
  };

  return (
    <span
      className={`inline-block px-3 py-1 text-[10px] tracking-wider uppercase ${classes[difficulty]}`}
    >
      {difficulty}
    </span>
  );
}

export default function HomePage() {
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const featuredTrails = trails.slice(0, 4);

  const nextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setTestimonialIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1489493585363-d69421e0edd3?w=1920"
          alt="Atlas Mountains Morocco"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-6">
            <p className="text-xs tracking-[0.3em] uppercase mb-6 opacity-80">
              Discover Morocco on Foot
            </p>
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl mb-6 max-w-4xl">
              Where Ancient Trails Meet Timeless Mountains
            </h1>
            <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto mb-10">
              From the snow-capped Atlas to the golden Sahara, explore Morocco's
              most breathtaking hiking and trekking routes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/trails"
                className="inline-block bg-white text-foreground px-8 py-4 text-xs tracking-[0.15em] uppercase hover:bg-white/90 transition-colors"
              >
                Explore Trails
              </Link>
              <Link
                href="/contact"
                className="inline-block border border-white text-white px-8 py-4 text-xs tracking-[0.15em] uppercase hover:bg-white/10 transition-colors"
              >
                Plan Your Trek
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Trails Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
              Featured Routes
            </p>
            <h2 className="font-serif text-4xl md:text-5xl mb-4">
              Morocco's Most Iconic Trails
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Each route offers its own magic—from challenging summit climbs to
              serene desert wanderings. Find the trail that calls to you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredTrails.map((trail) => (
              <Link
                key={trail.slug}
                href={`/trails/${trail.slug}`}
                className="group"
              >
                <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-muted">
                  <Image
                    src={trail.heroImage}
                    alt={trail.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <DifficultyBadge difficulty={trail.difficulty} />
                  </div>
                </div>
                <h3 className="font-serif text-lg mb-1">{trail.title}</h3>
                <p className="text-sm text-muted-foreground mb-2">
                  {trail.subtitle}
                </p>
                <p className="text-xs text-muted-foreground">
                  {trail.duration} · {trail.distance}
                </p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/trails"
              className="text-xs tracking-[0.2em] uppercase border-b border-foreground pb-1 hover:opacity-60 transition-opacity"
            >
              View All Trails
            </Link>
          </div>
        </div>
      </section>

      {/* Why Hike Morocco Section */}
      <section className="py-20 bg-sand">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl mb-4">
              Why Trek in Morocco?
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Morocco offers a hiking experience unlike anywhere else—ancient
              cultures, diverse landscapes, and genuine hospitality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border border-border rounded-full">
                <Mountain className="w-7 h-7 text-terracotta" />
              </div>
              <h3 className="font-serif text-xl mb-3">Diverse Terrain</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                From 4,000m peaks to rolling dunes, cedar forests to palm oases—all
                within a single country.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border border-border rounded-full">
                <Users className="w-7 h-7 text-terracotta" />
              </div>
              <h3 className="font-serif text-xl mb-3">Berber Culture</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Stay in traditional villages, share meals with local families, and
                learn ancient mountain traditions.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border border-border rounded-full">
                <Sun className="w-7 h-7 text-terracotta" />
              </div>
              <h3 className="font-serif text-xl mb-3">Year-Round Hiking</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Every season opens different regions—summer peaks, winter desert,
                spring valleys abloom.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border border-border rounded-full">
                <Compass className="w-7 h-7 text-terracotta" />
              </div>
              <h3 className="font-serif text-xl mb-3">Expert Guides</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Local guides who know every path, speak Berber dialects, and share
                stories passed down generations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6 lg:px-16 max-w-4xl">
          <h2 className="font-serif text-4xl md:text-5xl text-center mb-6">
            Stories from the Trail
          </h2>
          <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto text-center mb-16">
            Hear from hikers who've walked these paths and returned with
            unforgettable memories.
          </p>

          <div className="relative">
            <div className="flex items-center justify-center gap-8">
              <button
                onClick={prevTestimonial}
                className="p-2 border border-border rounded-full hover:bg-muted transition-colors tap-target"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="text-center flex-1 max-w-2xl">
                <blockquote className="text-xl md:text-2xl italic text-muted-foreground leading-relaxed mb-6 font-serif">
                  "{testimonials[testimonialIndex].quote}"
                </blockquote>
                <p className="text-xs tracking-[0.2em] uppercase mt-4">
                  {testimonials[testimonialIndex].author}
                </p>
              </div>

              <button
                onClick={nextTestimonial}
                className="p-2 border border-border rounded-full hover:bg-muted transition-colors tap-target"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Regions Section */}
      <section className="py-20 bg-[#1a1a1a] text-white">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] text-white/40 mb-4">
              EXPLORE BY REGION
            </p>
            <h2 className="font-serif text-3xl md:text-4xl mb-4">
              Four Worlds, One Morocco
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Each region offers a distinct landscape and experience. Choose your
              terrain.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "Atlas Mountains",
                region: "atlas",
                description: "High peaks, Berber villages, alpine meadows",
                image:
                  "https://images.unsplash.com/photo-1489493585363-d69421e0edd3?w=600",
              },
              {
                name: "Sahara Desert",
                region: "sahara",
                description: "Golden dunes, starlit camps, ancient caravans",
                image:
                  "https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=600",
              },
              {
                name: "Rif Mountains",
                region: "rif",
                description: "Lush forests, blue villages, Mediterranean views",
                image:
                  "https://images.unsplash.com/photo-1553244922-c7d3c5cabe10?w=600",
              },
              {
                name: "Anti-Atlas",
                region: "anti-atlas",
                description: "Hidden valleys, oases, dramatic gorges",
                image:
                  "https://images.unsplash.com/photo-1596005554384-d293674c91d7?w=600",
              },
            ].map((region) => (
              <Link
                key={region.region}
                href={`/trails?region=${region.region}`}
                className="group relative aspect-[4/5] overflow-hidden"
              >
                <Image
                  src={region.image}
                  alt={region.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="font-serif text-xl mb-2">{region.name}</h3>
                  <p className="text-white/70 text-sm">{region.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6 lg:px-16 max-w-3xl text-center">
          <h2 className="font-serif text-4xl md:text-5xl mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-10">
            Tell us about your dream trek—whether it's summiting Toubkal, crossing
            the Sahara, or discovering hidden valleys. We'll help you plan an
            unforgettable Moroccan adventure.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-foreground text-background px-10 py-4 text-xs tracking-[0.2em] uppercase hover:bg-foreground/90 transition-colors"
          >
            Plan Your Trek
          </Link>
        </div>
      </section>
    </div>
  );
}
