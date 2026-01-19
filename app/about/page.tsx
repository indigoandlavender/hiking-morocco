import Image from "next/image";
import Link from "next/link";
import { Mountain, Heart, Shield, Leaf } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Hiking Morocco—our story, our guides, and our commitment to authentic, responsible mountain adventures.",
};

const guides = [
  {
    name: "Hassan Ait Brahim",
    role: "Lead Mountain Guide",
    bio: "Born in Imlil, Hassan has been guiding in the Atlas Mountains for over 20 years. He's summited Toubkal more than 500 times.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
  },
  {
    name: "Fatima Ouahbi",
    role: "Desert Expedition Leader",
    bio: "A daughter of Saharan nomads, Fatima leads our desert treks with deep knowledge of traditional routes and desert survival.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
  },
  {
    name: "Youssef El Mansouri",
    role: "Rif Mountains Specialist",
    bio: "Raised in the blue city of Chefchaouen, Youssef knows every trail through the Rif's forests and villages.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
  },
];

const values = [
  {
    icon: Heart,
    title: "Authentic Experiences",
    description:
      "We believe the best adventures happen when you connect with local culture, stay in village homes, and walk paths that locals walk.",
  },
  {
    icon: Shield,
    title: "Safety First",
    description:
      "All our guides are certified, carry first aid equipment, and are trained in mountain rescue. Your wellbeing is our priority.",
  },
  {
    icon: Leaf,
    title: "Responsible Travel",
    description:
      "We practice leave-no-trace principles, support local communities directly, and minimize our environmental footprint.",
  },
  {
    icon: Mountain,
    title: "Local Expertise",
    description:
      "Our guides are from the regions they lead—they don't just know the trails, they know the stories, the people, and the land.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1920"
          alt="Berber guide in Atlas Mountains"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-6">
            <p className="text-xs tracking-[0.3em] uppercase mb-4 opacity-80">
              Our Story
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-4">
              About Hiking Morocco
            </h1>
            <p className="text-lg opacity-90 max-w-xl mx-auto">
              Connecting travelers with Morocco's mountains, deserts, and the
              people who call them home.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-terracotta mb-4">
                Our Beginning
              </p>
              <h2 className="font-serif text-3xl md:text-4xl mb-6">
                Born in the Mountains
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Hiking Morocco began in 2010 with a simple idea: to share the
                  mountains we love with travelers seeking something deeper than
                  a tourist experience.
                </p>
                <p>
                  Our founders—local guides from Atlas villages—had spent years
                  watching large tour groups rush through their homeland without
                  truly seeing it. They dreamed of a different kind of
                  trekking—slower, more personal, rooted in real connection.
                </p>
                <p>
                  Today, we remain small by choice. Every trek is led by guides
                  from the region, every meal is prepared with local
                  ingredients, and every night is spent in family-run gîtes or
                  traditional camps.
                </p>
                <p>
                  We don't just show you Morocco—we invite you into it.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1489493585363-d69421e0edd3?w=800"
                alt="Atlas Mountains landscape"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-sand">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl mb-4">
              What We Believe
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Our approach to trekking is guided by these core principles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border border-border rounded-full bg-background">
                  <value.icon className="w-7 h-7 text-terracotta" />
                </div>
                <h3 className="font-serif text-xl mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guides Section */}
      <section id="guides" className="py-20">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-terracotta mb-4">
              Meet the Team
            </p>
            <h2 className="font-serif text-3xl md:text-4xl mb-4">Our Guides</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Local experts who know these lands intimately—because they're
              home.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {guides.map((guide) => (
              <div key={guide.name} className="text-center">
                <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden">
                  <Image
                    src={guide.image}
                    alt={guide.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="font-serif text-xl mb-1">{guide.name}</h3>
                <p className="text-xs tracking-[0.15em] uppercase text-terracotta mb-3">
                  {guide.role}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {guide.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Section */}
      <section id="safety" className="py-20 bg-[#1a1a1a] text-white">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs tracking-[0.3em] uppercase text-white/40 mb-4">
                Your Safety
              </p>
              <h2 className="font-serif text-3xl md:text-4xl mb-4">
                Trekking Tips & Safety
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-serif text-xl mb-4">Before You Trek</h3>
                <ul className="space-y-3 text-white/70">
                  <li>• Build your fitness with regular cardio and hiking</li>
                  <li>• Acclimatize properly for high-altitude treks</li>
                  <li>• Pack layers—mountain weather changes quickly</li>
                  <li>• Break in your hiking boots beforehand</li>
                  <li>• Bring sun protection (hat, sunscreen, sunglasses)</li>
                </ul>
              </div>
              <div>
                <h3 className="font-serif text-xl mb-4">On the Trail</h3>
                <ul className="space-y-3 text-white/70">
                  <li>• Stay hydrated—drink before you feel thirsty</li>
                  <li>• Follow your guide's instructions at all times</li>
                  <li>• Pace yourself, especially on summit days</li>
                  <li>• Communicate any discomfort immediately</li>
                  <li>• Respect local customs and sacred sites</li>
                </ul>
              </div>
            </div>

            <div className="mt-12 p-8 border border-white/20 text-center">
              <h3 className="font-serif text-xl mb-4">Our Safety Standards</h3>
              <p className="text-white/70 max-w-2xl mx-auto">
                All guides are certified by the Moroccan Ministry of Tourism.
                Every trek carries comprehensive first aid kits, satellite
                communication devices, and emergency evacuation protocols. Your
                safety is never compromised.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6 lg:px-16 text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-4">
            Ready to Explore?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Let us help you plan your perfect Moroccan trekking adventure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/trails"
              className="inline-block bg-foreground text-background px-8 py-4 text-xs tracking-[0.15em] uppercase hover:bg-foreground/90 transition-colors"
            >
              Browse Trails
            </Link>
            <Link
              href="/contact"
              className="inline-block border border-foreground px-8 py-4 text-xs tracking-[0.15em] uppercase hover:bg-muted transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
