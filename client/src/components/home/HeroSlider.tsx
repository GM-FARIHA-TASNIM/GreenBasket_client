import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const slides = [
  {
    tag: "FRESH & ORGANIC",
    title: "Freshness Delivered to Your Doorstep",
    description:
      "Discover fresh fruits, vegetables and everyday essentials at prices you'll love.",
    button: "Shop Fresh Products",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1400&auto=format&fit=crop&q=85",
  },
  {
    tag: "HEALTHY LIVING",
    title: "Eat Fresh. Live Better.",
    description:
      "Bring home nature's goodness with carefully selected fresh and healthy groceries.",
    button: "Explore Collection",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1400&auto=format&fit=crop&q=85",
  },
  {
    tag: "SPECIAL OFFERS",
    title: "Good Food, Great Deals!",
    description:
      "Enjoy amazing grocery deals and save more on your everyday shopping.",
    button: "Discover Offers",
    image:
      "https://images.unsplash.com/photo-1543168256-418811576931?w=1400&auto=format&fit=crop&q=85",
  },
];

const HeroSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((current) => (current + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  const slide = slides[activeIndex];

  return (
    <section className="relative overflow-hidden bg-brand-dark">
      <div className="hero-slider-height relative">
        {/* Background Image */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${slide.image})`,
            }}
          />
        </AnimatePresence>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-brand-dark opacity-70" />

        {/* Hero Content */}
        <div className="hero-slider-height relative z-10 mx-auto flex max-w-7xl items-center px-6 py-20 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl text-white"
            >
              <span className="inline-block rounded-full bg-accent px-4 py-2 text-xs font-bold tracking-widest text-brand-dark">
                {slide.tag}
              </span>

              <h1 className="mt-7 font-heading text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                {slide.title}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-white sm:text-lg">
                {slide.description}
              </p>

              <Link
                to="/shop"
                className="mt-9 inline-flex items-center gap-3 rounded-xl bg-accent px-7 py-4 font-bold text-brand-dark transition-colors hover:bg-white"
              >
                {slide.button}
                <ArrowRight size={19} />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Previous and Next Buttons */}
        <div className="absolute bottom-8 right-6 z-20 flex items-center gap-3 lg:right-12">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white text-white transition-colors hover:bg-accent hover:text-brand-dark"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white text-white transition-colors hover:bg-accent hover:text-brand-dark"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-12 left-6 z-20 flex gap-2 lg:left-12">
          {slides.map((item, index) => (
            <button
              key={item.tag}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2 rounded-full transition-all ${
                activeIndex === index ? "w-9 bg-accent" : "w-3 bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
