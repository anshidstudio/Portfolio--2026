// FILE PURPOSE: Central sample content for profile details, navigation, social links, stats, skills, projects, education, experience, and publications.
import { Award, CheckCircle2, Code2, Users, type LucideIcon } from 'lucide-react'
import {
  SiCss3,
  SiExpress,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiRender,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import type { Project } from '@/types/project'
import type { SkillGroup } from '@/types/skill'

// Everything you need to personalise lives in this file.

export const profile = {
  name: 'MUHAMMED ANSHID P',
  role: 'Full Stack Developer',
  intro:
    "I build modern web applications that are fast, responsive, and user-friendly. I enjoy turning ideas into functional digital experiences using React, Next.js, Node.js, Express.js, and MongoDB.",
  about:
    "I'm a passionate Full Stack Developer and Computer Science graduate with hands-on experience in MERN Stack development. I enjoy building responsive websites, developing REST APIs, and creating efficient backend systems. I'm always eager to learn new technologies, improve my skills, and develop solutions that make a difference.",
  photo: '/me.png',
  available: true,
  email: 'anshidmuhd007@gmail.com',
  phone: '+91-9746361483',
  location: 'Malappuram,Kerala',
}

export const links = {
  cv: '/resume.pdf',
  github: 'https://github.com/your-username',
  linkedin: 'https://www.linkedin.com/in/your-username',
  x: 'https://x.com/your-username',
  instagram: 'https://instagram.com/@your-username',
}

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Skills', href: '/skills' },
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'Contact', href: '/contact' },
]

export const stats: { value: string; label: string; Icon: LucideIcon; tone: string }[] = [
  { value: '1+', label: 'Years Experience', Icon: Code2, tone: 'bg-accent/15 text-accent-soft' },
  { value: '6+', label: 'Projects Completed', Icon: CheckCircle2, tone: 'bg-emerald-400/10 text-emerald-300' },
  { value: '10+', label: 'Happy Clients', Icon: Users, tone: 'bg-amber-400/10 text-amber-300' },
  { value: '10+', label: 'Technologies', Icon: Award, tone: 'bg-pink-400/10 text-pink-300' },
]

export const skillGroups: SkillGroup[] = [
  {
    label: 'Frontend',
    items: [
      { name: 'HTML', Icon: SiHtml5, color: '#e34f26' },
      { name: 'CSS', Icon: SiCss3, color: '#2965f1' },
      { name: 'JavaScript', Icon: SiJavascript, color: '#f7df1e' },
      { name: 'TypeScript', Icon: SiTypescript, color: '#3178c6' },
      { name: 'React.js', Icon: SiReact, color: '#61dafb' },
      { name: 'Next.js', Icon: SiNextdotjs, color: '#ffffff' },
      { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#38bdf8' },
    ],
  },
  {
    label: 'Backend',
    items: [
      { name: 'Node.js', Icon: SiNodedotjs, color: '#5fa04e' },
      { name: 'Express.js', Icon: SiExpress, color: '#ffffff' },
      { name: 'Python', Icon: SiPython, color: '#4b8bbe' },
    ],
  },
  {
    label: 'Database',
    items: [
      { name: 'MongoDB', Icon: SiMongodb, color: '#47a248' },
      { name: 'MySQL', Icon: SiMysql, color: '#4f8fb8' },
    ],
  },
  {
    label: 'Tools',
    items: [
      { name: 'GitHub', Icon: SiGithub, color: '#ffffff' },
      { name: 'VS Code', Icon: VscVscode, color: '#22a6f2' },
      { name: 'Postman', Icon: SiPostman, color: '#ff6c37' },
      { name: 'Vercel', Icon: SiVercel, color: '#ffffff' },
      { name: 'Render', Icon: SiRender, color: '#ffffff' },
    ],
  },
]

export const projects: Project[] = [
  {
    slug: 'e-cart',
    title: 'E-Cart - E-commerce Application',
    stack: 'MongoDB, Express.js, React.js, Node.js, Tailwind CSS',
    description:
      'A full-stack e-commerce application featuring product listings, user authentication, shopping cart functionality, and REST API integration.',
    image: '/projects/e-cart.png',
    demo: 'https://e-cart-ten-gamma.vercel.app/products',
    source: 'https://github.com/anshidstudio/E-CART',
  },
  {
    slug: 'expense-tracker',
    title: 'Expense Tracker',
    stack: 'MongoDB, Express.js, React.js, Node.js, Tailwind CSS',
    description:
      'An expense management application to add, view, delete, and track expenses with category-wise organization and total expense calculation.',
    image: '/projects/expenseTracker.png',
    demo: '#',
    source: 'https://github.com/anshidstudio/ExpenseTracker',
  },
  {
    slug: 'premiumpulse',
    title: 'PremiumPulse',
    stack: 'Python, Machine Learning',
    description:
      'An AI-driven life insurance premium prediction system that estimates personalized insurance costs based on individual risk profiles. Published research project in IJERT.',
    image: '',
    demo: '#',
    source: 'https://github.com/anshidstudio',
  },
  {
    slug: 'nutrivision',
    title: 'NutriVision',
    stack: 'Web Development, Nutrition Tracking',
    description:
      'A nutrition tracking application designed to calculate calories and key nutrients from recipes and monitor daily nutritional intake.',
    image: '',
    demo: '#',
    source: 'https://github.com/anshidstudio',
  },
]

export const education = [
  { degree: 'B.Tech', field: 'Computer Science and Engineering' },
  { degree: 'Diploma', field: 'Computer Science' },
  { degree: 'CMA Foundation', field: 'Cost and Management Accountancy' },
]

export const experience = [{ title: 'MERN Stack Intern', company: 'Zoople Technologies' }]

export const publications = [
  {
    title: 'PremiumPulse',
    type: 'Research paper',
    details: 'Published in IJERT · Volume 15, Issue 07 · July 2026',
  },
]