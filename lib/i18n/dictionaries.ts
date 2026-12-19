import type { Locale } from "./config.ts";

/**
 * Typed dictionaries. Bangla is the source shape; English must provide every
 * key or TypeScript fails the build, so a missing translation cannot ship
 * silently. Add a locale by adding a dictionary and extending `locales`.
 */
const bn = {
  siteName: "বাংলা স্টার্টার",
  tagline: "বাংলা ও ইংরেজি, দুই ভাষাতেই তৈরি।",
  nav: { home: "হোম", about: "সম্পর্কে", skipToContent: "মূল অংশে যান", language: "ভাষা বেছে নিন" },
  home: {
    title: "Next.js বাংলা স্টার্টার",
    description:
      "বাংলা ও ইংরেজি i18n, বাংলা সংখ্যা, টাকা ও ঢাকার তারিখ ফরম্যাট, SEO এবং সবার জন্য ব্যবহারযোগ্য UI সহ Next.js TypeScript স্টার্টার।",
    heading: "বাংলা আগে, ইংরেজিও সাথে।",
    intro:
      "এই স্টার্টারে ভাষা URL-এ থাকে (/bn, /en), লেখা টাইপ-নিরাপদ ডিকশনারি থেকে আসে, আর সংখ্যা, টাকা ও তারিখ Intl দিয়ে ফরম্যাট হয়।",
    examplesHeading: "ফরম্যাটের উদাহরণ",
    examplesNote: "নিচের মানগুলো সার্ভারে ফরম্যাট করা, কোনো ক্লায়েন্ট জাভাস্ক্রিপ্ট ছাড়াই।",
    featuresHeading: "যা যা আছে",
    features: [
      "টাইপ-নিরাপদ বাংলা ও ইংরেজি ডিকশনারি, অনুবাদ বাদ পড়লে বিল্ড ব্যর্থ হয়",
      "বাংলা সংখ্যা (০১২৩), লাখ-কোটি গ্রুপিং, টাকা (৳) ও শতাংশ ফরম্যাট",
      "Asia/Dhaka সময়ে তারিখ ও সময়, বাংলা মাসের নামসহ",
      "canonical, hreflang, Open Graph, sitemap.xml ও robots.txt",
      "কিবোর্ড ফোকাস, skip link ও reduced-motion সহ অ্যাক্সেসিবল UI",
    ],
  },
  about: {
    title: "সম্পর্কে",
    description: "এই স্টার্টার কীভাবে কাজ করে এবং কীভাবে নিজের প্রজেক্টে মানিয়ে নেবেন।",
    heading: "কীভাবে কাজ করে",
    body: [
      "প্রতিটি পেজ app/[locale]-এর ভেতরে থাকে। proxy.ts ভাষা ছাড়া URL-কে কুকি বা Accept-Language অনুযায়ী /bn বা /en-এ পাঠায়।",
      "নিজের প্রজেক্টে ব্যবহার করতে lib/i18n/dictionaries.ts-এ নিজের লেখা বসান, .env-এ NEXT_PUBLIC_SITE_URL দিন, আর app/[locale]-এর ভেতরে নতুন পেজ যোগ করুন।",
    ],
  },
  notFound: {
    title: "পেজ পাওয়া যায়নি",
    heading: "দুঃখিত, এই পেজটি নেই।",
    body: "লিংকটি ভুল হতে পারে, অথবা পেজটি সরিয়ে ফেলা হয়েছে।",
    backHome: "হোমে ফিরে যান",
  },
  footer: "MIT লাইসেন্সে প্রকাশিত। নিজের মতো করে বদলে নিন।",
  formatLabels: {
    number: "সংখ্যা",
    currency: "টাকা",
    date: "তারিখ",
    dateTime: "তারিখ ও সময়",
    percent: "শতাংশ",
    compact: "সংক্ষেপে",
  },
};

export type Dictionary = typeof bn;

const en: Dictionary = {
  siteName: "Bangla Starter",
  tagline: "Ready in Bangla and English.",
  nav: { home: "Home", about: "About", skipToContent: "Skip to main content", language: "Choose language" },
  home: {
    title: "Next.js Bangla Starter",
    description:
      "A Next.js TypeScript starter with Bangla and English i18n, Bengali numerals, Taka currency and Dhaka date formatting, SEO and accessible UI.",
    heading: "Bangla first, English included.",
    intro:
      "The language lives in the URL (/bn, /en), copy comes from typed dictionaries, and numbers, currency and dates are formatted with Intl.",
    examplesHeading: "Formatting examples",
    examplesNote: "These values are formatted on the server, with no client JavaScript.",
    featuresHeading: "What is included",
    features: [
      "Typed Bangla and English dictionaries; a missing translation fails the build",
      "Bengali numerals (০১২৩), lakh-crore grouping, Taka (৳) and percent formatting",
      "Dates and times in Asia/Dhaka, with Bangla month names",
      "Canonical, hreflang, Open Graph, sitemap.xml and robots.txt",
      "Accessible UI with keyboard focus, skip link and reduced-motion support",
    ],
  },
  about: {
    title: "About",
    description: "How this starter works and how to adapt it for your own project.",
    heading: "How it works",
    body: [
      "Every page lives under app/[locale]. proxy.ts sends a URL without a language prefix to /bn or /en, based on a cookie or the Accept-Language header.",
      "To use it in your project, put your copy in lib/i18n/dictionaries.ts, set NEXT_PUBLIC_SITE_URL in .env, and add pages under app/[locale].",
    ],
  },
  notFound: {
    title: "Page not found",
    heading: "Sorry, this page does not exist.",
    body: "The link may be wrong, or the page may have been removed.",
    backHome: "Back to home",
  },
  footer: "Released under the MIT licence. Make it your own.",
  formatLabels: {
    number: "Number",
    currency: "Currency",
    date: "Date",
    dateTime: "Date and time",
    percent: "Percent",
    compact: "Compact",
  },
};

const dictionaries: Record<Locale, Dictionary> = { bn, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
