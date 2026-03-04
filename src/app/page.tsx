import { Metadata } from "next";
import BackToTop from "@/components/BackToTop";
import { AboutMe } from "@/sections/AboutMe";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";
import { Header } from "@/sections/Header";
import { Hero } from "@/sections/Hero";
import { Projects } from "@/sections/Projects";
import { Tape } from "@/sections/Tape";
import { Testimonials } from "@/sections/Testimonials";

export const metadata: Metadata = {
  title: {
    default: "Samuel Afolabi | Full Stack Developer Portfolio | SaaS, Automation & AI Code Refactoring",
    template: "%s | Samuel Afolabi Portfolio",
  },
  description: "Full Stack Developer with 8+ years building scalable, user-focused web and mobile apps blending UI/UX design expertise with robust, secure backend systems.",
  keywords: [
    "Full Stack Developer",
    "MERN Stack Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript Developer",
    "Node.js Developer",
    "React Native Developer",
    "SaaS Development",
    "Admin Dashboard Development",
    "Scalable Web Applications",
    "AI-Generated Code Cleanup",
    "Code Refactoring Specialist",
    "Production Hardening",
    "Performance Optimization",
    "Workflow Automation",
    "API Integrations",
    "Webhooks Integration",
    "Make Automation",
    "n8n Automation",
    "CMS Development",
    "WordPress Developer",
    "Shopify Developer",
    "PostgreSQL",
    "MongoDB",
    "Prisma ORM",
    "Database Architecture",
    "Secure API Development",
    "UI/UX Design",
    "Product Design",
    "Responsive Web Design"
  ],
  authors: [
    {
      name: "Samuel Afolabi",
      url: "https://samuel-afo.vercel.app",
    },
  ],
  creator: "Samuel Afolabi",
  publisher: "Samuel Afolabi",

  alternates: {
    canonical: "https://samuel-afo.vercel.app",
    languages: {
      "en-GB": "Samuel Afolabi",
    },
  },

  // 🤖 ROBOTS
  robots: {
    index: true,
    follow: true,
    nocache: false,
    // noarchive: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://samuel-afo.vercel.app",
    siteName: "Samuel Afolabi Portfolio",
    title: "Samuel Afolabi | Full Stack Developer Portfolio | SaaS, Automation & AI Code Refactoring",
    description: "Full Stack Developer with 8+ years building scalable, user-focused web and mobile apps blending UI/UX design expertise with robust, secure backend systems.",
    images: [
      // {
      //   url: "https://sionwealth.com/Portfolio-Website-Screenshot.png",
      //   width: 1853,
      //   height: 948,
      // },
      {
        url: "https://samuel-afo.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2F3d-compute.14f0e97f.png&w=1080&q=75",
        width: 140,
        height: 140,
        alt: "Hero Image",
        type: "png",
      },
    ],
  },

  category: "Technology, Mobile Development, Web Development, Mobile Application Development",
  applicationName: "Samuel Afolabi Portfolio",
  referrer: "origin-when-cross-origin",
  metadataBase: new URL("https://samuel-afo.vercel.app"),
};

export default function Home() {
  return (
    <div>
      <Header/>
      <Hero/>
      <Projects/>
      <Tape/>
      <Testimonials/>
      <AboutMe/>
      <Contact/>
      <Footer/>
      <BackToTop />
    </div>
  );
};