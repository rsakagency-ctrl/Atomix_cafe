import { FadeIn } from "./animations/FadeIn";
import { Star, Quote } from "lucide-react";

export function Reviews() {
  const reviews = [
    {
      name: "Rahul Sharma",
      date: "2 weeks ago",
      text: "Absolutely stunning ambience! The rooftop view of Jorhat at night combined with their amber lighting makes it the best spot in town. The Hazelnut Mocha is a must-try.",
      rating: 5
    },
    {
      name: "Priya Das",
      date: "1 month ago",
      text: "Premium aesthetic and great food. We had the Chicken Pepperoni Pizza and it was authentic. Perfect place for a weekend date. The staff is very courteous.",
      rating: 5
    },
    {
      name: "Amit Baruah",
      date: "3 months ago",
      text: "Finally a good luxury cafe in Jorhat! The neon signs and dark interior are extremely photogenic. Their loaded nachos and mocktails are brilliant.",
      rating: 5
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-accent/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <FadeIn>
            <h2 className="font-display text-primary font-medium tracking-widest uppercase mb-4">Testimonials</h2>
            <h3 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              What Our Guests Say
            </h3>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <FadeIn key={i} delay={i * 0.2}>
              <div className="bg-card/40 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full flex flex-col relative group hover:border-primary/30 transition-colors">
                <Quote className="absolute top-6 right-6 text-primary/20 w-12 h-12 rotate-180 group-hover:text-primary/40 transition-colors" />
                
                <div className="flex gap-1 mb-6">
                  {[...Array(review.rating)].map((_, index) => (
                    <Star key={index} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                
                <p className="text-muted-foreground leading-relaxed mb-8 flex-1 italic">
                  "{review.text}"
                </p>
                
                <div>
                  <h4 className="font-bold text-foreground">{review.name}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{review.date}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
