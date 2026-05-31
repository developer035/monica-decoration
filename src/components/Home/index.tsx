import React from "react";
import Image from "next/image";
import Link from "next/link";
import Newsletter from "../Common/Newsletter";

const collections = [
  {
    id: 1,
    title: "Home Decor",
    description: "Handcrafted accents, brass details, and layered textures for warm living spaces.",
    image: "/images/categories/categories-05.png",
    href: "/shop-with-sidebar",
    tag: "Artisan Living",
  },
  {
    id: 2,
    title: "Women’s Clothing",
    description: "Boutique silhouettes, festive drapes, and easy-to-wear occasion pieces.",
    image: "/images/categories/categories-03.png",
    href: "/shop-with-sidebar",
    tag: "Ethnic Fashion",
  },
  {
    id: 3,
    title: "Festive Specials",
    description: "Seasonal gifting, ceremonial styling, and limited-edition celebration edits.",
    image: "/images/categories/categories-07.png",
    href: "/#festive-collections",
    tag: "Seasonal Edit",
  },
];

const festivalMoments = [
  "Diwali glow sets",
  "Karwa Chauth gifting",
  "Raksha Bandhan keepsakes",
  "Wedding trousseau accents",
  "Navratri statement looks",
  "Holi-ready colour stories",
];

const testimonials = [
  {
    quote:
      "The styling feels considered, festive, and premium. It looks like an atelier instead of a generic shop.",
    author: "Aaradhya S.",
    role: "Boutique customer",
  },
  {
    quote:
      "The warm palette and editorial layout instantly made the brand feel more rooted in Indian culture.",
    author: "Meera K.",
    role: "Interior decor buyer",
  },
  {
    quote:
      "Mobile browsing is much cleaner now, and the festive collections are easy to scan during peak season.",
    author: "Nisha R.",
    role: "Wedding shopper",
  },
];

const featuredStats = [
  { value: "120+", label: "Boutique edits" },
  { value: "7 days", label: "Festival curation" },
  { value: "24/7", label: "WhatsApp ordering" },
];

const Home = () => {
  return (
    <main>
      <section
        id="home"
        className="relative overflow-hidden pt-40 pb-14 sm:pt-44 lg:pt-52 lg:pb-20"
      >
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(209,109,42,0.14),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(199,154,67,0.12),_transparent_28%),linear-gradient(180deg,_rgba(255,248,238,0.98),_rgba(255,244,231,0.9))]" />
        <div className="absolute left-1/2 top-20 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-saffron/10 blur-3xl" />

        <div className="max-w-[1170px] mx-auto px-4 sm:px-8 xl:px-0">
          <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-sandalwood bg-white/80 px-4 py-2 text-[13px] font-medium tracking-[0.22em] text-saffron shadow-1 backdrop-blur">
                Monica Decoration
              </span>

              <h1 className="mt-6 max-w-[680px] font-display text-5xl leading-[0.96] text-dark sm:text-6xl lg:text-7xl">
                Indian boutique luxury for decor, festive dressing, and gifting.
              </h1>

              <p className="mt-6 max-w-[560px] text-lg leading-8 text-dark-3 sm:text-xl">
                Warm handcrafted styling for women’s wear, home accents, and celebratory collections inspired by Indian craftsmanship.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/shop-with-sidebar"
                  className="inline-flex items-center justify-center rounded-full bg-saffron px-7 py-3.5 text-sm font-semibold text-white shadow-2 transition hover:bg-terracotta"
                >
                  Shop the boutique edit
                </Link>
                <Link
                  href="https://wa.me/919999999999?text=Hi%20Monica%20Decoration%2C%20I%20want%20to%20place%20an%20order."
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-sandalwood bg-white px-7 py-3.5 text-sm font-semibold text-dark transition hover:border-saffron hover:text-saffron"
                >
                  WhatsApp order CTA
                </Link>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {featuredStats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[28px] border border-sandalwood bg-white/80 p-5 shadow-1 backdrop-blur"
                  >
                    <span className="block font-display text-3xl text-dark">
                      {item.value}
                    </span>
                    <p className="mt-1 text-sm text-dark-4">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-5 top-10 hidden h-28 w-28 rounded-full border border-gold/25 lg:block" />
              <div className="absolute -right-6 bottom-12 hidden h-20 w-20 rounded-full border border-saffron/25 lg:block" />

              <div className="overflow-hidden rounded-[36px] border border-sandalwood bg-white/90 p-4 shadow-2">
                <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
                  <div className="relative overflow-hidden rounded-[30px] bg-[linear-gradient(180deg,_#FFF7EB,_#F5E3D0)] p-6 min-h-[360px]">
                    <div className="flex items-start justify-between gap-4">
                      <div className="max-w-[250px]">
                        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-saffron">
                          Festive hero edit
                        </p>
                        <h2 className="mt-4 font-display text-4xl leading-none text-dark">
                          Handcrafted warmth for every celebration.
                        </h2>
                      </div>
                      <span className="rounded-full border border-gold/30 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                        Luxury boutique
                      </span>
                    </div>

                    <div className="absolute -bottom-4 right-0 w-[72%] max-w-[320px]">
                      <Image
                        src="/images/hero/hero-03.png"
                        alt="Festive boutique styling"
                        width={420}
                        height={420}
                        className="drop-shadow-[0_28px_40px_rgba(91,58,43,0.18)]"
                      />
                    </div>

                    <div className="absolute bottom-6 left-6 rounded-[24px] border border-white/70 bg-white/80 px-4 py-3 shadow-1 backdrop-blur">
                      <p className="text-xs uppercase tracking-[0.2em] text-dark-4">
                        Curated by Monica Decoration
                      </p>
                      <p className="mt-1 font-display text-2xl text-dark">
                        Saffron, maroon, gold.
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-4">
                    <div className="rounded-[30px] bg-maroon px-6 py-6 text-white shadow-3">
                      <p className="text-xs uppercase tracking-[0.26em] text-sandalwood/90">
                        Boutique gifting
                      </p>
                      <h3 className="mt-4 font-display text-3xl leading-tight">
                        Elegant boxes, festive wraps, and custom keepsakes.
                      </h3>
                      <Link
                        href="/#festive-collections"
                        className="mt-6 inline-flex items-center text-sm font-semibold text-sandalwood underline decoration-sandalwood/50 underline-offset-4"
                      >
                        Explore festive collections
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-[28px] border border-sandalwood bg-white p-4 shadow-1">
                        <Image
                          src="/images/hero/hero-01.png"
                          alt="Women’s wear"
                          width={220}
                          height={220}
                          className="mx-auto"
                        />
                        <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-terracotta">
                          Women’s wear
                        </p>
                      </div>

                      <div className="rounded-[28px] border border-sandalwood bg-white p-4 shadow-1">
                        <Image
                          src="/images/hero/hero-02.png"
                          alt="Home decor"
                          width={220}
                          height={220}
                          className="mx-auto"
                        />
                        <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-terracotta">
                          Home decor
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="collections" className="overflow-hidden py-10 sm:py-14 lg:py-20">
        <div className="max-w-[1170px] mx-auto px-4 sm:px-8 xl:px-0">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-saffron">
                Signature collections
              </p>
              <h2 className="mt-3 font-display text-4xl text-dark sm:text-5xl">
                Curated for the Indian home and wardrobe.
              </h2>
            </div>
            <p className="max-w-[500px] text-dark-3">
              Warm editorial layouts, artisan-inspired cards, and festive-ready merchandising for a premium boutique presence.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {collections.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group overflow-hidden rounded-[32px] border border-sandalwood bg-white p-5 shadow-2 transition hover:-translate-y-1"
              >
                <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,_#FFF8EE,_#F2DED0)] p-5">
                  <span className="inline-flex rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-terracotta shadow-1">
                    {item.tag}
                  </span>
                  <div className="mt-5 grid min-h-[250px] place-items-center">
                    <Image src={item.image} alt={item.title} width={260} height={260} className="transition duration-500 group-hover:scale-105" />
                  </div>
                </div>
                <div className="px-1 pt-5">
                  <h3 className="font-display text-3xl text-dark">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-dark-3">{item.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="home-decor" className="overflow-hidden py-10 sm:py-14 lg:py-20">
        <div className="max-w-[1170px] mx-auto px-4 sm:px-8 xl:px-0">
          <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-[36px] border border-sandalwood bg-maroon px-6 py-8 text-white shadow-3 sm:px-8 sm:py-10">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sandalwood/85">
                Home decor showcase
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
                Bring warmth, ritual, and artistry to the home.
              </h2>
              <p className="mt-5 max-w-[480px] text-white/85">
                Table styling, brass accents, textiles, and gifting pieces designed to feel ceremonial, refined, and lived-in.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  "Hand-dyed cushions",
                  "Brass and copper accents",
                  "Warm tablescape layers",
                  "Seasonal gifting trays",
                ].map((point) => (
                  <div key={point} className="rounded-[22px] border border-white/12 bg-white/8 px-4 py-3 text-sm">
                    {point}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-[32px] border border-sandalwood bg-white p-5 shadow-2">
                <div className="rounded-[26px] bg-[linear-gradient(160deg,_#FFF8EE,_#F3DCC6)] p-5">
                  <Image src="/images/promo/promo-02.png" alt="Home decor styling" width={360} height={360} className="mx-auto" />
                </div>
                <h3 className="mt-5 font-display text-3xl text-dark">Sandalwood Beige</h3>
                <p className="mt-2 text-sm leading-7 text-dark-3">A soothing palette for elegant spaces and daily rituals.</p>
              </div>

              <div className="rounded-[32px] border border-sandalwood bg-white p-5 shadow-2">
                <div className="rounded-[26px] bg-[linear-gradient(160deg,_#FFF6EC,_#F2CFAF)] p-5">
                  <Image src="/images/promo/promo-03.png" alt="Festival accents" width={360} height={360} className="mx-auto" />
                </div>
                <h3 className="mt-5 font-display text-3xl text-dark">Antique Gold</h3>
                <p className="mt-2 text-sm leading-7 text-dark-3">Layered sparkle for pooja corners, entryways, and gifting.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="womens-clothing" className="overflow-hidden py-10 sm:py-14 lg:py-20">
        <div className="max-w-[1170px] mx-auto px-4 sm:px-8 xl:px-0">
          <div className="rounded-[36px] border border-sandalwood bg-[linear-gradient(135deg,_#FFF8EE,_#F7E2D0)] p-6 shadow-2 sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-saffron">
                  Women’s clothing
                </p>
                <h2 className="mt-3 font-display text-4xl text-dark sm:text-5xl">
                  Occasion-ready silhouettes with boutique ease.
                </h2>
                <p className="mt-4 max-w-[520px] text-dark-3">
                  Festive kurta sets, elegant drapes, and versatile styling built for weddings, pujas, and dinner celebrations.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  {festivalMoments.slice(0, 4).map((point) => (
                    <span key={point} className="rounded-full border border-sandalwood bg-white px-4 py-2 text-sm text-dark shadow-1">
                      {point}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { label: "Festive layering", tone: "bg-maroon text-white", image: "/images/promo/promo-01.png" },
                  { label: "Celebration edits", tone: "bg-white text-dark", image: "/images/categories/categories-02.png" },
                ].map((card) => (
                  <div key={card.label} className={`overflow-hidden rounded-[30px] border border-sandalwood p-4 shadow-2 ${card.tone}`}>
                    <div className="rounded-[24px] bg-white/50 p-4">
                      <Image src={card.image} alt={card.label} width={280} height={280} className="mx-auto" />
                    </div>
                    <p className="mt-4 text-sm font-semibold uppercase tracking-[0.22em]">{card.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="festive-collections" className="overflow-hidden py-10 sm:py-14 lg:py-20">
        <div className="max-w-[1170px] mx-auto px-4 sm:px-8 xl:px-0">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-saffron">
                Festival specials
              </p>
              <h2 className="mt-3 font-display text-4xl text-dark sm:text-5xl">
                Edit by celebration.
              </h2>
            </div>
            <p className="max-w-[510px] text-dark-3">
              Reusable festive collection modules for Diwali, Karwa Chauth, Raksha Bandhan, wedding season, Navratri, and Holi.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {festivalMoments.map((item, index) => (
              <div
                key={item}
                className={`relative overflow-hidden rounded-[30px] border p-6 shadow-2 ${index % 2 === 0 ? "border-sandalwood bg-white" : "border-saffron/20 bg-[linear-gradient(135deg,_#FFF8EE,_#F3D7C2)]"}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.28em] text-terracotta">
                    {index === 0 && "Diwali"}
                    {index === 1 && "Karwa Chauth"}
                    {index === 2 && "Raksha Bandhan"}
                    {index === 3 && "Wedding season"}
                    {index === 4 && "Navratri"}
                    {index === 5 && "Holi specials"}
                  </span>
                  <span className="h-3 w-3 rounded-full bg-gold" />
                </div>
                <h3 className="mt-7 font-display text-3xl text-dark">{item}</h3>
                <p className="mt-3 max-w-[280px] text-sm leading-7 text-dark-3">
                  Decorative borders, warm lighting, and gift-ready presentation.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden py-10 sm:py-14 lg:py-20">
        <div className="max-w-[1170px] mx-auto px-4 sm:px-8 xl:px-0">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="rounded-[34px] border border-sandalwood bg-white p-6 shadow-2 sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-saffron">
                YouTube showcase
              </p>
              <h2 className="mt-3 font-display text-4xl text-dark sm:text-5xl">
                See the textures, drape, and decor in motion.
              </h2>
              <p className="mt-4 text-dark-3">
                Embed a curated brand story video, styling walkthrough, or festival launch reel to give shoppers more confidence before they order.
              </p>
              <div className="mt-6 grid gap-3 text-sm text-dark-3 sm:grid-cols-2">
                <div className="rounded-[22px] bg-cream px-4 py-3">Live styling demos</div>
                <div className="rounded-[22px] bg-cream px-4 py-3">Product closeups</div>
                <div className="rounded-[22px] bg-cream px-4 py-3">Festival launch films</div>
                <div className="rounded-[22px] bg-cream px-4 py-3">Gift wrapping videos</div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[34px] border border-sandalwood bg-white p-4 shadow-2">
              <div className="aspect-video overflow-hidden rounded-[26px] bg-maroon/10">
                <iframe
                  className="h-full w-full"
                  src="https://www.youtube.com/embed/ysz5S6PUM-U"
                  title="Monica Decoration showcase"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden py-10 sm:py-14 lg:py-20">
        <div className="max-w-[1170px] mx-auto px-4 sm:px-8 xl:px-0">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-saffron">
                Customer stories
              </p>
              <h2 className="mt-3 font-display text-4xl text-dark sm:text-5xl">
                Warm feedback from boutique shoppers.
              </h2>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {testimonials.map((item) => (
              <article key={item.author} className="rounded-[30px] border border-sandalwood bg-white p-6 shadow-2">
                <p className="text-lg leading-8 text-dark-3">“{item.quote}”</p>
                <div className="mt-6 border-t border-sandalwood pt-5">
                  <p className="font-semibold text-dark">{item.author}</p>
                  <p className="text-sm text-dark-4">{item.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden pb-16 sm:pb-20 lg:pb-28">
        <div className="max-w-[1170px] mx-auto px-4 sm:px-8 xl:px-0">
          <div className="rounded-[34px] border border-sandalwood bg-[linear-gradient(135deg,_#FFF8EE,_#F3D7C2)] p-6 shadow-2 sm:p-8 lg:p-10">
            <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-saffron">
                  Fast order support
                </p>
                <h2 className="mt-3 font-display text-4xl text-dark sm:text-5xl">
                  Order through WhatsApp when you need personal styling help.
                </h2>
                <p className="mt-4 max-w-[560px] text-dark-3">
                  Ideal for custom festive gifting, size guidance, and quick decor recommendations.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
                <Link
                  href="https://wa.me/919999999999?text=Hi%20Monica%20Decoration%2C%20I%20need%20help%20with%20an%20order."
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-maroon px-7 py-3.5 text-sm font-semibold text-white shadow-2 transition hover:bg-walnut"
                >
                  Open WhatsApp
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-sandalwood bg-white px-7 py-3.5 text-sm font-semibold text-dark transition hover:border-saffron hover:text-saffron"
                >
                  Contact boutique
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
    </main>
  );
};

export default Home;
