import { useEffect, useRef } from "react";

const galleryImages = [
  {
    src: "/images/soccer1.jpg",
    label: "Football",
    span: "col-span-2 row-span-2",
  },
  {
    src: "/images/basketball1.jpg",
    label: "Basketball",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/football1.jpg",
    label: "Football",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/basketball2.jpg",
    label: "Basketball",
    span: "col-span-1 row-span-2",
  },
  {
    src: "/images/soccer2.jpg",
    label: "Night Match",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/football2.jpg",
    label: "Football",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/soccer3.jpg",
    label: "Stadium",
    span: "col-span-2 row-span-1",
  },
  {
    src: "/images/basketball3.jpg",
    label: "Basketball",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/football3.jpg",
    label: "Football",
    span: "col-span-1 row-span-1",
  },
];

export default function Home() {
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const items = galleryRef.current?.querySelectorAll(".gallery-item");
    items?.forEach((item, i) => {
      (item as HTMLElement).style.transitionDelay = `${i * 0.07}s`;
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0f" }}>
      {/* ── NAV ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5"
        style={{
          background:
            "linear-gradient(to bottom, rgba(10,10,15,0.95) 0%, transparent 100%)",
        }}
      >
        <div className="flex items-center gap-3">
          <span
            className="font-display text-2xl tracking-widest"
            style={{ color: "#C8A84B" }}
          >
            TC
          </span>
          <span
            className="font-display text-lg tracking-[0.15em]"
            style={{ color: "#e8e8e8" }}
          >
            TOWER CAPTURES
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {["Work", "Football", "Basketball", "Contact"].map((item) => (
            <a
              key={item}
              href={item === "Work" ? "#gallery" : `#${item.toLowerCase()}`}
              className="text-sm tracking-widest uppercase transition-colors duration-200"
              style={{ color: "#888", fontFamily: "'DM Sans', sans-serif" }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "#C8A84B")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "#888")
              }
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* ── HERO ── */}
      <section
        className="relative w-full overflow-hidden"
        style={{ height: "100vh", minHeight: "600px" }}
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/hero.jpg')",
            filter: "brightness(0.45)",
          }}
        />

        {/* UCL navy gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(0,20,137,0.35) 0%, transparent 60%, rgba(10,10,15,0.8) 100%)",
          }}
        />

        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40"
          style={{
            background:
              "linear-gradient(to top, #0a0a0f 0%, transparent 100%)",
          }}
        />

        {/* Hero content */}
        <div className="relative z-10 flex flex-col justify-end h-full px-8 md:px-16 pb-20">
          <span
            className="animate-hero-line gold-line mb-6"
            style={{ display: "block" }}
          />
          <h1
            className="font-display animate-hero-title"
            style={{
              fontSize: "clamp(4rem, 10vw, 9rem)",
              lineHeight: 0.9,
              color: "#e8e8e8",
              textShadow: "0 4px 40px rgba(0,0,0,0.5)",
            }}
          >
            TOWER
            <br />
            <span style={{ color: "#C8A84B" }}>CAPTURES</span>
          </h1>
          <p
            className="animate-hero-sub mt-6 tracking-[0.3em] uppercase text-sm"
            style={{ color: "#aaa", fontFamily: "'DM Sans', sans-serif" }}
          >
            Cameras Never Lie
          </p>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-6 right-8 flex flex-col items-center gap-2 animate-hero-sub"
          style={{ color: "#555" }}
        >
          <span
            className="text-xs tracking-widest uppercase"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Scroll
          </span>
          <div
            className="w-px h-12"
            style={{
              background:
                "linear-gradient(to bottom, #C8A84B, transparent)",
            }}
          />
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" className="px-4 md:px-8 py-16">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-10">
          <span className="gold-line" />
          <span
            className="font-display text-sm tracking-[0.3em]"
            style={{ color: "#888" }}
          >
            THE WORK
          </span>
        </div>

        {/* Masonry-style CSS grid */}
        <div
          ref={galleryRef}
          className="grid gap-2"
          style={{
            gridTemplateColumns: "repeat(4, 1fr)",
            gridAutoRows: "240px",
          }}
        >
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={`gallery-item relative overflow-hidden group cursor-pointer ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105 group-hover:brightness-75"
                loading="lazy"
              />
              {/* Hover label */}
              <div
                className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,20,137,0.6) 0%, transparent 60%)",
                }}
              >
                <span
                  className="font-display text-sm tracking-widest uppercase"
                  style={{ color: "#C8A84B" }}
                >
                  {img.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        className="mt-20 px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6"
        style={{ borderTop: "1px solid rgba(200,168,75,0.15)" }}
      >
        <div className="flex items-center gap-3">
          <span
            className="font-display text-xl tracking-widest"
            style={{ color: "#C8A84B" }}
          >
            TC
          </span>
          <span
            className="font-display tracking-[0.15em]"
            style={{ color: "#555" }}
          >
            TOWER CAPTURES
          </span>
        </div>
        <p
          className="text-xs tracking-widest uppercase"
          style={{
            color: "#444",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          Cameras Never Lie &nbsp;&mdash;&nbsp; &copy; {new Date().getFullYear()}
        </p>
        <div className="flex gap-6">
          {["Instagram", "Twitter", "Contact"].map((link) => (
            <a
              key={link}
              href="#"
              className="text-xs tracking-widest uppercase transition-colors duration-200"
              style={{
                color: "#555",
                fontFamily: "'DM Sans', sans-serif",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "#C8A84B")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "#555")
              }
            >
              {link}
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}
