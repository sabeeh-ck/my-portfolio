import type { Project } from '../types'

export const projects: Project[] = [
    // {
    //     id: 1,
    //     title: 'My Personal Portfolio',
    //     tagline: '',
    //     description:
    //         'My own portfolio website showcasing projects, skills and design sense. Built with React, Tailwind CSS & Vite.',
    //     startDate: '2025-12',
    //     endDate: '2026-01',
    //     type: 'personal',
    //     techStack: ['react', 'tailwindcss', 'vite'],
    //     image: '',
    //     liveUrl: '#',
    //     repoUrl: 'https://github.com/sabeeh-ck/my-portfolio',
    //     status: 'done',
    //     order: 99,
    //     oneLine:
    //         'My own portfolio website showcasing projects, skills and design sense. Built with React, Tailwind CSS & Vite.',
    // },
    {
        id: 2,
        title: 'toj-menshub.in',
        tagline: 'Menswear E-commerce Website',
        description:
            "A responsive menswear shop website with product listings and filters. Admins can manage products and upload image via Firebase and Cloudinary. Customers can place orders directly through shop's WhatsApp link, creating a smooth shopping experience.",
        startDate: '2025-11',
        type: 'freelance',
        techStack: ['react', 'reactrouter', 'firebase', 'cloudinary'],
        image: '',
        liveUrl: 'https://toj-menshub-demo.vercel.app',
        status: 'wip',
        order: 4,
        oneLine:
            'A responsive menswear e-commerce website with searchable product listings, filters, Firebase and Cloudinary-powered product management, and WhatsApp-based ordering.',
    },
    {
        id: 3,
        title: 'Early Warning',
        tagline: 'Animal Detection and Detterence System',
        description:
            'An integrated web and vision-based system for early detection of wild animals near forest zones. This project aims to assist forest departments by improving wildlife monitoring, reducing human-animal conflict, and speeding up response times.',
        startDate: '2025-03',
        type: 'academic',
        techStack: ['django', 'python', 'mysql'],
        image: '',
        repoUrl: 'https://github.com/sabeeh-ck/Early_warning',
        status: 'done',
        order: 50,
        oneLine:
            'An animal detection and deterrence system with Django and Python that classifies 12+ wildlife species in surveillance footage and provides a dashboard for reviewing alerts and managing incident reports.',
    },
    {
        id: 3,
        title: 'MeetSlot',
        tagline: 'Meeting Room Booking Web App',
        description:
            'Internal web application that allows company staffs to book meeting rooms, view availability in real time and prevent double bookings.',
        startDate: '2026-02',
        endDate: '2026-07',
        type: 'academic',
        techStack: ['react', 'tailwindcss', 'express', 'mongodb'],
        image: '',
        liveUrl: 'https://meetslot-ck.vercel.app',
        repoUrl: 'https://github.com/sabeeh-ck/MeetSlot',
        status: 'done',
        order: 2,
        oneLine:
            'An internal meeting room booking app that helps company staff view real-time availability and prevent double bookings',
    },
    {
        id: 4,
        title: 'MarkIt',
        tagline: 'Smart Bookmark App',
        description:
            'A simple personal bookmark manager built with Next.js and Supabase. Users can log in with Google, save bookmarks, and see updates in real-time across tabs. All bookmarks are private per user.',
        startDate: '2026-02',
        type: 'academic',
        techStack: ['nextjs', 'react', 'tailwindcss', 'supabase'],
        image: '',
        liveUrl: 'https://smart-bookmark-app-demo-ck.vercel.app',
        repoUrl: 'https://github.com/sabeeh-ck/MeetSlot',
        status: 'done',
        order: 5,
        oneLine:
            'A personal bookmark manager using Next.js and Supabase that supports Google login, private bookmarks, and real-time updates across tabs.',
    },
]
