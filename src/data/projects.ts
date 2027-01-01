export type ProjectCategory = 'Full-Stack Web' | 'Mobile' | 'Backend & APIs' | 'E-Commerce'

export interface Project {
  id: string
  repoName: string
  title: string
  url: string
  category: ProjectCategory
  featured: boolean
  description: string
  highlights: string[]
  tech: string[]
}

export const PROFILE = {
  name: 'Ken',
  monogram: 'K',
  handle: 'ken-paps',
  role: 'Full-Stack Engineer, Mobile & Backend Developer',
  location: 'Nairobi, Kenya (Open to Remote & Hybrid)',
  availability: 'Open to Software Engineering Roles',
  bio: 'I build production-style web platforms, cross-platform mobile apps, and tested REST APIs—combining clean UI architecture, role-based access control, and relational data modeling with Prisma and MySQL.',
  email: 'knbirru@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ken-birru',
  github: 'https://github.com/ken-paps',
}

export const PROJECTS: Project[] = [
  {
    id: 'property-management-portal',
    repoName: 'property-management-portal',
    title: 'Property Management Portal',
    url: 'https://github.com/ken-paps/property-management-portal',
    category: 'Full-Stack Web',
    featured: true,
    description: 'Full-stack Real Estate & Property Management Portal built with Next.js (App Router), TypeScript, Tailwind CSS (Light/Dark Mode), Prisma ORM, and MySQL—featuring public property listings and role-based workflows.',
    highlights: ['Public property discovery and listing views', 'Role-based access workflows with Prisma ORM and MySQL', 'Responsive Tailwind CSS interface with Light/Dark mode'],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma', 'MySQL'],
  },
  {
    id: 'ride-delivery-tracker',
    repoName: 'ride-delivery-tracker',
    title: 'Ride & Delivery Driver Tracker',
    url: 'https://github.com/ken-paps/ride-delivery-tracker',
    category: 'Mobile',
    featured: false,
    description: 'Full-stack On-Demand Ride & Delivery / Driver Tracker with fare estimation, built with Express, TypeScript, Prisma, MySQL, and React Native (Expo Go).',
    highlights: ['Real-time driver and delivery tracking with fare estimation', 'Cross-platform mobile client built with React Native (Expo Go)', 'Typed Express + Prisma + MySQL backend API'],
    tech: ['React Native', 'Expo', 'Express', 'TypeScript', 'Prisma', 'MySQL'],
  },
  {
    id: 'job-board',
    repoName: 'job-board',
    title: 'Job Board & Applicant Tracking System',
    url: 'https://github.com/ken-paps/job-board',
    category: 'Full-Stack Web',
    featured: false,
    description: 'Full-stack Job Board & Applicant Tracking System (ATS) built with Next.js App Router, TypeScript, Tailwind CSS (Light/Dark mode), Prisma ORM, and MySQL. Includes JWT cookie auth and role-based dashboards.',
    highlights: ['JWT cookie authentication and role-based ATS dashboards', 'End-to-end Next.js App Router + TypeScript architecture', 'Relational schema modeling with Prisma ORM and MySQL'],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma', 'MySQL', 'JWT'],
  },
  {
    id: 'food-delivery-app',
    repoName: 'food-delivery-app',
    title: 'Mobile Food Delivery App',
    url: 'https://github.com/ken-paps/food-delivery-app',
    category: 'Mobile',
    featured: false,
    description: 'A full-stack, mobile food delivery application built with React Native (Expo) and Express/Prisma/MySQL. Features JWT auth, global cart state, live order tracking, push notifications, and dark mode.',
    highlights: ['Global cart state, live order tracking, and push notifications', 'JWT authentication with Express, Prisma, and MySQL', 'Dark mode support in React Native (Expo)'],
    tech: ['React Native', 'Expo', 'Express', 'Prisma', 'MySQL', 'JWT'],
  },
  {
    id: 'express-bookmark-api',
    repoName: 'express-bookmark-api',
    title: 'Express Bookmark REST API',
    url: 'https://github.com/ken-paps/express-bookmark-api',
    category: 'Backend & APIs',
    featured: true,
    description: 'A production-style REST API for managing bookmarks. Features JWT auth with refresh tokens, role-based access control, full CRUD with pagination/search/tag filtering, and 44 automated tests.',
    highlights: ['44 automated tests covering auth, RBAC, and CRUD endpoints', 'JWT access + refresh token rotation and role-based access control', 'Pagination, search, and tag filtering'],
    tech: ['Express', 'JWT', 'RBAC', 'REST API', 'Tests'],
  },
  {
    id: 'slotflow',
    repoName: 'slotflow',
    title: 'SlotFlow — Appointment Booking Platform',
    url: 'https://github.com/ken-paps/slotflow',
    category: 'Full-Stack Web',
    featured: true,
    description: 'Full-stack appointment booking and scheduling platform built with a Go (Gin + GORM) & MySQL REST API (/backend) and React (Vite) + TypeScript + Tailwind CSS (/frontend). Features conflict-free time-slot generation, weekly availability rules, and a provider dashboard.',
    highlights: ['Go + Gin + GORM backend with transactional double-booking prevention and unit tests', 'Public 3-step booking flow (/book/:slug) calculating open slots from working hours', 'JWT-protected provider dashboard with KPI stats, bookings table, services CRUD, and weekly schedule editor'],
    tech: ['Go', 'React', 'TypeScript', 'Tailwind CSS', 'MySQL', 'JWT'],
  },
  {
    id: 'drive-ke',
    repoName: 'drive-ke',
    title: 'DriveKE — Car Marketplace & Dealership',
    url: 'https://github.com/ken-paps/drive-ke',
    category: 'Full-Stack Web',
    featured: false,
    description: 'Full-stack car marketplace and dealership web app built with Python (FastAPI + SQLAlchemy) & MySQL (/backend) and React (Vite) + TypeScript + Tailwind CSS (/frontend). Features multi-filter search, saved favorites, test-drive inquiries, and a seller dashboard.',
    highlights: ['FastAPI + SQLAlchemy REST API with MySQL, JWT auth, auto-generated /docs, and pytest tests', 'Multi-filter vehicle search (make, body type, fuel, transmission, year, price) with pagination', 'Buyer favorites, test-drive inquiry form, and protected seller dashboard with inventory CRUD'],
    tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'Tailwind CSS', 'MySQL'],
  },
  {
    id: 'online-store',
    repoName: 'online-store',
    title: 'Nairobi Threads — Online Clothing Store',
    url: 'https://github.com/ken-paps/online-store',
    category: 'Mobile',
    featured: true,
    description: 'Full-stack mobile online clothing store built with Laravel 12, Sanctum, and MySQL (/backend) paired with React Native (Expo Router) and TypeScript (/mobile). Features catalog filtering, wishlist, cart, and simulated M-Pesa checkout.',
    highlights: ['Editorial mobile storefront built with React Native (Expo Go) and Expo Router', 'Laravel 12 REST API with Sanctum auth, cart/wishlist sync, and transactional stock deduction', 'Product search, category filtering, size/color selection, and simulated M-Pesa checkout'],
    tech: ['React Native', 'Expo', 'TypeScript', 'Laravel', 'MySQL', 'Sanctum'],
  },
  {
    id: 'workout-log-api',
    repoName: 'workout-log-api',
    title: 'Workout & Fitness Log API',
    url: 'https://github.com/ken-paps/workout-log-api',
    category: 'Backend & APIs',
    featured: false,
    description: 'REST API for logging workouts, exercises, and sets with personal records and progress stats. Built with Laravel, Sanctum auth, MySQL, and automated Feature tests.',
    highlights: ['Sanctum Bearer token auth with ownership policies and Form Request validation', 'Seeded global exercise catalog plus custom user exercises and muscle-group filtering', 'Progress stats summary and personal-records endpoints backed by automated Feature tests'],
    tech: ['Laravel', 'PHP', 'MySQL', 'Sanctum', 'REST API', 'Tests'],
  },
  {
    id: 'school-management',
    repoName: 'school-management',
    title: 'School Management System',
    url: 'https://github.com/ken-paps/school-management',
    category: 'Full-Stack Web',
    featured: false,
    description: 'Full-stack school management system — Laravel 12 API + React 18 + Tailwind v4. Role-based (admin/teacher/student), grades, attendance, notices, and more.',
    highlights: ['Admin, teacher, and student role-based portals', 'Grades, attendance, and school notices management', 'Laravel 12 backend paired with React 18 and Tailwind v4'],
    tech: ['Laravel', 'React', 'Tailwind CSS', 'PHP'],
  },
  {
    id: 'helpdesk-ticketing-system',
    repoName: 'helpdesk-ticketing-system',
    title: 'Helpdesk Ticketing System',
    url: 'https://github.com/ken-paps/helpdesk-ticketing-system',
    category: 'Full-Stack Web',
    featured: false,
    description: 'A robust full-stack helpdesk platform for managing support tickets. Features role-based access control (Admin/Agent/User), ticket status tracking, and real-time messaging.',
    highlights: ['Multi-role RBAC for Admins, Agents, and Users', 'Ticket lifecycle status tracking and real-time messaging'],
    tech: ['RBAC', 'Real-Time', 'Full-Stack'],
  },
  {
    id: 'Multivendor-app',
    repoName: 'Multivendor-app',
    title: 'Multi-Vendor E-Commerce Platform',
    url: 'https://github.com/ken-paps/Multivendor-app',
    category: 'E-Commerce',
    featured: false,
    description: 'A multi-vendor e-commerce platform built with React.js and PHP. Allows multiple sellers to manage their own stores, inventory, and orders, while providing a unified shopping experience for customers.',
    highlights: ['Seller dashboards for store, inventory, and order management', 'Unified customer storefront built with React.js and PHP'],
    tech: ['React', 'PHP', 'E-Commerce'],
  },
  {
    id: 'Ecommerce-app-vue',
    repoName: 'Ecommerce-app-vue',
    title: 'Vue.js E-Commerce Storefront',
    url: 'https://github.com/ken-paps/Ecommerce-app-vue',
    category: 'E-Commerce',
    featured: false,
    description: 'A modern, responsive e-commerce storefront built with Vue.js. Features dynamic product filtering, a persistent shopping cart, and a seamless checkout UI.',
    highlights: ['Dynamic product filtering and persistent cart state', 'Responsive Vue.js storefront and checkout flow'],
    tech: ['Vue.js', 'E-Commerce'],
  },
]

export const TECH_GROUPS = [
  {
    title: 'Frontend & Web',
    items: ['Next.js (App Router)', 'React 18', 'Vue.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'Mobile',
    items: ['React Native', 'Expo / Expo Go', 'Push Notifications', 'Live Tracking'],
  },
  {
    title: 'Backend & Data',
    items: ['Go (Gin & GORM)', 'Express.js', 'Laravel 12 API', 'PHP', 'Prisma ORM', 'MySQL'],
  },
  {
    title: 'Auth & Quality',
    items: ['JWT & Refresh Tokens', 'RBAC', 'REST APIs', 'Automated Testing'],
  },
  {
    title: 'Backend & Data',
    items: ['Python (FastAPI)', 'Go (Gin & GORM)', 'Express.js', 'Laravel 12 API', 'PHP', 'Prisma ORM', 'MySQL'],
  },
]
