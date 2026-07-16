"use client";

import { useRouter } from "next/navigation";

export const ServicesSection = () => {
  const navigate = useRouter();

  const services = [
    {
      title: "Website Development",
      description: "Modern, responsive websites that convert visitors into customers.",
      features: ["Responsive Design", "SEO Optimized", "Fast Loading"],
      slug: "website-development",
      price: "Starting from Rs.15,000"
    },
    {
      title: "Digital Marketing",
      description: "Strategic campaigns that amplify your brand's reach and impact.",
      features: ["Social Media", "PPC Advertising", "Content Strategy"],
      slug: "digital-marketing",
      price: "Starting from Rs.20,000"
    },
    {
      title: "SEO Optimization",
      description: "Boost your search rankings and drive organic traffic growth.",
      features: ["Keyword Research", "Technical SEO", "Link Building"],
      slug: "seo-optimization",
      price: "Starting from Rs.40,000"
    },
    {
      title: "Business Consultation",
      description: "Data-driven strategies to scale your business effectively.",
      features: ["Analytics Setup", "Conversion Optimization", "Growth Hacking"],
      slug: "business-consultation",
      price: "Starting from Rs.2,500 per session"
    },
    {
      title: "Meta Ads",
      description: "Virtual masterclass for business owners to master Meta advertising.",
      features: ["Live Virtual Training", "Business Owner Focused", "Hands-on Learning"],
      slug: "meta-ads",
      price: "Rs.1,999"
    },
    {
      title: "Podcast/Shoot Studio",
      description: "Professional in-house studio for your podcast and video production needs.",
      features: ["Professional Setup", "In-house Studio", "Expert Team"],
      slug: "studio-booking",
      price: "Rs.2,500/hour"
    }
  ];

  const handleServiceClick = (slug: string) => {
    navigate.push(`/services/${slug}`);
  };

  const handleBookNow = () => {
    navigate.push('/consultation');
  };

  return (
    <section id="services" className="bg-muted/10 py-16 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">Our Services</h2>
          <div className="w-16 h-0.5 bg-[#FFB800] mx-auto mb-6"></div>
          <p className="text-base text-muted-foreground max-w-xl mx-auto">
            Comprehensive digital solutions to elevate your brand.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              onClick={handleBookNow}
              className="bg-card border border-border/60 rounded-2xl p-4 sm:p-6 hover:border-primary/40 transition-colors duration-300 group cursor-pointer"
            >
              <div className="mb-3 sm:mb-4">
                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2 sm:mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-3 sm:mb-4 text-sm sm:text-base">
                  {service.description}
                </p>
                {service.price && (
                  <div className="text-base sm:text-lg font-bold text-primary mb-2 sm:mb-3">
                    {service.price}
                  </div>
                )}
              </div>
              
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="text-sm text-muted-foreground flex items-center">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2 flex-shrink-0"></span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-3 sm:mt-4 text-primary text-sm font-medium transition-colors">
                Learn more →
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
