"use client";

import { useState } from "react";
import Image from "next/image";
import { Mail, MapPin, Send, CheckCircle } from "lucide-react";
import { trails } from "@/lib/trails";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    trail: "",
    travelers: "2",
    dates: "",
    experience: "intermediate",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to an API
    console.log("Form submitted:", formData);
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  if (submitted) {
    return (
      <div className="bg-background min-h-screen flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center bg-green-100 rounded-full">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="font-serif text-3xl mb-4">Thank You!</h1>
          <p className="text-muted-foreground mb-8">
            We've received your inquiry and will be in touch within 24 hours to
            discuss your trekking plans.
          </p>
          <a
            href="/trails"
            className="inline-block bg-foreground text-background px-8 py-4 text-xs tracking-[0.15em] uppercase hover:bg-foreground/90 transition-colors"
          >
            Explore More Trails
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[40vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=1920"
          alt="Morocco landscape"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-6">
            <p className="text-xs tracking-[0.3em] uppercase mb-4 opacity-80">
              Start Your Journey
            </p>
            <h1 className="font-serif text-4xl md:text-5xl mb-4">
              Plan Your Trek
            </h1>
            <p className="text-lg opacity-90 max-w-xl mx-auto">
              Tell us about your dream adventure and we'll help make it happen.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {/* Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-foreground transition-colors"
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-foreground transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                    Trail of Interest
                  </label>
                  <select
                    name="trail"
                    value={formData.trail}
                    onChange={handleChange}
                    className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-foreground transition-colors"
                  >
                    <option value="">Not sure yet / Multiple trails</option>
                    {trails.map((trail) => (
                      <option key={trail.slug} value={trail.slug}>
                        {trail.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                      Number of Travelers
                    </label>
                    <select
                      name="travelers"
                      value={formData.travelers}
                      onChange={handleChange}
                      className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-foreground transition-colors"
                    >
                      <option value="1">1 person</option>
                      <option value="2">2 people</option>
                      <option value="3-4">3-4 people</option>
                      <option value="5-8">5-8 people</option>
                      <option value="9+">9+ people</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                      Preferred Dates
                    </label>
                    <input
                      type="text"
                      name="dates"
                      value={formData.dates}
                      onChange={handleChange}
                      className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-foreground transition-colors"
                      placeholder="e.g., April 2026"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                      Experience Level
                    </label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-foreground transition-colors"
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="experienced">Experienced</option>
                      <option value="expert">Expert</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                    Tell Us About Your Dream Trek
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-background border border-border px-4 py-3 focus:outline-none focus:border-foreground transition-colors resize-none"
                    placeholder="What kind of experience are you looking for? Any specific interests, requirements, or questions?"
                  />
                </div>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 w-full md:w-auto bg-foreground text-background px-10 py-4 text-xs tracking-[0.15em] uppercase hover:bg-foreground/90 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Send Inquiry
                </button>
              </form>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-sand p-8">
                <h3 className="font-serif text-xl mb-6">Get in Touch</h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Mail className="w-5 h-5 text-terracotta mt-0.5" />
                    <div>
                      <p className="text-xs tracking-[0.15em] uppercase text-muted-foreground mb-1">
                        Email
                      </p>
                      <a
                        href="mailto:hello@hikingmorocco.com"
                        className="hover:text-terracotta transition-colors"
                      >
                        hello@hikingmorocco.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-terracotta mt-0.5" />
                    <div>
                      <p className="text-xs tracking-[0.15em] uppercase text-muted-foreground mb-1">
                        Based In
                      </p>
                      <p>Marrakech, Morocco</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-border">
                  <h4 className="font-serif text-lg mb-4">Response Time</h4>
                  <p className="text-muted-foreground text-sm">
                    We typically respond within 24 hours. For urgent inquiries,
                    please mention it in your message.
                  </p>
                </div>

                <div className="mt-8 pt-8 border-t border-border">
                  <h4 className="font-serif text-lg mb-4">Not Sure Where to Start?</h4>
                  <p className="text-muted-foreground text-sm mb-4">
                    That's okay! Just tell us about your interests, fitness
                    level, and available time. We'll suggest trails that match.
                  </p>
                  <a
                    href="/trails"
                    className="text-xs tracking-[0.15em] uppercase border-b border-foreground pb-1 hover:opacity-60 transition-opacity"
                  >
                    Browse All Trails
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-sand">
        <div className="container mx-auto px-6 lg:px-16 max-w-4xl">
          <h2 className="font-serif text-3xl text-center mb-12">
            Common Questions
          </h2>

          <div className="space-y-8">
            {[
              {
                q: "How far in advance should I book?",
                a: "We recommend booking at least 2-4 weeks in advance for most treks. Peak season (spring and fall) can fill up quickly, so earlier booking is advised for those periods.",
              },
              {
                q: "Do you offer private treks?",
                a: "Yes, all our treks are private by default. You'll have your own guide and travel only with your group, never with strangers.",
              },
              {
                q: "What's included in the price?",
                a: "Our treks include experienced local guides, all meals on the trail, accommodation (mountain huts, village gîtes, or camps), permits, and transportation from the meeting point. We'll provide a detailed breakdown with your quote.",
              },
              {
                q: "Can you customize itineraries?",
                a: "Absolutely. Every trek can be adjusted to your pace, interests, and ability level. Want to add extra days? Take a different route? Include cultural experiences? Just let us know.",
              },
            ].map((faq, index) => (
              <div key={index} className="border-b border-border pb-6">
                <h3 className="font-serif text-lg mb-3">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
