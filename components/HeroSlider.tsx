const slides = [
  {
    url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1800&auto=format&fit=crop',
    overlay: 'from-blue-600/80 to-emerald-400/60'
  },
  {
    url: 'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?q=80&w=900&auto=format&fit=crop',
    overlay: 'from-slate-900/70 to-emerald-400/50'
  },
  {
    url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1800&auto=format&fit=crop',
    overlay: 'from-blue-600/70 to-amber-400/50'
  },
  {
    url: 'https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=1800&auto=format&fit=crop',
    overlay: 'from-slate-900/70 to-blue-500/50'
  }
];

export default function HeroSlider() {
  return (
    <div className="relative h-full overflow-hidden rounded-2xl bg-slate-900">
      {slides.map((slide, index) => (
        <div
          key={slide.url}
          className={`absolute inset-0 bg-cover bg-center opacity-0 [animation:fadeSlide_16s_infinite]`}
          style={{
            animationDelay: `${index * 4}s`,
            backgroundImage: `linear-gradient(120deg, rgba(0,0,0,0.2), rgba(0,0,0,0.1)), url(${slide.url})`
          }}
        >
          <div className={`absolute inset-0 bg-gradient-to-tr ${slide.overlay}`} />
        </div>
      ))}
    </div>
  );
}
