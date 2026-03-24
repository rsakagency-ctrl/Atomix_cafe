import { FadeIn } from "./animations/FadeIn";
import { Button } from "./ui/button";

export function About() {
  return (
    <section id="about" className="py-24 bg-card/30 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <FadeIn direction="right">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-2xl blur-xl transform translate-x-4 translate-y-4"></div>
              <img 
                src={`${import.meta.env.BASE_URL}images/about-img.png`} 
                alt="Atomix Cafe Interior" 
                className="relative z-10 w-full h-auto object-cover rounded-2xl border border-white/10 shadow-2xl ring-2 ring-primary/30 ring-offset-4 ring-offset-background"
              />
              {/* Badge overlay */}
              <div className="absolute -bottom-6 -left-6 z-20 bg-background border border-primary/30 p-6 rounded-xl shadow-xl box-glow">
                <p className="text-4xl font-display font-bold text-primary mb-1">#1</p>
                <p className="text-sm text-foreground font-medium uppercase tracking-wider">Rated Rooftop<br/>in Jorhat</p>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.2}>
            <div className="max-w-xl">
              <div className="flex items-center gap-4 mb-4">
                <span className="w-12 h-1 bg-primary rounded-full"></span>
                <span className="w-2 h-1 bg-primary rounded-full"></span>
                <span className="w-1 h-1 bg-primary rounded-full"></span>
              </div>
              <h2 className="font-display text-primary font-medium tracking-widest uppercase mb-4 flex items-center gap-4">
                Our Story
              </h2>
              <h3 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                Elevating Jorhat's <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Dining Experience</span>
              </h3>
              
              <div className="space-y-6 text-muted-foreground text-lg font-light leading-relaxed mb-8">
                <p>
                  Located in the heart of the city at Baruah Chariali, Atomix Cafe was born from a simple vision: to create a space where premium dining meets an unforgettable atmospheric vibe.
                </p>
                <p>
                  As Jorhat's premier rooftop destination, we blend meticulously crafted culinary delights with a luxurious, moody aesthetic. Whether you're here for an artisanal coffee sunset, a romantic dinner under neon glows, or a weekend gathering with friends, Atomix provides the perfect backdrop.
                </p>
              </div>

              <div className="flex items-center gap-6">
                <Button variant="outline" size="lg" onClick={() => window.location.href = "#menu"}>
                  Explore Menu
                </Button>
              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
