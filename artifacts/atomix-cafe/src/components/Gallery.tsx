import { FadeIn } from "./animations/FadeIn";

export function Gallery() {
  const images = [
    {
      src: `${import.meta.env.BASE_URL}images/gallery-1.png`,
      alt: "Latte Art",
      className: "col-span-1 row-span-1 aspect-square"
    },
    {
      src: `${import.meta.env.BASE_URL}images/gallery-4.png`,
      alt: "Rooftop Atmosphere",
      className: "col-span-1 md:col-span-2 row-span-1 aspect-video md:aspect-[21/9]"
    },
    {
      src: `${import.meta.env.BASE_URL}images/gallery-3.png`,
      alt: "Neon Sign",
      className: "col-span-1 row-span-2 aspect-[3/4]"
    },
    {
      src: `${import.meta.env.BASE_URL}images/gallery-2.png`,
      alt: "Gourmet Food",
      className: "col-span-1 md:col-span-2 row-span-1 aspect-video"
    }
  ];

  return (
    <section id="gallery" className="py-24 bg-card/30 relative">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <FadeIn>
            <h2 className="text-primary font-medium tracking-widest uppercase mb-4">Aesthetics</h2>
            <h3 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              The Atomix Vibe
            </h3>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-muted-foreground max-w-md">
              A visual journey through our luxurious spaces, handcrafted drinks, and unforgettable moments captured at the top of Jorhat.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-min">
          {images.map((img, i) => (
            <FadeIn key={i} delay={i * 0.1} className={img.className}>
              <div className="relative w-full h-full rounded-2xl overflow-hidden group">
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-white font-medium tracking-wide">{img.alt}</span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}
