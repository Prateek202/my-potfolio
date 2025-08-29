import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  ExternalLink,
  Download,
  Menu,
  X,
  ArrowRight,
  CheckCircle,
  MapPin,
  Award,
  Code2,
  Brush,
  Database,
  Rocket
} from "lucide-react";

const PROFILE = {
  name: "Prateek Thakur",
  role: "Freelance Web Developer",
  tagline: "I build fast, beautiful and accessible web apps.",
  location: "Raipur, India",
  email: "rapr.prateekthakur@gmail.com",
  //phone: "+91-9XXXXXXXXX",
  github: "https://github.com/prateek202",
  linkedin: "https://www.linkedin.com/in/prateekthakur12/",
  resumeUrl: "/resume.pdf",
  //whatsapp: "https://wa.me/91XXXXXXXXXX"
};

const SKILLS = [
  { name: "React", level: 90 },
  { name: "TypeScript", level: 80 },
  { name: "Node.js", level: 80 },
  { name: "Express", level: 70 },
  { name: "MongoDB", level: 70 },
  { name: "Tailwind CSS", level: 85 },
  { name: "REST / API", level: 80 },
  { name: "SQL", level: 65 }
];

const SERVICES = [
  {
    icon: <Code2 className="w-6 h-6" />,
    title: "Custom Web Apps",
    desc: "End‑to‑end React apps with clean architecture and strong performance."
  },
  {
    icon: <Brush className="w-6 h-6" />,
    title: "UI Engineering",
    desc: "Pixel‑perfect, responsive UI with Tailwind and accessible components."
  },
  {
    icon: <Database className="w-6 h-6" />,
    title: "Backend & APIs",
    desc: "Node/Express APIs, auth, and data modeling with MongoDB or SQL."
  },
  // {
  //   icon: <Rocket className="w-6 h-6" />,
  //   title: "Deploy & Scale",
  //   desc: "CI/CD and cloud deployment on Vercel/Netlify with analytics."
  // }
];

const PROJECTS = [
  {
    title: "Student Complaint Portal",
    tags: ["React", "Tailwind", "Node.js"],
    description: "A website created in react with a clean UI and backend.",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=1200&auto=format&fit=crop",
    live: "https://example.com",
    repo: "https://github.com/Prateek202/student-complain-portal"
  },
  {
    title: "Project Two – E‑commerce Store",
    tags: ["Next.js", "Stripe", "MongoDB"],
    description: "Full‑stack store with product search, cart, checkout and admin dashboard.",
    image: "https://images.unsplash.com/photo-1515169067865-5387ec356754?q=80&w=1200&auto=format&fit=crop",
    live: "https://example.com",
    repo: "https://github.com/yourhandle/project-two"
  },
  {
    title: "Project Three – Portfolio Generator",
    tags: ["Vite", "Framer Motion"],
    description: "CLI + template that scaffolds a responsive portfolio in seconds.",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop",
    live: "https://example.com",
    repo: "https://github.com/yourhandle/project-three"
  }
];

const TESTIMONIALS = [
  {
    quote: "Prateek delivered ahead of schedule and the code quality was excellent.",
    author: "Anita Sharma",
    role: "Product Manager, FinTech Co."
  },
  {
    quote: "Great communication and superb UI. Our conversion rate jumped 32%.",
    author: "Rahul Verma",
    role: "Founder, ShopSmart"
  }
];

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" }
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 inset-x-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/60 border-b border-gray-200">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <a href="#home" className="font-bold text-lg">{PROFILE.name}</a>
        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} className="text-gray-700 hover:text-gray-900">{l.label}</a>
          ))}
          <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-2xl shadow hover:shadow-md">
            <Mail className="w-4 h-4" /> Hire Me
          </a>
        </div>
        <button className="md:hidden p-2 rounded-xl border border-gray-300" onClick={() => setOpen(v => !v)} aria-label="Toggle menu">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden px-4 pb-4 space-y-2">
          {NAV_LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)} className="block px-3 py-2 rounded-xl hover:bg-gray-100">{l.label}</a>
          ))}
          <a href={`mailto:${PROFILE.email}`} className="block px-3 py-2 rounded-xl bg-gray-900 text-white" onClick={() => setOpen(false)}>Hire Me</a>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" className="pt-28 md:pt-32 bg-gradient-to-b from-white to-gray-50">
      <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="inline-flex items-center gap-2 text-sm px-3 py-1 rounded-full bg-gray-200/60 w-fit"><CheckCircle className="w-4 h-4" /> Available for freelance work</p>
          <h1 className="mt-4 text-4xl md:text-6xl font-extrabold tracking-tight">{PROFILE.role}</h1>
          <p className="mt-4 text-lg text-gray-600 max-w-prose">{PROFILE.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gray-900 text-white shadow hover:shadow-lg">View Projects <ArrowRight className="w-4 h-4" /></a>
            <a href={PROFILE.resumeUrl} className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border border-gray-300 hover:bg-gray-100" download><Download className="w-4 h-4" /> Download Resume</a>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-gray-600">
            <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4" />{PROFILE.location}</span>
            <a href={PROFILE.github} className="inline-flex items-center gap-2 hover:text-gray-900"><Github className="w-4 h-4" />GitHub</a>
            <a href={PROFILE.linkedin} className="inline-flex items-center gap-2 hover:text-gray-900"><Linkedin className="w-4 h-4" />LinkedIn</a>
          </div>
        </motion.div>
       <motion.div 
  initial={{ opacity: 0, scale: 0.95 }} 
  animate={{ opacity: 1, scale: 1 }} 
  transition={{ duration: 0.6, delay: 0.1 }} 
  className="relative flex justify-center"
>
  {/* Circular Profile Image */}
  <img 
    src="profile-pic.png" 
    alt="Portrait" 
    className="w-40 h-40 md:w-56 md:h-56 object-cover rounded-full shadow-2xl border-4 border-white"
  />

  {/* Badge */}
  <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow p-3 hidden md:flex items-center gap-2">
    <Award className="w-6 h-6" />
    <div>
      {/* <p className="font-semibold">3+ Years</p>
      <p className="text-sm text-gray-600">Professional Experience</p> */}
    </div>
  </div>
</motion.div>

      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      {eyebrow && (<p className="text-sm font-medium tracking-wider uppercase text-gray-500">{eyebrow}</p>)}
      <h2 className="mt-2 text-3xl md:text-4xl font-extrabold">{title}</h2>
      {subtitle && <p className="mt-3 text-gray-600">{subtitle}</p>}
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle eyebrow="About" title="A bit about me" subtitle="I craft performant interfaces and robust APIs with a focus on DX and UX." />
        <div className="mt-10 grid md:grid-cols-2 gap-8 items-start">
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-lg leading-8 text-gray-700">
            I'm a full‑stack developer specializing in React and modern JavaScript. I enjoy turning complex problems into simple, beautiful, and intuitive designs. When I'm not coding, I mentor students and create bite‑sized CS content.
          </motion.p>
          <motion.ul variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-4">
            {["Clean, maintainable code with strong reviews","Mobile‑first, accessible UI components","API design, data modeling, and auth","Testing, CI/CD, and performance tuning"].map((pt) => (
              <motion.li key={pt} variants={item} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 mt-1 text-gray-900" />
                <span className="text-gray-700">{pt}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle eyebrow="Skills" title="Tech I work with" subtitle="Constantly learning, always shipping." />
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          {SKILLS.map((s) => (
            <div key={s.name} className="p-5 rounded-2xl bg-white shadow">
              <div className="flex items-center justify-between">
                <p className="font-semibold">{s.name}</p>
                <p className="text-sm text-gray-500">{s.level}%</p>
              </div>
              <div className="mt-3 h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-gray-900" style={{ width: `${s.level}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle eyebrow="Services" title="How I can help" subtitle="Flexible engagement: fixed‑scope or monthly retainer." />
        <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((srv) => (
            <motion.div key={srv.title} variants={item} className="p-6 rounded-2xl bg-gray-50 border border-gray-200 hover:shadow-md">
              <div className="w-12 h-12 rounded-2xl bg-white shadow flex items-center justify-center mb-4">{srv.icon}</div>
              <h3 className="font-semibold text-lg">{srv.title}</h3>
              <p className="mt-2 text-gray-600 text-sm">{srv.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle eyebrow="Work" title="Selected projects" subtitle="A few things I've built recently." />
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p) => (
            <motion.article key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="group bg-white rounded-2xl shadow hover:shadow-xl overflow-hidden border border-gray-100">
              <div className="relative">
                <img src={p.image} alt={p.title} className="h-48 w-full object-cover" />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-lg">{p.title}</h3>
                <p className="mt-2 text-gray-600 text-sm min-h-[48px]">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">{p.tags.map((t) => (<span key={t} className="text-xs px-2 py-1 rounded-full bg-gray-100 border border-gray-200">{t}</span>))}</div>
                <div className="mt-4 flex items-center gap-3">
                  <a href={p.live} className="inline-flex items-center gap-2 text-sm font-medium hover:underline">Live <ExternalLink className="w-4 h-4" /></a>
                  <a href={p.repo} className="inline-flex items-center gap-2 text-sm font-medium hover:underline">Code <Github className="w-4 h-4" /></a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle eyebrow="Testimonials" title="What clients say" subtitle="Results and relationships that last." />
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t) => (
            <blockquote key={t.author} className="p-6 bg-gray-50 rounded-2xl border border-gray-200">
              <p className="text-lg">“{t.quote}”</p>
              <footer className="mt-4 text-sm text-gray-600">— {t.author}, {t.role}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle eyebrow="Contact" title="Let's build something great" subtitle="Tell me about your project – scope, timeline, and goals." />
        <div className="mt-10 grid lg:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm">
            <h3 className="font-semibold">Reach me</h3>
            <ul className="mt-4 space-y-3 text-gray-700">
              <li className="flex items-center gap-2"><Mail className="w-4 h-4" /><a className="hover:underline" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4" /><a className="hover:underline" href={`tel:${PROFILE.phone}`}>{PROFILE.phone}</a></li>
              {PROFILE.whatsapp && (<li className="flex items-center gap-2"><ArrowRight className="w-4 h-4" /><a className="hover:underline" href={PROFILE.whatsapp}>WhatsApp</a></li>)}
              <li className="flex items-center gap-2"><Github className="w-4 h-4" /><a className="hover:underline" href={PROFILE.github}>GitHub</a></li>
              <li className="flex items-center gap-2"><Linkedin className="w-4 h-4" /><a className="hover:underline" href={PROFILE.linkedin}>LinkedIn</a></li>
            </ul>
            <a href={PROFILE.resumeUrl} download className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-gray-900 text-white shadow hover:shadow-md"><Download className="w-4 h-4" /> Resume</a>
          </div>
          <form className="lg:col-span-2 p-6 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-4" action={`mailto:${PROFILE.email}`} method="GET">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">Your name</label>
                <input name="subject" required className="w-full px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm mb-1">Your email</label>
                <input name="email" type="email" required className="w-full px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300" placeholder="john@example.com" />
              </div>
            </div>
            <div>
              <label className="block text-sm mb-1">Message</label>
              <textarea name="body" rows={5} required className="w-full px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300" placeholder="Tell me about your project..." />
            </div>
            <button type="submit" className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gray-900 text-white shadow hover:shadow-lg">Send <ArrowRight className="w-4 h-4" /></button>
            <p className="text-xs text-gray-500">* This form opens your email app. For a backend‑powered form, connect Formspree, Web3Forms, or your own API.</p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-10 bg-white border-t border-gray-200">
      <div className="mx-auto max-w-6xl px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-600">© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
        <div className="flex items-center gap-4 text-gray-600">
          <a href={PROFILE.github} className="hover:text-gray-900"><Github className="w-5 h-5" /></a>
          <a href={PROFILE.linkedin} className="hover:text-gray-900"><Linkedin className="w-5 h-5" /></a>
          <a href={`mailto:${PROFILE.email}`} className="hover:text-gray-900"><Mail className="w-5 h-5" /></a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="font-sans text-gray-900 scroll-smooth">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Services />
      <Projects />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
