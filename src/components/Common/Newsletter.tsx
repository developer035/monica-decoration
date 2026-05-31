import React from "react";
import Image from "next/image";
import Link from "next/link";

const Newsletter = () => {
  return (
    <section className="overflow-hidden pb-20">
      <div className="max-w-[1170px] mx-auto px-4 sm:px-8 xl:px-0">
        <div className="relative overflow-hidden rounded-[34px] border border-sandalwood bg-[linear-gradient(135deg,_#6F2F36,_#A95233_55%,_#C79A43)] px-5 py-8 shadow-3 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
          <div className="absolute -right-16 top-0 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -left-20 bottom-0 h-56 w-56 rounded-full bg-sandalwood/20 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-center">
            <div className="text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sandalwood/90">
                Monica Circle
              </p>
              <h2 className="mt-4 max-w-[520px] font-display text-4xl leading-tight sm:text-5xl">
                Receive first access to festive drops, styling notes, and private boutique offers.
              </h2>
              <p className="mt-4 max-w-[520px] text-white/85">
                Sign up for new collection alerts, curated gifting ideas, and seasonal lookbooks designed for Indian homes and celebrations.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="https://wa.me/919999999999" target="_blank" rel="noreferrer" className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/15">
                  WhatsApp updates
                </Link>
                <span className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/80">
                  Wedding season reminders
                </span>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/15 bg-white/10 p-4 backdrop-blur">
              <form>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder="Enter your email"
                    className="w-full rounded-full border border-white/20 bg-white/90 px-5 py-3 outline-none placeholder:text-dark-4"
                  />
                  <button
                    type="submit"
                    className="inline-flex justify-center rounded-full bg-saffron px-7 py-3 font-semibold text-white transition hover:bg-terracotta"
                  >
                    Join the circle
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
