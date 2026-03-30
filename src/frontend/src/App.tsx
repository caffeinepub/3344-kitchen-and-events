import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Award,
  Building2,
  Calendar,
  ChevronDown,
  Clock,
  Facebook,
  Heart,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
  TreePine,
  Users,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

// ─── Scroll-reveal hook ───────────────────────────────────────────────
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

function RevealSection({
  children,
  className = "",
  delay = 0,
}: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, visible } = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Events", href: "#events" },
  { label: "Contact", href: "#contact" },
];

const VEG_ITEMS = [
  {
    name: "Paneer Tikka",
    desc: "Grilled cottage cheese with bell peppers, mint chutney & house spices",
    img: "/assets/generated/dish-paneer-tikka.dim_600x400.jpg",
    popular: true,
  },
  {
    name: "Dal Makhani",
    desc: "Slow-cooked black lentils in rich butter & cream sauce, overnight simmered",
    popular: true,
  },
  {
    name: "Veg Dum Biryani",
    desc: "Fragrant basmati layered with seasonal vegetables & saffron",
  },
  {
    name: "Palak Paneer",
    desc: "Creamy spinach gravy with soft cottage cheese cubes",
  },
  {
    name: "Mushroom Ghee Roast",
    desc: "Chettinad-style spiced mushrooms tossed in clarified butter",
  },
  {
    name: "Mixed Veg Handi",
    desc: "Slow-cooked medley of garden vegetables in a traditional clay pot",
  },
];

const NON_VEG_ITEMS = [
  {
    name: "Chicken Biryani",
    desc: "Aromatic dum-cooked biryani with tender chicken, saffron & caramelised onions",
    img: "/assets/generated/dish-biryani.dim_600x400.jpg",
    popular: true,
  },
  {
    name: "Butter Chicken",
    desc: "Silky tomato-cream sauce with charcoal-grilled chicken pieces",
    popular: true,
  },
  {
    name: "Chicken Chettinad",
    desc: "Bold Chettinad masala with tender chicken, kalpasi & marathi mokku",
  },
  {
    name: "Mutton Rogan Josh",
    desc: "Kashmiri slow-braised lamb with whole spices & saffron",
  },
  {
    name: "Chicken 65",
    desc: "Spicy deep-fried chicken with curry leaves & green chillies",
  },
  {
    name: "Keema Paratha",
    desc: "Flaky whole-wheat flatbread stuffed with spiced minced lamb",
  },
];

const SEAFOOD_ITEMS = [
  {
    name: "Butter Garlic Prawns",
    desc: "Tiger prawns sautéed in fragrant garlic butter with herbs & citrus",
    img: "/assets/generated/dish-prawns.dim_600x400.jpg",
    popular: true,
  },
  {
    name: "Fish Tikka",
    desc: "Marinated fish fillet grilled in a tandoor, served with pickled onions",
  },
  {
    name: "Prawn Masala",
    desc: "Coastal Karnataka prawn curry with coconut milk & raw mango",
  },
  {
    name: "Crab Sukka",
    desc: "Mangalorean dry crab preparation with freshly ground coconut masala",
  },
];

const DESSERTS = [
  {
    name: "Dessert Platter",
    desc: "Chef's selection: gulab jamun, kulfi, rasgulla & chocolate lava cake",
    img: "/assets/generated/dish-desserts.dim_600x400.jpg",
    popular: true,
  },
  {
    name: "Mango Kulfi",
    desc: "Traditional hand-churned ice cream with Alphonso mango pulp",
  },
  {
    name: "Gulab Jamun",
    desc: "Soft milk dumplings in rose-cardamom sugar syrup, served warm",
  },
  {
    name: "Phirni",
    desc: "Chilled ground rice pudding with pistachios & saffron",
  },
];

const BEVERAGES = [
  {
    name: "Masala Chai",
    desc: "Traditional spiced tea brewed with ginger, cardamom & cinnamon",
  },
  {
    name: "Fresh Lime Soda",
    desc: "Freshly squeezed lime with sparkling water, available sweet or salted",
  },
  {
    name: "Mango Lassi",
    desc: "Thick yoghurt blended with ripe Alphonso mangoes & rose water",
  },
  {
    name: "Tender Coconut Water",
    desc: "Fresh coconut water served chilled, straight from the shell",
  },
  {
    name: "Cold Coffee",
    desc: "House-blend cold brew with milk, served over ice",
  },
  {
    name: "Mocktail of the Day",
    desc: "Seasonal fruit mocktail crafted by our bartender",
  },
];

const REVIEWS = [
  {
    name: "Priya R.",
    rating: 5,
    text: "The outdoor seating near the hills is absolutely magical at sunset. Paneer Tikka was the best I've had in Karnataka. Will definitely come back!",
    date: "March 2026",
  },
  {
    name: "Rahul M.",
    rating: 5,
    text: "Hosted my parents' anniversary here. The private dining room was beautifully set up, staff was attentive, and the biryani was out of this world.",
    date: "February 2026",
  },
  {
    name: "Sneha K.",
    rating: 4,
    text: "All-you-can-eat on weekends is fantastic value. Great ambiance, love the view of Nandi Hills. Butter Garlic Prawns are a must!",
    date: "January 2026",
  },
];

const GALLERY_IMAGES = [
  {
    src: "/assets/generated/hero-outdoor.dim_1200x700.jpg",
    alt: "Outdoor dining area",
    aspect: "tall",
  },
  {
    src: "/assets/generated/dish-paneer-tikka.dim_600x400.jpg",
    alt: "Paneer Tikka",
  },
  {
    src: "/assets/generated/dish-biryani.dim_600x400.jpg",
    alt: "Chicken Biryani",
  },
  {
    src: "/assets/generated/private-dining.dim_800x500.jpg",
    alt: "Private dining room",
    aspect: "wide",
  },
  {
    src: "/assets/generated/dish-prawns.dim_600x400.jpg",
    alt: "Butter Garlic Prawns",
  },
  {
    src: "/assets/generated/nandi-hills.dim_1200x600.jpg",
    alt: "Nandi Hills view",
    aspect: "wide",
  },
  {
    src: "/assets/generated/dish-desserts.dim_600x400.jpg",
    alt: "Dessert platter",
  },
];

// ─── Components ───────────────────────────────────────────────────────
function StarRating({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <span className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={
            i <= rating
              ? "fill-restaurant-gold text-restaurant-gold"
              : "text-muted-foreground"
          }
        />
      ))}
    </span>
  );
}

type MenuItemType = {
  name: string;
  desc: string;
  img?: string;
  popular?: boolean;
};

function MenuItem({ item }: { item: MenuItemType }) {
  return (
    <div className="bg-card rounded-2xl overflow-hidden shadow-warm border border-border flex flex-col transition-transform duration-300 hover:-translate-y-1 hover:shadow-warm-lg">
      {item.img && (
        <div className="relative h-44 overflow-hidden">
          <img
            src={item.img}
            alt={item.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {item.popular && (
            <div className="absolute top-3 left-3">
              <Badge className="bg-restaurant-gold text-restaurant-espresso font-semibold text-xs">
                <Sparkles size={10} className="mr-1" />
                Popular
              </Badge>
            </div>
          )}
        </div>
      )}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <h4 className="font-heading font-semibold text-base text-foreground">
            {item.name}
          </h4>
          {item.popular && !item.img && (
            <Badge
              variant="outline"
              className="border-restaurant-gold text-restaurant-gold text-xs shrink-0"
            >
              <Sparkles size={10} className="mr-1" />
              Popular
            </Badge>
          )}
        </div>
        <p className="text-muted-foreground text-sm mt-1 flex-1">{item.desc}</p>
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────
export default function App() {
  const { actor } = useActor();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    guests: "2",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleReservation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    try {
      await actor!.submitReservation(
        formData.name,
        formData.phone,
        formData.date,
        BigInt(Number(formData.guests) || 2),
        formData.message || null,
      );
      toast.success("Table reserved! We'll confirm your booking shortly.");
      setFormData({ name: "", phone: "", date: "", guests: "2", message: "" });
    } catch {
      toast.error(
        "Something went wrong. Please try again or call us directly.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background font-body">
      <Toaster />

      {/* ─── Navbar ─────────────────────────────────────────────── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-card/95 backdrop-blur-md shadow-warm border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-restaurant-gold flex items-center justify-center">
              <UtensilsCrossed size={16} className="text-restaurant-espresso" />
            </div>
            <span className="font-heading font-bold text-lg text-foreground">
              3344 Kitchen <span className="text-restaurant-gold">&</span>{" "}
              Events
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                data-ocid={`nav.${l.label.toLowerCase()}.link`}
                className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-restaurant-gold transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href="#contact" className="hidden md:flex">
              <Button
                data-ocid="nav.book_table.primary_button"
                className="bg-restaurant-gold text-restaurant-espresso hover:bg-restaurant-gold-light font-semibold"
              >
                Book a Table
              </Button>
            </a>
            <button
              type="button"
              className="md:hidden p-2 rounded-lg text-foreground"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="md:hidden bg-card border-b border-border px-4 pb-4"
            >
              {NAV_LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  data-ocid={`mobile_nav.${l.label.toLowerCase()}.link`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2.5 text-sm font-medium text-foreground/80 hover:text-restaurant-gold border-b border-border last:border-0"
                >
                  {l.label}
                </a>
              ))}
              <Button
                data-ocid="mobile_nav.book_table.primary_button"
                className="w-full bg-restaurant-gold text-restaurant-espresso font-semibold mt-3"
                onClick={() => {
                  setMobileMenuOpen(false);
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Book a Table
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* ─── Hero ───────────────────────────────────────────────── */}
        <section
          id="home"
          className="min-h-screen bg-gradient-to-br from-background via-restaurant-sand/60 to-background flex items-center pt-16"
        >
          <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <Badge className="mb-4 bg-restaurant-blush/60 text-restaurant-espresso border-restaurant-blush font-medium">
                  <MapPin size={12} className="mr-1" /> Near Nandi Hills,
                  Karnataka
                </Badge>
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
                  Experience Dining
                  <span className="block text-restaurant-gold italic">
                    Like Never Before
                  </span>
                </h1>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  Set amidst the serene beauty of Nandi Hills, 3344 Kitchen &
                  Events offers an unforgettable blend of authentic flavours,
                  warm hospitality, and breathtaking open-air ambiance. Open
                  till 11:30 PM.
                </p>
                <div className="flex flex-wrap gap-3 mb-8">
                  <a href="#menu">
                    <Button
                      data-ocid="hero.view_menu.primary_button"
                      size="lg"
                      className="bg-restaurant-gold text-restaurant-espresso hover:bg-restaurant-gold-light font-semibold shadow-warm"
                    >
                      View Menu
                    </Button>
                  </a>
                  <a
                    href="https://wa.me/919663085599"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      data-ocid="hero.whatsapp.secondary_button"
                      size="lg"
                      variant="outline"
                      className="border-restaurant-gold text-restaurant-gold hover:bg-restaurant-gold/10 font-semibold"
                    >
                      <MessageCircle size={16} className="mr-2" /> WhatsApp Us
                    </Button>
                  </a>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    "🍽️ All-You-Can-Eat",
                    "🌿 Outdoor Seating",
                    "🥂 Private Dining",
                  ].map((badge) => (
                    <span
                      key={badge}
                      className="px-3 py-1.5 bg-card rounded-full text-sm font-medium text-foreground shadow-xs border border-border"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="relative"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-warm-lg">
                  <img
                    src="/assets/generated/hero-outdoor.dim_1200x700.jpg"
                    alt="Outdoor dining at 3344 Kitchen"
                    className="w-full h-[420px] lg:h-[520px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-restaurant-espresso/30 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center gap-3 bg-card/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-warm">
                      <div className="flex">
                        <StarRating rating={5} size={14} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          4.6 · 1,353 Reviews
                        </p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock size={10} /> Open till 11:30 PM
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Decorative accent */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-restaurant-gold/20 -z-10" />
                <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-restaurant-blush/30 -z-10" />
              </motion.div>
            </div>
          </div>
          <a
            href="#features"
            className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1 text-muted-foreground animate-bounce"
          >
            <span className="text-xs">Scroll down</span>
            <ChevronDown size={16} />
          </a>
        </section>

        {/* ─── Features ───────────────────────────────────────────── */}
        <section id="features" className="bg-restaurant-sand py-16">
          <div className="container max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                {
                  icon: UtensilsCrossed,
                  title: "All-You-Can-Eat",
                  desc: "Indulge in unlimited servings of our finest dishes — weekend buffet spreads that celebrate abundance.",
                },
                {
                  icon: TreePine,
                  title: "Outdoor Seating",
                  desc: "Dine under the open sky surrounded by lush greenery and the refreshing breeze of Nandi Hills.",
                },
                {
                  icon: Users,
                  title: "Private Dining",
                  desc: "Exclusive rooms for intimate celebrations, corporate dinners, and unforgettable family events.",
                },
              ].map((f, i) => (
                <RevealSection key={f.title} delay={i * 120}>
                  <div className="bg-card rounded-2xl p-6 shadow-warm border border-border text-center flex flex-col items-center gap-4 h-full">
                    <div className="w-14 h-14 rounded-2xl bg-restaurant-gold/15 flex items-center justify-center">
                      <f.icon size={24} className="text-restaurant-gold" />
                    </div>
                    <h3 className="font-heading font-semibold text-xl text-foreground">
                      {f.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Menu ───────────────────────────────────────────────── */}
        <section id="menu" className="py-20 bg-background">
          <div className="container max-w-7xl mx-auto px-4 sm:px-6">
            <RevealSection>
              <div className="text-center mb-12">
                <p className="text-restaurant-gold font-medium text-sm tracking-widest uppercase mb-2">
                  Culinary Delights
                </p>
                <h2 className="font-heading text-4xl font-bold text-foreground section-heading section-heading-center pb-4">
                  Our Menu
                </h2>
                <p className="text-muted-foreground mt-6 max-w-xl mx-auto">
                  Crafted with the finest ingredients and a passion for
                  authentic Indian flavours.
                </p>
              </div>
            </RevealSection>

            <Tabs defaultValue="veg" data-ocid="menu.tab" className="w-full">
              <TabsList className="flex flex-wrap justify-center gap-2 h-auto bg-restaurant-sand/60 p-2 rounded-2xl mb-8 max-w-xl mx-auto">
                {[
                  { value: "veg", label: "🥗 Veg" },
                  { value: "nonveg", label: "🍗 Non-Veg" },
                  { value: "seafood", label: "🦐 Seafood" },
                  { value: "desserts", label: "🍮 Desserts" },
                  { value: "beverages", label: "🥤 Beverages" },
                ].map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    data-ocid={`menu.${tab.value}.tab`}
                    className="rounded-xl data-[state=active]:bg-restaurant-gold data-[state=active]:text-restaurant-espresso"
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {(
                [
                  { value: "veg", items: VEG_ITEMS },
                  { value: "nonveg", items: NON_VEG_ITEMS },
                  { value: "seafood", items: SEAFOOD_ITEMS },
                  { value: "desserts", items: DESSERTS },
                  { value: "beverages", items: BEVERAGES },
                ] as Array<{ value: string; items: MenuItemType[] }>
              ).map(({ value, items }) => (
                <TabsContent key={value} value={value}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {items.map((item) => (
                      <MenuItem key={item.name} item={item} />
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* ─── About ──────────────────────────────────────────────── */}
        <section id="about" className="py-20 bg-restaurant-sand">
          <div className="container max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <RevealSection>
                <p className="text-restaurant-gold font-medium text-sm tracking-widest uppercase mb-2">
                  Our Story
                </p>
                <h2 className="font-heading text-4xl font-bold text-foreground section-heading pb-4 mb-6">
                  A Dining Destination
                  <span className="block italic text-restaurant-gold">
                    Like No Other
                  </span>
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Nestled along the NH7 Hyderabad–Bangalore Highway near the
                  legendary Nandi Hills, 3344 Kitchen & Events was born from a
                  simple dream: to create a space where extraordinary food meets
                  extraordinary surroundings.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Our kitchen celebrates the rich culinary traditions of
                  Karnataka and India at large, blending time-honoured recipes
                  with refined technique. Every dish is crafted with locally
                  sourced ingredients and a reverence for authentic flavour.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Whether you're gathering with family, celebrating a milestone,
                  or seeking a romantic evening under the stars, 3344 Kitchen
                  offers an ambiance and a menu that creates memories. We are
                  open till 11:30 PM — because the best evenings should never
                  have to end early.
                </p>
                <div className="flex flex-wrap gap-4">
                  {[
                    { icon: Award, label: "4.6 Rating", sub: "1,353 reviews" },
                    { icon: Clock, label: "Open Daily", sub: "Till 11:30 PM" },
                    {
                      icon: Heart,
                      label: "Family Friendly",
                      sub: "All ages welcome",
                    },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="flex items-center gap-2 bg-card rounded-xl px-4 py-2.5 shadow-xs border border-border"
                    >
                      <stat.icon size={16} className="text-restaurant-gold" />
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {stat.label}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {stat.sub}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </RevealSection>

              <RevealSection delay={150}>
                <div className="relative rounded-3xl overflow-hidden shadow-warm-lg">
                  <img
                    src="/assets/generated/nandi-hills.dim_1200x600.jpg"
                    alt="Nandi Hills Karnataka"
                    className="w-full h-[420px] object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-restaurant-espresso/20 to-transparent" />
                  <div className="absolute bottom-5 left-5 bg-card/90 backdrop-blur-sm rounded-xl px-4 py-2 shadow-warm">
                    <p className="text-xs text-muted-foreground">
                      📍 NH7, near Nandhi Hills
                    </p>
                    <p className="text-xs font-medium text-foreground">
                      Muduguriki, Karnataka 562164
                    </p>
                  </div>
                </div>
              </RevealSection>
            </div>
          </div>
        </section>

        {/* ─── Gallery ────────────────────────────────────────────── */}
        <section id="gallery" className="py-20 bg-background">
          <div className="container max-w-7xl mx-auto px-4 sm:px-6">
            <RevealSection>
              <div className="text-center mb-12">
                <p className="text-restaurant-gold font-medium text-sm tracking-widest uppercase mb-2">
                  Moments
                </p>
                <h2 className="font-heading text-4xl font-bold text-foreground section-heading section-heading-center pb-4">
                  Our Gallery
                </h2>
              </div>
            </RevealSection>
            <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
              {GALLERY_IMAGES.map((img, i) => (
                <RevealSection key={img.src} delay={i * 60}>
                  <div className="break-inside-avoid rounded-2xl overflow-hidden shadow-warm hover:shadow-warm-lg transition-shadow duration-300">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Events ─────────────────────────────────────────────── */}
        <section id="events" className="py-20 bg-restaurant-sand">
          <div className="container max-w-7xl mx-auto px-4 sm:px-6">
            <RevealSection>
              <div className="text-center mb-12">
                <p className="text-restaurant-gold font-medium text-sm tracking-widest uppercase mb-2">
                  Host with Us
                </p>
                <h2 className="font-heading text-4xl font-bold text-foreground section-heading section-heading-center pb-4">
                  Events & Private Dining
                </h2>
                <p className="text-muted-foreground mt-6 max-w-xl mx-auto">
                  Create unforgettable memories in our beautifully curated
                  private spaces.
                </p>
              </div>
            </RevealSection>

            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {[
                {
                  icon: Heart,
                  title: "Private Dining",
                  desc: "Intimate settings for anniversaries, proposals, and family celebrations. Tailored menus available.",
                },
                {
                  icon: Building2,
                  title: "Corporate Events",
                  desc: "Professional setups for team dinners, client entertainment, and corporate gatherings up to 100 guests.",
                },
                {
                  icon: Sparkles,
                  title: "Celebrations",
                  desc: "Birthdays, engagements, and milestone events with custom décor, cakes, and curated menus.",
                },
              ].map((ev, i) => (
                <RevealSection key={ev.title} delay={i * 120}>
                  <div className="bg-card rounded-2xl p-6 shadow-warm border border-border flex flex-col gap-4 h-full">
                    <div className="w-12 h-12 rounded-xl bg-restaurant-gold/15 flex items-center justify-center">
                      <ev.icon size={20} className="text-restaurant-gold" />
                    </div>
                    <h3 className="font-heading font-semibold text-xl text-foreground">
                      {ev.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                      {ev.desc}
                    </p>
                    <a href="#contact">
                      <Button
                        data-ocid={`events.${ev.title.toLowerCase().replace(" ", "_")}.primary_button`}
                        variant="outline"
                        size="sm"
                        className="border-restaurant-gold text-restaurant-gold hover:bg-restaurant-gold/10"
                      >
                        Enquire Now
                      </Button>
                    </a>
                  </div>
                </RevealSection>
              ))}
            </div>

            <RevealSection>
              <div className="relative rounded-3xl overflow-hidden shadow-warm-lg h-72">
                <img
                  src="/assets/generated/private-dining.dim_800x500.jpg"
                  alt="Private dining room"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-restaurant-espresso/70 to-transparent flex items-center">
                  <div className="p-8 max-w-md">
                    <h3 className="font-heading text-3xl font-bold text-white mb-3">
                      Make Your Occasion Special
                    </h3>
                    <p className="text-white/80 mb-5">
                      Our event team will work with you to craft a bespoke
                      experience for your most treasured moments.
                    </p>
                    <a href="#contact">
                      <Button
                        data-ocid="events.cta.primary_button"
                        className="bg-restaurant-gold text-restaurant-espresso hover:bg-restaurant-gold-light font-semibold"
                      >
                        Book an Event
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </RevealSection>
          </div>
        </section>

        {/* ─── Reviews ────────────────────────────────────────────── */}
        <section id="reviews" className="py-20 bg-background">
          <div className="container max-w-7xl mx-auto px-4 sm:px-6">
            <RevealSection>
              <div className="text-center mb-12">
                <p className="text-restaurant-gold font-medium text-sm tracking-widest uppercase mb-2">
                  What Guests Say
                </p>
                <h2 className="font-heading text-4xl font-bold text-foreground section-heading section-heading-center pb-4">
                  Reviews
                </h2>
                <div className="mt-8 flex flex-col items-center gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-heading text-5xl font-bold text-foreground">
                      4.6
                    </span>
                    <div>
                      <StarRating rating={5} size={20} />
                      <p className="text-muted-foreground text-sm mt-1">
                        Based on 1,353 reviews
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </RevealSection>

            <div className="grid md:grid-cols-3 gap-6">
              {REVIEWS.map((r, i) => (
                <RevealSection
                  key={r.name}
                  delay={i * 120}
                  data-ocid={`reviews.item.${i + 1}`}
                >
                  <div className="bg-card rounded-2xl p-6 shadow-warm border border-border flex flex-col gap-3 h-full">
                    <StarRating rating={r.rating} />
                    <p className="text-muted-foreground text-sm leading-relaxed italic flex-1">
                      &ldquo;{r.text}&rdquo;
                    </p>
                    <div className="flex items-center justify-between pt-2 border-t border-border">
                      <p className="font-semibold text-sm text-foreground">
                        {r.name}
                      </p>
                      <p className="text-xs text-muted-foreground">{r.date}</p>
                    </div>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Contact / Reservations ─────────────────────────────── */}
        <section id="contact" className="py-20 bg-restaurant-sand">
          <div className="container max-w-7xl mx-auto px-4 sm:px-6">
            <RevealSection>
              <div className="text-center mb-12">
                <p className="text-restaurant-gold font-medium text-sm tracking-widest uppercase mb-2">
                  Reserve Your Table
                </p>
                <h2 className="font-heading text-4xl font-bold text-foreground section-heading section-heading-center pb-4">
                  Reservations & Contact
                </h2>
              </div>
            </RevealSection>

            <div className="grid lg:grid-cols-2 gap-10">
              {/* Form */}
              <RevealSection>
                <div className="bg-card rounded-3xl p-8 shadow-warm-lg border border-border">
                  <h3 className="font-heading text-2xl font-semibold text-foreground mb-6">
                    Book a Table
                  </h3>
                  <form
                    onSubmit={handleReservation}
                    className="flex flex-col gap-4"
                    data-ocid="reservation.modal"
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="res-name"
                          className="text-sm font-medium text-foreground mb-1 block"
                        >
                          Full Name *
                        </label>
                        <Input
                          id="res-name"
                          data-ocid="reservation.name.input"
                          placeholder="Your name"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((p) => ({ ...p, name: e.target.value }))
                          }
                          required
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="res-phone"
                          className="text-sm font-medium text-foreground mb-1 block"
                        >
                          Phone Number *
                        </label>
                        <Input
                          id="res-phone"
                          data-ocid="reservation.phone.input"
                          placeholder="+91 98765 43210"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData((p) => ({
                              ...p,
                              phone: e.target.value,
                            }))
                          }
                          required
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="res-date"
                          className="text-sm font-medium text-foreground mb-1 block"
                        >
                          Date *
                        </label>
                        <Input
                          id="res-date"
                          data-ocid="reservation.date.input"
                          type="date"
                          value={formData.date}
                          min={new Date().toISOString().split("T")[0]}
                          onChange={(e) =>
                            setFormData((p) => ({ ...p, date: e.target.value }))
                          }
                          required
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="res-guests"
                          className="text-sm font-medium text-foreground mb-1 block"
                        >
                          Guests
                        </label>
                        <Input
                          id="res-guests"
                          data-ocid="reservation.guests.input"
                          type="number"
                          min="1"
                          max="50"
                          value={formData.guests}
                          onChange={(e) =>
                            setFormData((p) => ({
                              ...p,
                              guests: e.target.value,
                            }))
                          }
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="res-message"
                        className="text-sm font-medium text-foreground mb-1 block"
                      >
                        Message (optional)
                      </label>
                      <Textarea
                        id="res-message"
                        data-ocid="reservation.message.textarea"
                        placeholder="Any special requests or occasion details…"
                        value={formData.message}
                        onChange={(e) =>
                          setFormData((p) => ({
                            ...p,
                            message: e.target.value,
                          }))
                        }
                        rows={3}
                      />
                    </div>
                    <Button
                      data-ocid="reservation.submit.submit_button"
                      type="submit"
                      disabled={submitting}
                      className="bg-restaurant-gold text-restaurant-espresso hover:bg-restaurant-gold-light font-semibold h-11 text-base"
                    >
                      {submitting ? "Confirming…" : "Confirm Reservation"}
                    </Button>
                  </form>

                  <div className="mt-4">
                    <a
                      href="https://wa.me/919663085599"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button
                        data-ocid="reservation.whatsapp.secondary_button"
                        variant="outline"
                        className="w-full border-green-500 text-green-600 hover:bg-green-50 font-semibold h-11"
                      >
                        <MessageCircle size={18} className="mr-2" /> Book via
                        WhatsApp
                      </Button>
                    </a>
                  </div>
                </div>
              </RevealSection>

              {/* Map + Info */}
              <RevealSection delay={150}>
                <div className="flex flex-col gap-5">
                  <div className="bg-card rounded-3xl overflow-hidden shadow-warm border border-border">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3882.0!2d77.6833!3d13.3667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDIyJzAwLjEiTiA3N8KwNDEnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                      width="100%"
                      height="260"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="3344 Kitchen location map"
                    />
                  </div>
                  <div className="bg-card rounded-2xl p-6 shadow-warm border border-border flex flex-col gap-4">
                    <div className="flex items-start gap-3">
                      <MapPin
                        size={20}
                        className="text-restaurant-gold shrink-0 mt-0.5"
                      />
                      <div>
                        <p className="font-semibold text-foreground">Address</p>
                        <p className="text-muted-foreground text-sm">
                          NH7, Hyderabad - Bangalore Hwy,
                          <br />
                          near Nandhi Hills, Muduguriki,
                          <br />
                          Karnataka 562164
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone
                        size={20}
                        className="text-restaurant-gold shrink-0"
                      />
                      <div>
                        <p className="font-semibold text-foreground">Phone</p>
                        <a
                          href="tel:+919663085599"
                          className="text-muted-foreground text-sm hover:text-restaurant-gold transition-colors"
                        >
                          096630 85599
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock
                        size={20}
                        className="text-restaurant-gold shrink-0"
                      />
                      <div>
                        <p className="font-semibold text-foreground">Hours</p>
                        <p className="text-muted-foreground text-sm">
                          Open daily · Closes 11:30 PM
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </RevealSection>
            </div>
          </div>
        </section>
      </main>

      {/* ─── Footer ──────────────────────────────────────────────── */}
      <footer className="bg-restaurant-espresso text-white/80 py-12">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-restaurant-gold flex items-center justify-center">
                  <UtensilsCrossed
                    size={16}
                    className="text-restaurant-espresso"
                  />
                </div>
                <span className="font-heading font-bold text-lg text-white">
                  3344 Kitchen <span className="text-restaurant-gold">&</span>{" "}
                  Events
                </span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                Premium dining amidst the beauty of Nandi Hills. Crafting
                unforgettable moments through exceptional food and warm
                hospitality.
              </p>
              <div className="flex gap-3 mt-5">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-restaurant-gold hover:text-restaurant-espresso transition-colors"
                >
                  <Instagram size={16} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-restaurant-gold hover:text-restaurant-espresso transition-colors"
                >
                  <Facebook size={16} />
                </a>
                <a
                  href="https://wa.me/919663085599"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-green-500 hover:text-white transition-colors"
                >
                  <MessageCircle size={16} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-heading font-semibold text-white mb-3">
                Quick Links
              </h4>
              <ul className="flex flex-col gap-2">
                {NAV_LINKS.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-white/60 hover:text-restaurant-gold transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-semibold text-white mb-3">
                Contact
              </h4>
              <ul className="flex flex-col gap-2 text-sm text-white/60">
                <li className="flex items-start gap-2">
                  <MapPin
                    size={14}
                    className="shrink-0 mt-0.5 text-restaurant-gold"
                  />
                  NH7, near Nandhi Hills,
                  <br />
                  Muduguriki, KA 562164
                </li>
                <li className="flex items-center gap-2">
                  <Phone size={14} className="text-restaurant-gold" />
                  <a
                    href="tel:+919663085599"
                    className="hover:text-restaurant-gold transition-colors"
                  >
                    096630 85599
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Clock size={14} className="text-restaurant-gold" />
                  Open till 11:30 PM
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
            <p>
              © {new Date().getFullYear()} 3344 Kitchen & Events. All rights
              reserved.
            </p>
            <p>
              Built with{" "}
              <Heart size={10} className="inline text-restaurant-gold" /> using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-restaurant-gold transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* ─── WhatsApp FAB ────────────────────────────────────────── */}
      <a
        href="https://wa.me/919663085599"
        target="_blank"
        rel="noopener noreferrer"
        data-ocid="whatsapp.fab.button"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-green-500 text-white flex items-center justify-center shadow-warm-lg hover:bg-green-400 transition-all hover:scale-110"
      >
        <MessageCircle size={26} />
      </a>
    </div>
  );
}
