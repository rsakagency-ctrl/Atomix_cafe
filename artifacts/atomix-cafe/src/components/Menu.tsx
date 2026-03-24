import { useState } from "react";
import { FadeIn } from "./animations/FadeIn";
import { Coffee, Wine, Pizza, CakeSlice, Utensils } from "lucide-react";

type Category = "Coffee" | "Beverages" | "Snacks" | "Main Course" | "Desserts";

const menuData: Record<Category, { name: string; price: number; desc: string }[]> = {
  "Coffee": [
    { name: "Espresso", price: 150, desc: "Rich, full-bodied and intense shot of pure coffee" },
    { name: "Cappuccino", price: 180, desc: "Espresso with steamed milk and deep layer of foam" },
    { name: "Cafe Latte", price: 190, desc: "Espresso balanced with steamed milk and light foam" },
    { name: "Hazelnut Mocha", price: 220, desc: "Espresso, chocolate, hazelnut syrup and steamed milk" },
    { name: "Cold Coffee with Ice Cream", price: 250, desc: "Classic blended cold coffee topped with vanilla scoop" },
  ],
  "Beverages": [
    { name: "Virgin Mojito", price: 180, desc: "Refreshing blend of mint, lime, and sparkling water" },
    { name: "Fresh Lime Soda", price: 150, desc: "Sweet or salted classic refresher" },
    { name: "Peach Iced Tea", price: 190, desc: "House-brewed tea infused with sweet peach" },
    { name: "Atomix Special Mocktail", price: 250, desc: "Our signature vibrant layered mocktail" },
    { name: "Blue Lagoon", price: 200, desc: "Zesty curacao blended with citrus notes" },
  ],
  "Snacks": [
    { name: "Loaded Nachos", price: 220, desc: "Crispy tortilla chips topped with cheese, jalapenos, and salsa" },
    { name: "Crispy Chilli Babycorn", price: 240, desc: "Wok-tossed crunchy babycorn in spicy soy-garlic sauce" },
    { name: "Chicken Tikka", price: 280, desc: "Clay oven roasted marinated chicken chunks" },
    { name: "Cheese Garlic Bread", price: 200, desc: "Toasted baguette slices with garlic butter and melted mozzarella" },
    { name: "Peri Peri Fries", price: 180, desc: "Crispy fries tossed in spicy peri peri seasoning" },
  ],
  "Main Course": [
    { name: "Margherita Pizza", price: 350, desc: "Classic tomato sauce, fresh mozzarella, and basil" },
    { name: "Chicken Pepperoni Pizza", price: 420, desc: "Loaded with premium chicken pepperoni and cheese" },
    { name: "Penne Alfredo", price: 320, desc: "Pasta in rich, creamy garlic-parmesan sauce" },
    { name: "Spaghetti Bolognese", price: 380, desc: "Classic Italian meat sauce with slow-cooked tomatoes" },
    { name: "Grilled Chicken Steak", price: 450, desc: "Served with mashed potatoes, veggies and pepper sauce" },
  ],
  "Desserts": [
    { name: "Sizzling Brownie with Ice Cream", price: 250, desc: "Warm walnut brownie served on a hot skillet with melting chocolate" },
    { name: "Classic Tiramisu", price: 280, desc: "Coffee-soaked ladyfingers layered with mascarpone cream" },
    { name: "New York Cheesecake", price: 300, desc: "Rich and creamy baked cheesecake with berry compote" },
    { name: "Choco Lava Cake", price: 220, desc: "Gooey chocolate center with a light sponge exterior" },
  ]
};

const categoryIcons: Record<Category, React.ReactNode> = {
  "Coffee": <Coffee className="w-5 h-5" />,
  "Beverages": <Wine className="w-5 h-5" />,
  "Snacks": <Pizza className="w-5 h-5" />,
  "Main Course": <Utensils className="w-5 h-5" />,
  "Desserts": <CakeSlice className="w-5 h-5" />,
};

export function Menu() {
  const [activeCategory, setActiveCategory] = useState<Category>("Coffee");

  return (
    <section id="menu" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        
        <div className="text-center mb-16">
          <FadeIn>
            <h2 className="font-display text-primary font-medium tracking-widest uppercase mb-4">Culinary Excellence</h2>
            <h3 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Discover Our Menu
            </h3>
          </FadeIn>
        </div>

        {/* Categories / Tabs */}
        <FadeIn delay={0.2}>
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
            {(Object.keys(menuData) as Category[]).map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category 
                    ? "bg-primary text-primary-foreground shadow-[0_0_15px_-3px_hsl(var(--primary)/0.4)]" 
                    : "bg-card border border-white/5 text-muted-foreground hover:bg-white/5 hover:text-foreground"
                }`}
              >
                {categoryIcons[category]}
                {category}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {menuData[activeCategory].map((item, index) => (
            <FadeIn key={`${activeCategory}-${index}`} delay={index * 0.1}>
              <div className="group relative p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-white/8 hover:border-primary/30 hover:shadow-[0_4px_20px_-5px_rgba(245,158,11,0.25)] transition-all duration-300">
                <div className="flex justify-between items-baseline mb-2">
                  <h4 className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {item.name}
                  </h4>
                  <div className="flex-1 border-b border-dashed border-white/10 mx-4 relative top-[-6px]"></div>
                  <span className="text-xl font-bold text-primary">₹{item.price}</span>
                </div>
                <p className="text-sm text-muted-foreground pr-12">
                  {item.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}
