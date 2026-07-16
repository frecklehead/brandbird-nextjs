export const AboutSection = () => {
  const stats = [{
    number: "2463+",
    label: "Projects Delivered"
  }, {
    number: "556+",
    label: "Happy Clients"
  }, {
    number: "6+",
    label: "Years Experience (2019-2025)"
  }, {
    number: "5",
    label: "Countries Served"
  }];
  return <section id="about" className="py-16 sm:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-foreground">About Brand<span className="text-primary">Bird</span></h2>
          <div className="w-16 h-0.5 bg-[#FFB800] mx-auto mb-6"></div>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto">
            We help brands soar higher with strategic digital marketing that delivers measurable results.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 mb-12 sm:mb-16">
          {stats.map((stat, index) => <div key={index} className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2">
                {stat.number}
              </div>
              <div className="text-muted-foreground text-sm">{stat.label}</div>
            </div>)}
        </div>

        <div className="grid lg:grid-cols-3 gap-4 sm:gap-8">
          <div className="text-center p-4 sm:p-6">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-primary text-xl sm:text-2xl font-bold">N</span>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3">Nest</h3>
            <p className="text-muted-foreground">Build strong foundations for your brand's digital presence.</p>
          </div>
          
          <div className="text-center p-4 sm:p-6">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-primary text-xl sm:text-2xl font-bold">H</span>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3">Hatch</h3>
            <p className="text-muted-foreground">Develop and execute strategies that generate real growth.</p>
          </div>
          
          <div className="text-center p-4 sm:p-6">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-primary text-xl sm:text-2xl font-bold">F</span>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3">Fly</h3>
            <p className="text-muted-foreground">Watch your business soar to new heights with our expertise.</p>
          </div>
        </div>
      </div>
    </section>;
};