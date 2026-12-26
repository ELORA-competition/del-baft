"use client";

import { useEffect, useState } from "react";

const products = [
  { name: "عروسک خرگوش صورتی", code: "DB-001", price: "۳۸۰٬۰۰۰", emoji: "🐰", color: "from-pink-100 to-rose-200" },
  { name: "کیف دست‌بافت", code: "DB-002", price: "۴۵۰٬۰۰۰", emoji: "👜", color: "from-amber-100 to-orange-200" },
  { name: "عروسک خرس کوچولو", code: "DB-003", price: "۳۲۰٬۰۰۰", emoji: "🧸", color: "from-orange-100 to-yellow-200" },
  { name: "گل بافتنی", code: "DB-004", price: "۱۸۰٬۰۰۰", emoji: "🌷", color: "from-pink-100 to-purple-200" },
];

const categories = [
  { name: "عروسک‌های بافتنی", emoji: "🧸" },
  { name: "کیف و اکسسوری", emoji: "👜" },
  { name: "گل‌های بافتنی", emoji: "🌷" },
  { name: "هدیه‌های خاص", emoji: "🎁" },
];

const faqs = [
  { q: "چطور می‌تونم سفارش ثبت کنم؟", a: "کد محصول موردنظرت رو یادداشت کن و از طریق اینستاگرام یا واتساپ با ما در ارتباط باش." },
  { q: "محصولات دست‌ساز هستند؟", a: "بله! محصولات دل‌بافت با عشق و به‌صورت دست‌بافت آماده می‌شن." },
  { q: "امکان سفارش رنگ دلخواه وجود داره؟", a: "برای بررسی امکان تغییر رنگ یا جزئیات محصول، از طریق راه‌های ارتباطی با ما صحبت کن." },
];

const phrases = [
  "اینجا هر گره، قصه‌ای از عشقه ♡",
  "عروسک‌هایی ساخته‌شده با عشق",
  "دنیایی پر از هنر و لطافت",
  "هدیه‌هایی برای لحظه‌های خاص",
];

const brandTitle = "دنیای دل بافت";

export default function Home() {
  const [active, setActive] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const [typedBrandText, setTypedBrandText] = useState("");
  const [isBrandDeleting, setIsBrandDeleting] = useState(false);

  // Typewriter for the small tagline
  useEffect(() => {
    const current = phrases[phraseIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (typedText.length < current.length) {
          setTypedText(current.slice(0, typedText.length + 1));
        } else {
          setIsDeleting(true);
        }
      } else {
        if (typedText.length > 0) {
          setTypedText(typedText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setPhraseIndex((phraseIndex + 1) % phrases.length);
        }
      }
    }, typedText.length === current.length && !isDeleting ? 1500 : isDeleting ? 40 : 85);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, phraseIndex]);

  // Typewriter for "دنیای دل بافت"
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isBrandDeleting) {
        if (typedBrandText.length < brandTitle.length) {
          setTypedBrandText(brandTitle.slice(0, typedBrandText.length + 1));
        } else {
          setIsBrandDeleting(true);
        }
      } else {
        if (typedBrandText.length > 0) {
          setTypedBrandText(typedBrandText.slice(0, -1));
        } else {
          setIsBrandDeleting(false);
        }
      }
    }, typedBrandText.length === brandTitle.length && !isBrandDeleting ? 1600 : isBrandDeleting ? 65 : 150);

    return () => clearTimeout(timer);
  }, [typedBrandText, isBrandDeleting]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % products.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  return (
    <main dir="rtl" className="min-h-screen overflow-hidden bg-[#fffaf7] text-[#58413f]">

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#fce8ee] via-[#fff1f4] to-[#f8e5ed] px-5 py-12 md:py-16">

        {/* Background decoration */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-20 top-0 h-96 w-96 rounded-full bg-pink-300/30 blur-[100px]" />
          <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-purple-200/20 blur-[110px]" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-6 md:grid-cols-2 md:gap-4">

          {/* Angel */}
          <div className="relative order-2 mx-auto w-full max-w-[560px] md:order-1 md:-translate-y-8">

            <div className="pointer-events-none absolute inset-10 rounded-full bg-pink-300/25 blur-3xl" />

            <span className="absolute right-[5%] top-[15%] z-20 animate-pulse text-4xl">✿</span>
            <span className="absolute left-[6%] top-[20%] z-20 animate-pulse text-4xl">♡</span>
            <span className="absolute right-[10%] bottom-[15%] z-20 text-3xl">✧</span>
            <span className="absolute left-[10%] bottom-[12%] z-20 text-3xl">🌸</span>

            <img
              src="/images/angel-transparent.gif"
              alt="فرشته بافتنی دل‌بافت"
              className="relative z-10 mx-auto block h-auto w-full object-contain drop-shadow-[0_24px_35px_rgba(150,90,110,0.18)]"
            />
          </div>

          {/* Brand and text */}
          <div className="relative z-10 order-1 text-center md:order-2 md:pr-8 md:text-right">

            {/* DELBAFT knitted logo */}
            <div className="mb-6">
              <img
                src="/images/delbaft-yarn-logo.png"
                alt="DELBAFT"
                className="mx-auto block h-auto w-[min(100%,360px)] object-contain md:ml-auto md:mr-0 md:w-[400px]"
              />

              {/* Animated Persian title */}
              <p className="mt-4 min-h-11 text-2xl font-black tracking-wide text-[#9b6685] md:text-3xl">
                {typedBrandText}
                <span className="animate-pulse">|</span>
              </p>
            </div>

            <span className="mb-5 inline-block rounded-full bg-white/70 px-5 py-3 text-base font-semibold text-[#aa7180] md:text-lg">
              با عشق، گره به گره، برای تو ♡
            </span>

            {/* Rotating tagline */}
            <p className="mt-5 min-h-10 text-lg font-semibold text-[#a66b7b] md:text-xl">
              {typedText}
              <span className="animate-pulse">|</span>
            </p>

            <a
              href="#popular"
              className="mt-7 inline-flex rounded-full bg-[#b96f88] px-10 py-4 text-base font-bold text-white shadow-xl shadow-pink-300/50 transition hover:-translate-y-1 hover:bg-[#a85e75]"
            >
              ورود به دنیای دل‌بافت ♡
            </a>

          </div>
        </div>
      </section>
    </main>
  );
}