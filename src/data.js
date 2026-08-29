export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
]

export const hero = {
  name: "Alex Rivera",
  role: "Frontend Developer — Neobrutalism Enthusiast",
  headline: "Hello — I'm",
  sub: "I build bold, playful web experiences with React, Tailwind and a touch of neobrutalism. Based in Jakarta, crafting colorful interfaces that stick.",
  image: "/profile.jpg",
  cv: "/cv.pdf",
  socials: [
    { name: "GitHub", url: "https://github.com", icon: "github" },
    { name: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
    { name: "Instagram", url: "https://instagram.com", icon: "instagram" },
    { name: "Email", url: "mailto:hello@example.com", icon: "mail" },
  ],
}

export const about = {
  bio: [
    "I'm a frontend developer obsessed with turning wild ideas into high-contrast, joyful interfaces. I love thick borders, hard shadows, and animations that make you smile — all without sacrificing usability.",
    "When I'm not pushing pixels, you'll find me exploring Three.js experiments, tweaking design systems, or hunting the perfect yellow. I believe good design is bold, honest and a little bit fun.",
  ],
  stats: [
    { label: "Years Coding", value: "4+", bg: "#7BF1A8" },
    { label: "Projects Shipped", value: "28+", bg: "#FFDE59" },
    { label: "Happy Clients", value: "15+", bg: "#FF82AC" },
  ],
  facts: ["Based in Jakarta, Indonesia", "Loves neobrutalism & playful motion", "Coffee + code = happiness"],
}

export const skillGroups = [
  { title: "Frontend", bg: "#FFDE59", items: [{ name: "React", icon: "Atom", bg: "#FFDE59" }, { name: "Tailwind CSS", icon: "Palette", bg: "#7BF1A8" }, { name: "TypeScript", icon: "Code2", bg: "#6EC1FF" }, { name: "Framer Motion", icon: "Sparkles", bg: "#FF82AC" }, { name: "Next.js", icon: "Layers", bg: "#B8A9FF" }] },
  { title: "Backend", bg: "#7BF1A8", items: [{ name: "Node.js", icon: "Server", bg: "#FF9F45" }, { name: "Python", icon: "Terminal", bg: "#FF9F45" }, { name: "PostgreSQL", icon: "Database", bg: "#6EC1FF" }, { name: "D3.js", icon: "BarChart3", bg: "#FFDE59" }] },
  { title: "Tools", bg: "#B8A9FF", items: [{ name: "Figma", icon: "Figma", bg: "#FF6B6B" }, { name: "Three.js", icon: "Box", bg: "#7BF1A8" }, { name: "Git", icon: "GitBranch", bg: "#FFDE59" }, { name: "Vite", icon: "Zap", bg: "#B8A9FF" }] },
]
// keep legacy flat for fallback
export const skills = skillGroups.flatMap((g) => g.items)

export const projects = [
  {
    id: 1,
    title: "E-Commerce Dashboard",
    image: "/project1.jpg",
    description: "Admin dashboard with real-time charts, order management and inventory — built with React, Tailwind and Recharts.",
    tags: ["React", "Tailwind", "Recharts"],
    links: { demo: "#", github: "#" },
    accent: "#FFDE59",
  },
  {
    id: 2,
    title: "Museum Explorer Three.js",
    image: "/project2.jpg",
    description: "Interactive 3D museum navigation with custom shaders, lighting and first-person controls using Three.js.",
    tags: ["Three.js", "Vite", "GLSL"],
    links: { demo: "#", github: "#" },
    accent: "#7BF1A8",
  },
  {
    id: 3,
    title: "Laundry POS System",
    image: "/project3.jpg",
    description: "Point-of-sale for laundry service — transactions, receipts, customer history and daily reports in one bold UI.",
    tags: ["React", "Node.js", "PostgreSQL"],
    links: { demo: "#", github: "#" },
    accent: "#FF82AC",
  },
  {
    id: 4,
    title: "DBD Spread Prediction",
    image: "/project4.jpg",
    description: "Data visualization dashboard predicting dengue spread with map layers, time slider and predictive modeling.",
    tags: ["D3.js", "Python", "Leaflet"],
    links: { demo: "#", github: "#" },
    accent: "#6EC1FF",
  },
]

export const contact = {
  email: "hello@example.com",
  headline: "Let's Work Together",
  sub: "Have a wild idea? I love turning bold concepts into colorful, usable products. Drop a line — I'll get back within 24h.",
  socials: [
    { name: "GitHub", url: "https://github.com", icon: "Github" },
    { name: "LinkedIn", url: "https://linkedin.com", icon: "Linkedin" },
    { name: "Instagram", url: "https://instagram.com", icon: "Instagram" },
    { name: "Email", url: "mailto:hello@example.com", icon: "Mail" },
  ],
}
