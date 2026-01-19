"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { trails, Trail } from "@/lib/trails";
import { Clock, MapPin, TrendingUp, Filter } from "lucide-react";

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

const regions = [
  { value: "all", label: "All Regions" },
  { value: "atlas", label: "Atlas Mountains" },
  { value: "sahara", label: "Sahara Desert" },
  { value: "rif", label: "Rif Mountains" },
  { value: "anti-atlas", label: "Anti-Atlas" },
];

const difficulties = [
  { value: "all", label: "All Levels" },
  { value: "easy", label: "Easy" },
  { value: "moderate", label: "Moderate" },
  { value: "challenging", label: "Challenging" },
  { value: "expert", label: "Expert" },
];

export default function TrailsPage() {
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const filteredTrails = trails.filter((trail) => {
    const regionMatch =
      selectedRegion === "all" || trail.region === selectedRegion;
    const difficultyMatch =
      selectedDifficulty === "all" || trail.difficulty === selectedDifficulty;
    return regionMatch && difficultyMatch;
  });

  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1493558103817-58b2924bce98?w=1920"
          alt="Morocco Hiking Trails"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-6">
            <p className="text-xs tracking-[0.3em] uppercase mb-4 opacity-80">
              Explore Morocco
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-4">
              Hiking & Trekking Trails
            </h1>
            <p className="text-lg opacity-90 max-w-xl mx-auto">
              From summit climbs to desert crossings, find your perfect Moroccan
              adventure.
            </p>
          </div>
        </div>
      </section>

      {/* Filters & Trails */}
      <section className="py-16">
        <div className="container mx-auto px-6 lg:px-16">
          {/* Filter Toggle (Mobile) */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center gap-2 mb-6 text-sm"
          >
            <Filter className="w-4 h-4" />
            {showFilters ? "Hide Filters" : "Show Filters"}
          </button>

          {/* Filters */}
          <div
            className={`${
              showFilters ? "block" : "hidden"
            } md:flex gap-6 mb-12 pb-8 border-b border-border`}
          >
            <div className="mb-4 md:mb-0">
              <label className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                Region
              </label>
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="bg-background border border-border px-4 py-2.5 text-sm min-w-[180px] focus:outline-none focus:border-foreground"
              >
                {regions.map((region) => (
                  <option key={region.value} value={region.value}>
                    {region.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                Difficulty
              </label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="bg-background border border-border px-4 py-2.5 text-sm min-w-[180px] focus:outline-none focus:border-foreground"
              >
                {difficulties.map((difficulty) => (
                  <option key={difficulty.value} value={difficulty.value}>
                    {difficulty.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <p className="text-sm text-muted-foreground">
                {filteredTrails.length} trail
                {filteredTrails.length !== 1 ? "s" : ""} found
              </p>
            </div>
          </div>

          {/* Trails Grid */}
          {filteredTrails.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTrails.map((trail) => (
                <Link
                  key={trail.slug}
                  href={`/trails/${trail.slug}`}
                  className="group"
                >
                  <article className="bg-card border border-border overflow-hidden hover:border-foreground/30 transition-colors">
                    <div className="relative aspect-[4/3] overflow-hidden">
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
                    <div className="p-6">
                      <p className="text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                        {trail.region.replace("-", " ")}
                      </p>
                      <h2 className="font-serif text-xl mb-2">{trail.title}</h2>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {trail.subtitle}
                      </p>
                      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          {trail.duration}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5" />
                          {trail.distance}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <TrendingUp className="w-3.5 h-3.5" />
                          {trail.elevation}
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground mb-4">
                No trails match your current filters.
              </p>
              <button
                onClick={() => {
                  setSelectedRegion("all");
                  setSelectedDifficulty("all");
                }}
                className="text-xs tracking-[0.15em] uppercase border-b border-foreground pb-1"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-sand">
        <div className="container mx-auto px-6 lg:px-16 text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-4">
            Can't Decide Which Trail?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Tell us about your experience level, available time, and what kind of
            landscape calls to you. We'll help match you with the perfect trek.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-foreground text-background px-8 py-4 text-xs tracking-[0.2em] uppercase hover:bg-foreground/90 transition-colors"
          >
            Get Personalized Recommendations
          </Link>
        </div>
      </section>
    </div>
  );
}
