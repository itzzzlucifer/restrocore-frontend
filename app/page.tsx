"use client";

import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  ChefHat,
  CheckCircle,
  Languages,
  Menu,
  Receipt,
  Table,
  Warehouse,
  X,
} from "lucide-react";
import type { NextPage } from "next";
import Image from "next/image";


// In Next.js App Router, Head is replaced by the Metadata API.
// You would typically export this from the page.tsx file.
// For this single-file component, we'll assume this metadata is handled by Next.js.
/*
export const metadata: Metadata = {
  title: "Restro Core - Nepal's #1 Restaurant Management System",
  description: "Restro Core: The all-in-one POS, billing, inventory, and KOT management system designed for Nepali restaurants. Simplify operations and boost your profits.",
};
*/

// Helper component for Feature Cards
const FeatureCard = ({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) => (
  <div className="bg-slate-800 p-6 rounded-lg shadow-lg hover:shadow-cyan-500/10 transition-shadow duration-300 flex flex-col items-start">
    <div className="bg-slate-700 p-3 rounded-full mb-4">{icon}</div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-slate-400 text-left">{description}</p>
  </div>
);

// Helper component for Pricing Tiers
const PricingCard = ({
  plan,
  price,
  description,
  features,
  popular = false,
}: {
  plan: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
}) => (
  <div
    className={`border rounded-xl p-8 flex flex-col ${
      popular ? "border-cyan-400 bg-slate-800" : "border-slate-700"
    }`}
  >
    {popular && (
      <div className="text-center mb-6">
        <span className="bg-cyan-500 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase">
          Most Popular
        </span>
      </div>
    )}
    <h3 className="text-2xl font-bold text-white text-center">{plan}</h3>
    <p className="text-center text-slate-400 mt-2">{description}</p>
    <div className="mt-6 text-center">
      <span className="text-5xl font-extrabold text-white">{price}</span>
      <span className="text-slate-400">/ महिना</span>
    </div>
    <ul className="mt-8 space-y-4">
      {features.map((feature, index) => (
        <li key={index} className="flex items-center">
          <CheckCircle className="h-5 w-5 text-cyan-400 mr-3" />
          <span className="text-slate-300">{feature}</span>
        </li>
      ))}
    </ul>
    <button
      className={`w-full mt-auto pt-4 ${
        popular
          ? "bg-cyan-500 hover:bg-cyan-600 text-white"
          : "bg-slate-700 hover:bg-slate-600 text-white"
      } font-bold py-3 px-6 rounded-lg transition-colors duration-300`}
    >
      Choose Plan
    </button>
  </div>
);

// Helper component for Testimonials
const TestimonialCard = ({
  quote,
  name,
  title,
}: {
  quote: string;
  name: string;
  title: string;
}) => (
  <div className="bg-slate-800 p-8 rounded-xl shadow-lg">
    <p className="text-slate-300 italic">&quot;{quote}&quot;</p>
    <div className="mt-4 flex items-center">
      {/* Placeholder for an image */}
      <div className="w-12 h-12 bg-slate-700 rounded-full mr-4"></div>
      <div>
        <p className="font-bold text-white">{name}</p>
        <p className="text-sm text-cyan-400">{title}</p>
      </div>
    </div>
  </div>
);

const HomePage: NextPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-slate-900 text-white font-sans">
        {/* Header */}
        <header className="sticky top-0 bg-slate-900/80 backdrop-blur-lg z-50 border-b border-slate-800">
          <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
            <div className="text-2xl font-bold text-white">
              <span className="text-cyan-400">Restro</span> Core
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#features"
                className="text-slate-300 hover:text-cyan-400 transition-colors"
              >
                Features
              </a>
              <a
                href="#pricing"
                className="text-slate-300 hover:text-cyan-400 transition-colors"
              >
                Pricing
              </a>
              <a
                href="#testimonials"
                className="text-slate-300 hover:text-cyan-400 transition-colors"
              >
                Testimonials
              </a>
              <a
                href="#contact"
                className="text-slate-300 hover:text-cyan-400 transition-colors"
              >
                Contact
              </a>
            </div>
            <button className="hidden md:block bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300">
              Book a Free Demo
            </button>
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </nav>
          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-slate-900">
              <div className="container mx-auto px-6 py-4 flex flex-col space-y-4">
                <a
                  href="#features"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  Features
                </a>
                <a
                  href="#pricing"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  Pricing
                </a>
                <a
                  href="#testimonials"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  Testimonials
                </a>
                <a
                  href="#contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-slate-300 hover:text-cyan-400 transition-colors"
                >
                  Contact
                </a>
                <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300">
                  Book a Free Demo
                </button>
              </div>
            </div>
          )}
        </header>

        <main>
          {/* Hero Section */}
          <section className="py-20 md:py-32 text-center">
            <div className="container mx-auto px-6">
              <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
                आफ्नो रेस्टुरेन्टलाई{" "}
                <span className="text-cyan-400">आधुनिक</span> बनाउनुहोस्
              </h1>
              <p className="mt-6 text-lg md:text-xl text-slate-300 max-w-3xl mx-auto">
                Restro Core is the all-in-one management system built for Nepali
                restaurants. From fast billing and KOT to smart inventory, we
                help you run your business smoothly.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
                <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-8 rounded-lg text-lg transition-transform duration-300 hover:scale-105 w-full sm:w-auto">
                  Request a Free Demo
                </button>
                <button className="bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold py-3 px-8 rounded-lg text-lg transition-colors w-full sm:w-auto flex items-center justify-center gap-2">
                  Explore Features <ArrowRight size={20} />
                </button>
              </div>
              <div className="mt-16 mx-auto max-w-5xl">
                {/* Placeholder for a dashboard image */}
                <div className="bg-slate-800 rounded-xl shadow-2xl p-4 border border-slate-700">
                  <div className="aspect-video bg-slate-700 rounded-lg flex items-center justify-center">
                    <Image
                      src="/dashboard2.png"
                      alt="Dashboard Preview"
                      width={800}
                      height={450}
                      className="rounded-lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Trusted By Section */}
          <section className="py-12 bg-slate-900">
            <div className="container mx-auto px-6 text-center">
              <h3 className="text-sm font-bold uppercase text-slate-500 tracking-widest">
                Trusted by leading restaurants in Nepal
              </h3>
              <div className="mt-8 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 items-center">
                {/* Replace with actual logos */}
                <p className="text-xl font-semibold text-slate-400">
                  The Workshop Eatery
                </p>
                <p className="text-xl font-semibold text-slate-400">
                  Himalayan Java
                </p>
                <p className="text-xl font-semibold text-slate-400">Moksh</p>
                <p className="text-xl font-semibold text-slate-400">Trisara</p>
                <p className="text-xl font-semibold text-slate-400 hidden lg:block">
                  The Village Cafe
                </p>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section id="features" className="py-20 bg-slate-950">
            <div className="container mx-auto px-6">
              <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                  Everything You Need, All in One Place
                </h2>
                <p className="mt-4 text-slate-400">
                  Stop juggling multiple apps. Restro Core simplifies your daily
                  operations so you can focus on what truly matters: your food
                  and your customers.
                </p>
              </div>
              <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-center">
                <FeatureCard
                  icon={<Receipt className="h-8 w-8 text-cyan-400" />}
                  title="Quick & Easy Billing (POS)"
                  description="Generate bills in seconds. Handle discounts, service charges, and Nepal's VAT system effortlessly. Works on any device."
                />
                <FeatureCard
                  icon={<ChefHat className="h-8 w-8 text-cyan-400" />}
                  title="Digital KOT System"
                  description="Send orders directly from the table to the kitchen display. No more lost paper tickets, fewer errors, and faster service."
                />
                <FeatureCard
                  icon={<Warehouse className="h-8 w-8 text-cyan-400" />}
                  title="Smart Inventory Management"
                  description="Track your stock from momo wrappers to masala packets. Get low-stock alerts and reduce wastage to control your costs."
                />
                <FeatureCard
                  icon={<Table className="h-8 w-8 text-cyan-400" />}
                  title="Table Management"
                  description="Get a bird's-eye view of your restaurant floor. Manage table status, reservations, and optimize seating for maximum turnover."
                />
                <FeatureCard
                  icon={<BarChart3 className="h-8 w-8 text-cyan-400" />}
                  title="Powerful Reporting"
                  description="Understand your business like never before. Track daily sales, popular items, and peak hours to make data-driven decisions."
                />
                <FeatureCard
                  icon={<Languages className="h-8 w-8 text-cyan-400" />}
                  title="Built for Nepal"
                  description="Nepali calendar integration, Devanagari script support, and compliance with local tax regulations. We speak your language."
                />
              </div>
            </div>
          </section>

          {/* Testimonials Section */}
          <section id="testimonials" className="py-20">
            <div className="container mx-auto px-6">
              <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                  Don&apos;t Just Take Our Word For It
                </h2>
                <p className="mt-4 text-slate-400">
                  See how restaurant owners across Nepal have transformed their
                  business with Restro Core.
                </p>
              </div>
              <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
                <TestimonialCard
                  quote="Restro Core has been a game-changer for us. Billing is twice as fast, and the digital KOT has completely eliminated kitchen errors. Our staff and customers are both happier."
                  name="Ram Shrestha"
                  title="Owner, Kathmandu Eatery"
                />
                <TestimonialCard
                  quote="The inventory management is fantastic. I can finally track my costs accurately and know exactly when to reorder supplies. It has saved me thousands of rupees in wastage."
                  name="Sita Gurung"
                  title="Manager, Pokhara Lakeside Cafe"
                />
              </div>
            </div>
          </section>

          {/* Pricing Section */}
          <section id="pricing" className="py-20 bg-slate-950">
            <div className="container mx-auto px-6">
              <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                  Simple, Transparent Pricing
                </h2>
                <p className="mt-4 text-slate-400">
                  Choose a plan that fits your restaurant&apos;s size and needs. No
                  hidden fees. No long-term contracts.
                </p>
              </div>
              <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                <PricingCard
                  plan="Starter"
                  price="रू २,४९९"
                  description="Perfect for small cafes and takeaways."
                  features={[
                    "POS & Billing",
                    "Digital KOT",
                    "Up to 5 Tables",
                    "Basic Sales Reports",
                    "Email Support",
                  ]}
                />
                <PricingCard
                  plan="Professional"
                  price="रू ४,९९९"
                  description="For growing restaurants that need more power."
                  features={[
                    "Everything in Starter",
                    "Inventory Management",
                    "Table Management",
                    "Advanced Analytics",
                    "Priority Phone Support",
                  ]}
                  popular={true}
                />
                <PricingCard
                  plan="Enterprise"
                  price="Custom"
                  description="Tailored solutions for large chains and franchises."
                  features={[
                    "Everything in Professional",
                    "Multi-location Management",
                    "Custom Integrations",
                    "Dedicated Account Manager",
                    "Staff Training",
                  ]}
                />
              </div>
            </div>
          </section>

          {/* Final CTA Section */}
          <section id="contact" className="py-20 text-center">
            <div className="container mx-auto px-6">
              <h2 className="text-4xl md:text-5xl font-extrabold text-white">
                Ready to Boost Your Restaurant&apos;s Efficiency?
              </h2>
              <p className="mt-6 text-lg md:text-xl text-slate-300 max-w-3xl mx-auto">
                Join dozens of successful restaurants in Nepal who trust Restro
                Core. Our team is ready to show you how it works, with no
                commitment required.
              </p>
              <div className="mt-10">
                <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-4 px-10 rounded-lg text-xl transition-transform duration-300 hover:scale-105">
                  Get Your Free Demo Today
                </button>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-slate-950 border-t border-slate-800">
          <div className="container mx-auto px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="md:col-span-1">
                <h3 className="text-xl font-bold">
                  <span className="text-cyan-400">Restro</span> Core
                </h3>
                <p className="mt-2 text-slate-400 text-sm">
                  The modern operating system for Nepal&apos;s restaurants.
                </p>
                <div className="mt-4 flex space-x-4">{/* Social links */}</div>
              </div>
              <div>
                <h4 className="font-semibold text-white">Product</h4>
                <ul className="mt-4 space-y-2">
                  <li>
                    <a
                      href="#features"
                      className="text-slate-400 hover:text-cyan-400"
                    >
                      Features
                    </a>
                  </li>
                  <li>
                    <a
                      href="#pricing"
                      className="text-slate-400 hover:text-cyan-400"
                    >
                      Pricing
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-slate-400 hover:text-cyan-400">
                      Request Demo
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-white">Company</h4>
                <ul className="mt-4 space-y-2">
                  <li>
                    <a href="#" className="text-slate-400 hover:text-cyan-400">
                      About Us
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-slate-400 hover:text-cyan-400">
                      Contact
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-slate-400 hover:text-cyan-400">
                      Careers
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-white">Contact Us</h4>
                <ul className="mt-4 space-y-2 text-slate-400">
                  <li>Naxal, Kathmandu</li>
                  <li>+977-9861927475</li>
                  <li>prajwol.sapkota.360@gmail.com</li>
                </ul>
              </div>
            </div>
            <div className="mt-12 border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
              <p>
                &copy; {new Date().getFullYear()} Restro Core. All rights
                reserved. Made with ❤️ in Nepal.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default HomePage;
