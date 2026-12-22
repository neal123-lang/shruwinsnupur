"use client";

import {
  Heart,
  PartyPopper,
  Music2,
  Flower2,
  Gem,
  Sparkles,
  Crown,
} from "lucide-react";

const events = [
  {
    number: "01",
    date: "27",
    month: "FEBRUARY",
    year: "2027",
    title: "Raas, Raag & Raat",
    subtitle: "Chunri & Sangeet",
    description:
      "An evening of music, dance and vibrant Mehendi festivities as we come together to celebrate love, laughter and the joy of upcoming wedding celebrations.",
    time: "06:00 PM onwards",
    venue: "Agrasen Foundation",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Agrasen+Foundation",
    icon: Music2,
    video: "/video/sangeet.mp4",
  },
  {
    number: "02",
    date: "28",
    month: "FEBRUARY",
    year: "2027",
    title: "Haldi, Hasi & Hungama",
    subtitle: "The Haldi Ceremony",
    description:
      "A joyful gathering of loved ones, filled with the warmth of Haldi, heartfelt blessings and beautiful moments as we prepare to celebrate the wedding.",
    time: "09:00 AM onwards",
    venue: "Kautilya Royal",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Kautilya+Royal",
    icon: Flower2,
    video: "/video/haldi.mp4",
  },
  {
    number: "03",
    date: "28",
    month: "FEBRUARY",
    year: "2027",
    title: "Shaadi, Shagun & Sindoor",
    subtitle: "The Wedding Celebration",
    description:
      "A grand celebration of two families coming together, filled with music, traditions, heartfelt blessings and the beautiful moment of exchanging garlands.",
    time: "05:00 PM onwards",
    schedule: [
      { label: "Jaan Welcome", time: "05:00 PM" },
      { label: "Hasta Melaap", time: "06:30 PM" },
    ],
    venue: "Agrasen Foundation",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Agrasen+Foundation",
    icon: Gem,
    video: "/video/wedding.mp4",
  },
];

const Events = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#4B1022] px-5 py-20 md:px-8 md:py-28">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(197,161,92,0.15),_transparent_60%)]" />

        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full border border-[#C5A15C]/10" />
        <div className="absolute -left-20 top-32 h-56 w-56 rounded-full border border-[#C5A15C]/10" />

        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full border border-[#C5A15C]/10" />
        <div className="absolute -right-20 bottom-12 h-64 w-64 rounded-full border border-[#C5A15C]/10" />

        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C5A15C]/5" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-14 text-center md:mb-20">
          {/* <div className="mb-6 flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C5A15C]" />
            <Sparkles size={17} className="text-[#D8B66A]" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C5A15C]" />
          </div> */}

          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#C5A15C]/40 bg-[#C5A15C]/10">
            <PartyPopper size={25} className="text-[#D8B66A]" />
          </div>

          {/* <p className="mb-3 font-body text-[10px] font-semibold uppercase tracking-[0.4em] text-[#D8B66A]">
            Moments to Cherish
          </p> */}

          <h2 className="font-calligraphy text-5xl text-[#FFF8ED] md:text-7xl lg:text-8xl">
            Our Celebrations
          </h2>

          <div className="my-7 flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-[#C5A15C]/50" />
            <Heart size={14} fill="currentColor" className="text-[#D8B66A]" />
            <div className="h-px w-16 bg-[#C5A15C]/50" />
          </div>

          {/* <p className="mx-auto max-w-2xl font-body text-sm leading-7 text-[#E8D5A3]/80 md:text-base">
            Four beautiful celebrations, countless precious memories,
            and one journey towards forever. We would be delighted
            to have you share these special moments with us.
          </p> */}
        </div>

        {/* Events grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-8">
          {events.map((event) => {
            const EventIcon = event.icon;

            return (
              <article
                key={event.number}
                className="group relative overflow-hidden rounded-xl border border-[#C5A15C]/40 bg-[#FFF8ED] p-2 shadow-[0_20px_55px_rgba(0,0,0,0.18)] transition-all duration-500 hover:-translate-y-2 hover:border-[#D8B66A]/80 hover:shadow-[0_25px_65px_rgba(0,0,0,0.3)]"
              >
                {/* Inner border */}
                <div className="relative h-full overflow-hidden rounded-lg border border-[#C5A15C]/30">
                  {/* Top gold detail */}
                  <div className="h-1 bg-gradient-to-r from-[#64172D] via-[#D8B66A] to-[#64172D]" />

                  <div className="px-5 pb-6 pt-8 md:px-8 md:pb-8 md:pt-9">
                    {/* Event number and icon */}
                    {/* <div className="mb-6 flex items-center justify-between">

                      <span className="font-heading text-xs tracking-[0.3em] text-[#A47D38]">
                        CELEBRATION {event.number}
                      </span>

                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C5A15C]/50 bg-[#C5A15C]/10 transition-all duration-500 group-hover:rotate-12 group-hover:bg-[#64172D]">
                        <EventIcon
                          size={20}
                          className="text-[#8E263E] transition-colors duration-500 group-hover:text-[#D8B66A]"
                        />
                      </div>
                    </div> */}

                    {/* Date */}
                    <div className="mb-6 flex items-center gap-5">
                      <div className="flex h-[94px] w-[82px] shrink-0 flex-col items-center justify-center border border-[#C5A15C]/60 bg-gradient-to-b from-[#FFF8ED] to-[#F3E8D4] shadow-[0_5px_18px_rgba(100,23,45,0.06)]">
                        <span className="font-heading text-4xl font-semibold leading-none text-[#64172D]">
                          {event.date}
                        </span>
                        <span className="mt-2 font-body text-[9px] font-bold tracking-[0.2em] text-[#A47D38]">
                          {event.month}
                        </span>
                        <span className="mt-1 font-body text-[9px] tracking-widest text-[#806020]">
                          {event.year}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <p className="mb-2 font-body text-[13px] font-semibold uppercase tracking-[0.25em] text-[#A47D38]">
                          {event.subtitle}
                        </p>

                        <h3 className="font-heading text-[16px] font-semibold leading-tight text-[#64172D] md:text-3xl">
                          {event.title}
                        </h3>
                      </div>
                    </div>

                    {/* Decorative divider */}
                    <div className="mb-5 flex items-center gap-3">
                      <div className="h-px flex-1 bg-[#C5A15C]/35" />
                      <Heart
                        size={11}
                        fill="currentColor"
                        className="shrink-0 text-[#8E263E]"
                      />
                      <div className="h-px flex-1 bg-[#C5A15C]/35" />
                    </div>

                    {/* Description */}
                    {/* <p className="min-h-[88px] font-body text-sm leading-7 text-[#6F5C53]">
                      {event.description}
                    </p> */}

                    {/* Location and Ceremony Schedule */}
                    <div className="mt-3 py-3 text-center">
                      <div className="flex items-center justify-center gap-2 text-center">
                        <Sparkles
                          size={12}
                          className="shrink-0 text-[#A47D38]"
                        />
                        <span className="font-body mb-2 text-[14px] tracking-wide text-[#75645D]">
                          {event.venue}
                        </span>
                      </div>
                      {event.mapUrl && (
                        <a
                          href={event.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex my-2 justify-center items-center gap-1.5 font-body text-[9px] font-semibold uppercase tracking-[0.15em] text-[#A47D38] underline decoration-[#C5A15C]/50 underline-offset-4 transition-colors duration-300 hover:text-[#64172D]"
                        >
                          View Location on Google Maps
                          <span>↗</span>
                        </a>
                      )}

                      {event.schedule ? (
                        <div className="mt-5 space-y-3">
                          {event.schedule.map((item, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between gap-4 border-b border-[#C5A15C]/25 px-3 pb-3"
                            >
                              <span className="font-body text-[10px] font-semibold uppercase tracking-wider text-[#75645D]">
                                {item.label}
                              </span>

                              <span className="font-body text-xs font-bold tracking-wider text-[#64172D]">
                                {item.time}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-3 text-center font-body text-xs font-bold uppercase tracking-[0.2em] text-[#64172D]">
                          {event.time}
                        </p>
                      )}
                    </div>

                    {/* Video */}
                    <div className="relative mt-6 overflow-hidden rounded-lg border border-[#C5A15C]/50 bg-[#4B1022] p-1.5">
                      <div className="relative aspect-16/25 overflow-hidden rounded-md">
                        <video
                          className="h-full w-full object-cover"
                          muted
                          loop
                          autoPlay
                          playsInline
                          preload="metadata"
                        >
                          <source src={event.video} type="video/mp4" />
                          Your browser does not support the video tag.
                        </video>

                        {/* Video overlay */}
                        {/* <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#260B12]/25 via-transparent to-transparent" />

                        <div className="pointer-events-none absolute bottom-3 left-4 flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#D8B66A] shadow-[0_0_8px_#D8B66A]" />
                          <span className="font-body text-[8px] font-semibold uppercase tracking-[0.25em] text-white">
                            A Glimpse of the Celebration
                          </span>
                        </div> */}
                      </div>
                    </div>
                  </div>

                  {/* Bottom decorative corners */}
                  <div className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#C5A15C]/50" />
                  <div className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[#C5A15C]/50" />
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom ornament */}
        <div className="mt-12 flex items-center justify-center gap-3">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C5A15C]" />
          <Sparkles size={13} className="text-[#D8B66A]" />
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C5A15C]" />
        </div>
      </div>
    </section>
  );
};

export default Events;
