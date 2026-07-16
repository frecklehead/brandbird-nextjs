import { Home, Zap, TrendingUp } from "lucide-react";
export const ProcessSection = () => {
  const phases = [{
    phase: "NEST",
    title: "Foundation & Strategy",
    description: "We build the perfect nest for your brand. Deep market research, competitor analysis, and strategic planning.",
    icon: Home,
    color: "bg-card border-border/60",
    step: "01"
  }, {
    phase: "HATCH",
    title: "Creation & Development",
    description: "Your brand begins to take shape. Creative campaigns, content development, and digital presence optimization.",
    icon: Zap,
    color: "bg-primary/5 border-primary/20",
    step: "02"
  }, {
    phase: "FLY",
    title: "Launch & Scale",
    description: "Watch your brand soar. Campaign execution, performance monitoring, and continuous optimization for growth.",
    icon: TrendingUp,
    color: "bg-card border-border/60",
    step: "03"
  }];
  return <section className="bg-gradient-to-b from-muted/10 via-background to-muted/10 relative overflow-hidden py-16 sm:py-20">
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">How Brands Take Flight</h2>
          <div className="w-16 h-0.5 bg-[#FFB800] mx-auto mb-6"></div>
          <p className="text-base text-muted-foreground max-w-xl mx-auto">Our proven 3-phase approach to brand elevation, innovative tech and marketing</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
          {phases.map((phase, index) => {
          const IconComponent = phase.icon;
          return <div key={index} className={`${phase.color} border rounded-2xl p-5 sm:p-8 transition-colors duration-300 relative z-10`}>
                <div className="text-center">
                  {/* Icon */}
                  <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-4 sm:mb-5 bg-muted/40 rounded-full flex items-center justify-center">
                    <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  </div>
                  
                  <div className="text-base sm:text-lg font-bold text-primary mb-1">{phase.phase}</div>
                  <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2 sm:mb-3">{phase.title}</h3>
                </div>
                
                <p className="text-muted-foreground text-sm text-center leading-relaxed">
                  {phase.description}
                </p>
              </div>;
        })}
        </div>
      </div>
    </section>;
};