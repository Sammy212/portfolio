import testimonialAvatar1 from "@/assets/images/testimonial-ava-1.jpg";
import testimonialAvatar2 from "@/assets/images/testimonial-ava-2.jpg";
import testimonialAvatar3 from "@/assets/images/testimonial-ava-3.jpg";
import testimonialAvatar4 from "@/assets/images/testimonial-ava-4.jpg";
import testimonialAvatar5 from "@/assets/images/testimonial-ava-5.jpg";

import ShopLux from "@/assets/images/shoplux.png";
import SlashPoint from "@/assets/images/slashpoint.png";
import TheUnforsaken from "@/assets/images/theunforsaken.png";
import Calendly from "@/assets/images/calendly.png";
import FizziSoda from "@/assets/images/fizzi-soda.png";

import CalendlyIcon from "@/assets/icons/Calendly-icon.png";
import Postgress from "@/assets/icons/postgress.png";
import Prisma from "@/assets/icons/prisma.png";
import FireBase from "@/assets/icons/firebase.png";
import AWS from "@/assets/icons/aws1.png";
import Neon from "@/assets/icons/neon.png";
import Laravel from "@/assets/icons/laravel.png";
import Nodejs from "@/assets/icons/node-js.png";
import Flutter from "@/assets/icons/flutter-logo.png";
import Next from "@/assets/icons/next-js.png";
import NextAuth from "@/assets/icons/nextauth.png";
import Tailwind from "@/assets/icons/tailwind.png";
import Nylas from "@/assets/icons/nylas.png";
import TypeScript from "@/assets/icons/typescript.png";
import JavaScript from "@/assets/icons/javascript.png";
import SupaBase from "@/assets/icons/supabase.png";
import Zod from "@/assets/icons/zod.png";
import KindeAuth from "@/assets/icons/kinde-logo.png";
import ShadCN from "@/assets/icons/Shadcn.png";
import Stripe from "@/assets/icons/stripe.png";
import Paystack from "@/assets/icons/paystack.png";
import Upstash from "@/assets/icons/upstash.png";
import UploadThing from "@/assets/icons/uploadthing-icon.png";
import ReactIcon from "@/assets/icons/react.png";

import Zustand from "@/assets/icons/zustand.png";
import GSAP from "@/assets/icons/gsap.png";
import ThreeJs from "@/assets/icons/threejs.png";
import Prismic from "@/assets/icons/prismic-logo.png";


import { RiNextjsFill } from "react-icons/ri";
import { VscVscode } from "react-icons/vsc";
import { LuNotebookPen } from "react-icons/lu";
import { TbBrandRedux } from "react-icons/tb";
import { FaNodeJs } from "react-icons/fa";
import { IoLogoFirebase } from "react-icons/io5";
import { DiRedis } from "react-icons/di";
import { 
  FaReact,
  FaHtml5,
  FaSquareGithub,
  FaCss3,
  FaFigma, 
  FaGithub, 
  FaLinkedin, 
  FaSquareXTwitter, 
  FaInstagram, 
  FaFacebook,
  FaDocker
} from "react-icons/fa6";
import { 
  SiJavascript,
  SiAdobe,
  SiVite,
  SiMongodb,
  SiPrisma,
  SiJest,
  SiPostman,
  SiEslint,
} from "react-icons/si";


export const footerLinks = [
  {
    LinkItem: "Github",
    href: "https://github.com/Sammy212",
    icon: FaGithub,
  },
  {
    LinkItem: "LinkeIn",
    href: "https://www.linkedin.com/in/samuel-afo/",
    icon: FaLinkedin,
  },
  {
    LinkItem: "X",
    href: "https://x.com/datadocs_ng",
    icon: FaSquareXTwitter,
  },
  {
    LinkItem: "Instgram",
    href: "https://www.instagram.com/sammyafo/",
    icon: FaInstagram,
  },
  {
    LinkItem: "Facebook",
    href: "https://www.facebook.com/sammy.afo",
    icon: FaFacebook,
  },
]

// Tool Stack data
export const techStack = [
  {
    tool: "React",
    icon: FaReact,
  },
  {
    tool: "JavaScript",
    icon: SiJavascript,
  },
  {
    tool: "Github",
    icon: FaSquareGithub,
  },
  {
    tool: "HTML5",
    icon: FaHtml5,
  },
  {
    tool: "Docler",
    icon: FaDocker,
  },
  {
    tool: "CSS3",
    icon: FaCss3,
  },
  {
    tool: "Nextjs",
    icon: RiNextjsFill,
  },
  {
    tool: "Vite",
    icon: SiVite,
  },
  {
    tool: "Redux",
    icon: TbBrandRedux,
  },
  {
    tool: "Nodejs",
    icon: FaNodeJs,
  },
  {
    tool: "MongoDB",
    icon: SiMongodb,
  },
  {
    tool: "Firebase",
    icon: IoLogoFirebase,
  },
  {
    tool: "Prisma",
    icon: SiPrisma,
  },
  {
    tool: "Jest",
    icon: SiJest,
  },
  {
    tool: "EsLint",
    icon: SiEslint,
  },
  {
    tool: "Redis",
    icon: DiRedis,
  },
]


// Tools
export const tools = [
  {
    tool: "Vs Code",
    image: VscVscode,
    left: "45%",
    top: "30%",
  },
  {
    tool: "Note and Pen",
    image: LuNotebookPen,
    left: "5%",
    top: "5%",
  },
  {
    tool: "Figma",
    image: FaFigma,
    left: "5%",
    top: "30%",
  },
  {
    tool: "GitHub",
    image: FaGithub,
    left: "61%",
    top: "5%",
  },
  {
    tool: "Postman",
    image: SiPostman,
    left: "11%",
    top: "55%",
  },
  {
    tool: "Adobe Suite",
    image: SiAdobe,
    left: "46%",
    top: "52%",
  },
]


// Projects Data
export const myProjects = [
  {title: "A Calendly Replica",
    id: 3,
    company: "Calendly",
    year: "2024",
    description: "A replica of Calendly built with Next 14, Nylas, Prisma, Postgres, Tailwind, Shadcn, Auth, Supabase",
    techStacks: [
      {
        title: "Next 14",
        icon: Next,
      },
      {
        title: "Nylas",
        icon: Nylas,
      },
      {
        title: "Prisma",
        icon: Prisma,
      },
      {
        title: "NextAuth",
        icon: NextAuth,
      },
      {
        title: "Zod",
        icon: Zod,
      },
      {
        title: "Tailwind",
        icon: Tailwind,
      },
      {
        title: "TypeScript",
        icon: TypeScript,
      },
      {
        title: "SupaBase",
        icon: SupaBase,
      },
      {
        title: "Shadcn",
        icon: ShadCN,
      },
    ],
    link: "https://calendly-theta.vercel.app/",
    githubLink: "https://github.com/Sammy212/calendly",
    image: Calendly,
  },
  {title: "shopLux Fullstack Development Project",
    id: 2,
    company: "shopLux",
    year: "2024",
    description: "Build a fullstack ecommerce web application using Next, Tailwind, Prisma, Redis, Neon, Stripe to accept payment and zod for form validation ",
    techStacks: [
      {
        title: "Next 14",
        icon: Next,
      },
      {
        title: "Prisma",
        icon: Prisma,
      },
      {
        title: "Neon",
        icon: Neon,
      },
      {
        title: "Kinde Auth",
        icon: KindeAuth,
      },
      {
        title: "Tailwind",
        icon: Tailwind,
      },
      {
        title: "Stripe",
        icon: Stripe,
      },
      {
        title: "TypeScript",
        icon: TypeScript,
      },
      {
        title: "Upstash - Redis",
        icon: Upstash,
      },
      {
        title: "Zod",
        icon: Zod,
      },
      {
        title: "UploadThing",
        icon: UploadThing,
      },
      {
        title: "Shadcn",
        icon: ShadCN,
      },
    ],
    link: "https://shoplux-next.vercel.app/",
    githubLink: "https://github.com/Sammy212/shoplux-next",
    image: ShopLux,
  },
  {title: "Fizzi Soda Landing Page",
    id: 5,
    company: "Fizzi",
    year: "2025",
    description: "Fictious Soda (FIZZI) Brand's eCommerce Landing Page",
    techStacks: [
      {
        title: "Next 14",
        icon: Next,
      },
      {
        title: "React",
        icon: ReactIcon,
      },
      {
        title: "Prismic",
        icon: Prismic,
      },
      {
        title: "TypeScript",
        icon: TypeScript,
      },
      {
        title: "Tailwind",
        icon: Tailwind,
      },
      {
        title: "Threejs",
        icon: ThreeJs,
      },
      {
        title: "GSAP",
        icon: GSAP,
      },
      {
        title: "Zustand",
        icon: Zustand,
      },
    ],
    link: "https://fizzi-beta.vercel.app/",
    githubLink: "https://github.com/Sammy212/fizzi-soda",
    image: FizziSoda,
  },
  {title: "TheUnforsaken House Website Redesign",
    id: 1,
    company: "TheUnforsaken House",
    year: "2024",
    description: "Redesigned a clinical psychology website in React, enhancing user experience, brand identity, and client engagement. As Product Manager and Lead Developer, I led a team to craft a welcoming, accessible interface with improved navigation and a new logo.",
    techStacks: [
      {
        title: "React",
        icon: ReactIcon,
      },
      {
        title: "Nodejs",
        icon: Nodejs,
      },
      {
        title: "SupaBase",
        icon: SupaBase,
      },
      {
        title: "Prisma",
        icon: Prisma,
      },
      {
        title: "Kinde Auth",
        icon: KindeAuth,
      },
      {
        title: "Calendly",
        icon: CalendlyIcon,
      },
      {
        title: "Paystack",
        icon: Paystack,
      },
      {
        title: "JavaScript",
        icon: JavaScript,
      },
      {
        title: "Zod",
        icon: Zod,
      },
    ],
    link: "https://theunforsaken.org",
    githubLink: "https://github.com/Sammy212/private-repo",
    image: TheUnforsaken,
  },
  // {title: "SlashPoint Web and Mobile App Development",
  //   id: 4,
  //   company: "SlashPoint",
  //   year: "2023",
  //   description: "Build a fullstack ecommerce web and mobile application using React, Flutter, Laravel, Firebase for realtime data mutations, Paystack to accept payment",
  //   techStacks: [
  //     {
  //       title: "React",
  //       icon: ReactIcon,
  //     },
  //     {
  //       title: "FireBase",
  //       icon: FireBase,
  //     },
  //     {
  //       title: "Amazon Web Services",
  //       icon: AWS,
  //     },
  //     {
  //       title: "Flutter",
  //       icon: Flutter,
  //     },
  //     {
  //       title: "Nodejs",
  //       icon: Nodejs,
  //     },
  //     {
  //       title: "Laravel",
  //       icon: Laravel,
  //     },
  //     {
  //       title: "Paystack",
  //       icon: Paystack,
  //     },
  //   ],
  //   link: "https://slashp.datadocs.com.ng/",
  //   githubLink: "https://github.com/Sammy212/private-repo",
  //   image: SlashPoint,
  // },
];


// Strengths data
export const myStrengths = [
  "Communicative",
  "Active Listener",
  "Creativity",
  "Scrupulous",
  "Versatility",
  "Trustworthiness",
  "Punctuality",
  "Detail-oriented",
  "Logical thinking",
  "Results driven",
  "Teamwork",
  "Project management",
  "Time management",
]


// testimonials data
export const testimonials = [
  {
    name: "Patience O.",
    position: "Marketing Manager",
    company: "TechStartups",
    text: "Working with Sam was a great experience. His experience and expertise in Next made my ecommerce website both beautiful and functional. He maintained clear communication throughout, providing regular updates and listening to feedback. The project was delivered on time and ran smoothly without issues. Sam is a true professional and a skilled developer, and I look forward to collaborating again.",
    avatar: testimonialAvatar1,
  },
  {
    name: "Ifiok Etim",
    position: "Founder | CEO",
    company: "ShopTv Nigeria",
    text: "Great solution providers. The team is always available to provide support.",
    avatar: testimonialAvatar2,
  },
  {
    name: "Monsour Adeboye",
    position: "CEO",
    company: "Mashy Integrated Concepts",
    text: "Sam's ability to create seamless user experiences is unmatched. Our website has seen a significant increase in conversions since launching the new design. We couldn't be happier.",
    avatar: testimonialAvatar3,
  },
  {
    name: "Kolade Fadayomi",
    position: "CEO",
    company: "TheUnit Homes",
    text: "Sam is a true frontend wizard. He took our complex product and transformed it into an intuitive and engaging user interface. We're already seeing positive feedback from our customers.",
    avatar: testimonialAvatar4,
  },
  {
    name: "Adetunji Aiku",
    position: "Principal Partner",
    company: "Turris Fortissima Limited",
    text: "Sam's work on our website has been nothing short of exceptional. He's a talented developer who is also a great communicator. We highly recommend him.",
    avatar: testimonialAvatar5,
  },
  // {
  //   name: "Opeyemi Aiku",
  //   position: "Principal Partner",
  //   company: "Sion Wealth",
  //   text: "I had the pleasure of working with Samuel on a website redesign project, and I couldn't be more pleased with the experience. From start to finish, Samuel demonstrated professionalism, creativity, and a high level of expertise. He was not only responsive and proactive but also made collaboration seamless. \n\n Samuel truly understood the project's vision and brought it to life with a sleek, modern design that aligned perfectly with our premium market positioning. The website is visually appealing, with an intuitive navigation structure and interactive sections that exceeded expectations. \n\n What stood out the most was Samuel's excellent communication. He was quick to respond to my feedback and offered insightful suggestions, ensuring the final product was exactly what I had envisioned. Working with him was a smooth and enjoyable process, and I would highly recommend him to anyone seeking a skilled and reliable web designer.",
  //   avatar: testimonialAvatar1,
  // },
];

