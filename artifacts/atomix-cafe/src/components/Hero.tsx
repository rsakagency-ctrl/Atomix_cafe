import { motion } from "framer-motion";
import { MapPin, PhoneCall, ChevronDown } from "lucide-react";
import { Button } from "./ui/button";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
          alt="Atomix Cafe Rooftop View"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background"></div>
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center mt-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4 tracking-widest uppercase shadow-[0_0_15px_-3px_rgba(245,158,11,0.4)]">
            Jorhat's Premium Destination
          </span>
        </motion.div>

        <motion.h1 
          className="font-display tracking-tight text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-5 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Experience The Best <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent text-glow">
            Rooftop Vibes
          </span>
        </motion.h1>

        <motion.p 
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Sip, Dine & Unwind Above the City at Atomix Cafe. 
          Your perfect escape for unforgettable evenings, great food, and aesthetic ambiance.
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Button 
            variant="glow" 
            size="lg" 
            className="w-full sm:w-auto gap-2 group"
            onClick={() => window.open('tel:+918876360795')}
          >
            <PhoneCall className="h-5 w-5 group-hover:animate-pulse" />
            Call Now
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="w-full sm:w-auto gap-2 bg-background/20 backdrop-blur-sm"
            onClick={() => window.open('https://maps.app.goo.gl/qAqP1aAEJdW7A7USA', '_blank')}
          >
            <MapPin className="h-5 w-5 text-primary" />
            Get Directions
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <a href="#about" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <ChevronDown className="h-5 w-5" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}
