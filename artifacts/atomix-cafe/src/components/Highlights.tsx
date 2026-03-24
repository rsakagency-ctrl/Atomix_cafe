import { FadeIn } from "./animations/FadeIn";
import { Sparkles, UtensilsCrossed, MoonStar } from "lucide-react";

export function Highlights() {
  const highlights = [
    {
      icon: <MoonStar className="h-8 w-8 text-primary" />,
      title: "Rooftop Seating",
      description: "Enjoy panoramic views of Jorhat city under the open sky with our premium elevated seating."
    },
    {
      icon: <Sparkles className="h-8 w-8 text-primary" />,
      title: "Ambient Lighting",
      description: "Immerse yourself in our carefully curated neon glows and warm amber aesthetic lighting."
    },
    {
      icon: <UtensilsCrossed className="h-8 w-8 text-primary" />,
      title: "Quality Food",
      description: "From artisanal coffees to gourmet main courses, every dish is crafted to perfection."
    }
  ];

  return (
    <section className="py-20 bg-background relative z-10 -mt-4">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((item, i) => (
            <FadeIn key={i} delay={i * 0.2}>
              <div className="bg-card/50 backdrop-blur-sm border border-white/5 rounded-2xl p-8 hover:-translate-y-2 transition-all duration-300 box-glow-hover group">
                <div className="h-16 w-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3 font-display">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
