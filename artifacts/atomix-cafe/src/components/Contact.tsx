import { FadeIn } from "./animations/FadeIn";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-card/50 relative">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center mb-16">
          <FadeIn>
            <h2 className="font-display text-primary font-medium tracking-widest uppercase mb-4">Visit Us</h2>
            <h3 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Find Your Vibe
            </h3>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-gradient-to-br from-primary/10 to-accent/5 rounded-2xl overflow-hidden shadow-2xl">
          
          {/* Contact Info */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <FadeIn delay={0.2} direction="right">
              <h4 className="font-display text-2xl font-bold text-foreground mb-8">
                We're waiting to host you
              </h4>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-bold text-foreground mb-1">Location</h5>
                    <p className="text-muted-foreground leading-relaxed">
                      4th floor, Baruah Chariali, D M Guest House, <br/>
                      A T Road, Jorhat, Assam 785001
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-bold text-foreground mb-1">Reservations & Info</h5>
                    <a href="tel:+918876360795" className="text-muted-foreground hover:text-primary transition-colors">
                      +91 88763 60795
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-bold text-foreground mb-1">Opening Hours</h5>
                    <p className="text-muted-foreground">
                      Mon - Sun: 11:00 AM - 10:30 PM
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Button 
                  variant="glow" 
                  className="gap-2"
                  onClick={() => window.open('https://maps.app.goo.gl/qAqP1aAEJdW7A7USA', '_blank')}
                >
                  <MapPin className="w-4 h-4" />
                  Get Directions
                </Button>
                <Button 
                  variant="outline" 
                  className="gap-2 border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366]/10 hover:text-[#25D366]"
                  onClick={() => window.open('https://wa.me/918876360795', '_blank')}
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us
                </Button>
              </div>
            </FadeIn>
          </div>

          {/* Map */}
          <div className="h-[400px] lg:h-auto min-h-[400px] relative bg-muted border border-primary/30 rounded-2xl overflow-hidden m-4 lg:m-0 lg:rounded-l-none">
            <iframe 
              src="https://maps.google.com/maps?q=Atomix%20Cafe,%20Baruah%20Chariali,%20Jorhat,%20Assam&t=&z=16&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(80%) contrast(110%)' }} // Dark mode map hack
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Location"
              className="absolute inset-0"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}
