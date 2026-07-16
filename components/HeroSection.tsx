"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function HeroSection() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  const handleTakeFlight = () => {
    router.push('/contact');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 lg:pt-40 bg-transparent">
      {/* Content — no card wrapper, content breathes openly */}
      <div className="relative z-20 max-w-7xl mx-auto px-5 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-left space-y-10">
            <div className="space-y-4">
              <div>
                <span className="inline-block px-4 py-2 bg-red-light text-red font-semibold rounded-full text-xs uppercase tracking-wider">
                  Where brands take flight
                </span>
              </div>

              <h1 className="hero-heading">
                <span className="text-black">Your Brand<br />Deserves </span>
                <span className="text-red">Wings</span>
              </h1>

              <div className="relative inline-block sm:whitespace-nowrap text-2xl sm:text-4xl font-semibold tracking-tight">
                <span className="text-black">Nest.</span>
                <span className="text-red mx-2">Hatch.</span>
                <span className="text-black">Fly.</span>
                <div className="absolute -bottom-2 left-0 w-full h-3 overflow-visible pointer-events-none">
                  <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="w-full h-full">
                    <path
                      d="M1 5 Q 50 10, 99 5"
                      fill="none"
                      stroke="#E53935"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      pathLength="1"
                      className="animate-draw-path"
                      style={{
                        strokeDasharray: '1',
                        strokeDashoffset: '1',
                        animation: 'draw-path 1.5s ease forwards 0.5s'
                      }}
                    />
                  </svg>
                </div>
              </div>
            </div>

            <p className="text-body max-w-lg leading-relaxed">
              From humble beginnings to soaring heights. We help brands spread their wings
              through strategic marketing that transforms potential into powerful presence.
            </p>

            {/* Email Input and CTA */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg">
              <input
                type="text"
                placeholder="Enter your business links"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="flex-1 px-6 h-[52px] bg-white border border-[#E5E5E5] rounded-[14px] text-black text-body placeholder:text-muted focus:outline-none focus:border-red focus:ring-1 focus:ring-red transition-all duration-300"
              />
              <button
                onClick={handleTakeFlight}
                className="btn-primary flex-shrink-0"
              >
                Take Flight
              </button>
            </div>
            
            <div className="pt-2">
              <button
                onClick={() => router.push('/services')}
                className="btn-secondary w-full sm:w-auto"
              >
                View Services
              </button>
            </div>

            {/* Trust Indicators — subtle */}
            <div className="flex flex-wrap items-center gap-6 text-small pt-4">
              <div className="flex items-center gap-1.5">
                <span className="text-red">★</span>
                <span>Trustpilot</span>
                <span className="font-semibold text-black">4.9</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-red font-semibold">G</span>
                <span>Google</span>
                <span className="font-semibold text-black">4.9</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-red">★</span>
                <span>Clutch</span>
                <span className="font-semibold text-black">5.0</span>
              </div>
            </div>
          </div>

          {/* Right side — open for 3D birds */}
          <div className="hidden lg:block" />
        </div>
      </div>
    </section>
  );
}
