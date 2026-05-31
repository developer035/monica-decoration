import React from "react";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden border-t border-sandalwood bg-[linear-gradient(180deg,_rgba(255,248,238,0.98),_rgba(247,231,221,1))]">
      <div className="max-w-[1170px] mx-auto px-4 sm:px-8 xl:px-0">
        <div className="grid gap-10 pt-16 pb-10 lg:grid-cols-[1.1fr_0.8fr_0.8fr_0.9fr] lg:pt-20 lg:pb-14">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-maroon text-white shadow-2">M</span>
              <span>
                <span className="block font-display text-3xl leading-none text-dark">Monica Decoration</span>
                <span className="block text-xs uppercase tracking-[0.28em] text-dark-4">Premium Indian boutique ecommerce</span>
              </span>
            </Link>
            <p className="mt-6 max-w-[360px] text-sm leading-7 text-dark-3">
              Warm, handcrafted commerce for Indian decor, women’s clothing, and festive gifting.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="https://wa.me/919999999999" target="_blank" rel="noreferrer" className="rounded-full bg-saffron px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-terracotta">
                WhatsApp
              </Link>
              <Link href="/contact" className="rounded-full border border-sandalwood bg-white px-4 py-2.5 text-sm font-semibold text-dark transition hover:border-saffron hover:text-saffron">
                Contact boutique
              </Link>
            </div>
          </div>

          <div>
            <h2 className="mb-6 font-display text-2xl text-dark">Visit</h2>
            <ul className="space-y-4 text-sm leading-7 text-dark-3">
              <li>Monica Decoration Studio</li>
              <li>Warm ivory flagship showroom</li>
              <li>Mumbai, Delhi, Jaipur delivery support</li>
              <li>WhatsApp ordering with styling guidance</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-6 font-display text-2xl text-dark">Shop</h2>
            <ul className="space-y-3 text-sm text-dark-3">
              <li><Link className="transition hover:text-saffron" href="/#home-decor">Home decor</Link></li>
              <li><Link className="transition hover:text-saffron" href="/#womens-clothing">Women’s clothing</Link></li>
              <li><Link className="transition hover:text-saffron" href="/#festive-collections">Festive specials</Link></li>
              <li><Link className="transition hover:text-saffron" href="/shop-with-sidebar">Shop all</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-6 font-display text-2xl text-dark">Support</h2>
            <ul className="space-y-3 text-sm text-dark-3">
              <li><Link className="transition hover:text-saffron" href="/signin">Account</Link></li>
              <li><Link className="transition hover:text-saffron" href="/cart">Cart</Link></li>
              <li><Link className="transition hover:text-saffron" href="/checkout">Checkout</Link></li>
              <li><Link className="transition hover:text-saffron" href="/contact">Help & contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-sandalwood py-5 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-sm font-medium text-dark-3">&copy; {year} Monica Decoration. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-medium text-dark-3">Payments:</span>
            <div className="flex flex-wrap items-center gap-5 opacity-90">
              <Image src="/images/payment/payment-01.svg" alt="visa" width={66} height={22} />
              <Image src="/images/payment/payment-02.svg" alt="paypal" width={18} height={21} />
              <Image src="/images/payment/payment-03.svg" alt="mastercard" width={33} height={24} />
              <Image src="/images/payment/payment-04.svg" alt="apple pay" width={52.94} height={22} />
              <Image src="/images/payment/payment-05.svg" alt="google pay" width={56} height={22} />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
