import type { PortfolioContent } from "@/lib/types";

export const defaultContent: PortfolioContent = {
  hero: {
    name: "Rizwan Malik",
    roles: ["Software Engineer", "React Developer"],
    image: "/images/profile_photo.webp",
    resumeUrl: "/resume/CV_main.pdf",
    intro:
      "I'm a React Web application developer with experience in building responsive and optimized web application using the latest technologies and practices in a remote environment for a year and a half and now on-site for half a year. I've worked on different kind of projects such as SPA's, landing pages, e-commerce while keeping the design as per provided by the UI/UX team.",
  },
  services: [
    {
      image: "/icons/Graphic_Design.webp",
      imageWhite: "/icons/Graphic_Design_White.webp",
      heading: "Web Development",
      description: "I can make modern websites using React, Next.js, Tailwind CSS, and Redux.",
    },
    {
      image: "/icons/Graphic_Design.webp",
      imageWhite: "/icons/Graphic_Design_White.webp",
      heading: "Website Customization",
      description: "I can customize and improve existing React and Next.js projects.",
    },
    {
      image: "/icons/Graphic_Design.webp",
      imageWhite: "/icons/Graphic_Design_White.webp",
      heading: "Maintenance & Deploy",
      description: "I can maintain, optimize, and deploy React or Next.js projects on Vercel.",
    },
    {
      image: "/icons/Graphic_Design.webp",
      imageWhite: "/icons/Graphic_Design_White.webp",
      heading: "UI/UX Designing",
      description: "I can support UI/UX design work and translate Figma screens into polished code.",
    },
  ],
  skills: [
    { name: "HTML / CSS / JavaScript / React", percentage: 75 },
    { name: "TypeScript", percentage: 50 },
    { name: "Tailwind CSS", percentage: 80 },
    { name: "GitHub", percentage: 50 },
    { name: "Node.js", percentage: 35 },
  ],
  experiences: [
    {
      company: "Poiesis Technologies",
      period: "Oct 2022 - Oct 2023",
      role: "Frontend Developer Intern",
      description:
        "Made SPA landing pages using HTML5 and CSS from Figma designs provided by the UI/UX team.",
    },
    {
      company: "BluComm Technologies",
      period: "May 2024 - Aug 2024",
      role: "MERN Stack Intern",
      description:
        "Built MERN stack projects using React, Tailwind CSS, custom hooks, Context API, Node, Express, and MongoDB.",
    },
    {
      company: "Poiesis Technologies",
      period: "Oct 2024 - Dec 2024",
      role: "React Web Developer",
      description:
        "Created frontend React projects with Tailwind CSS based on Figma designs from the UI/UX team.",
    },
    {
      company: "Envio By Vista",
      period: "Dec 2024 - Present",
      role: "Associate Software Engineer",
      description:
        "Debugging, maintaining, and creating modules for logistics software in React 17 and React-Native using Bootstrap and Redux.",
    },
  ],
  projects: [
    {
      image: "/images/e-commerce-app-1.webp",
      link: "https://e-commerce-app-1-frontend.vercel.app/",
      description: "A MERN stack e-commerce project with a working admin panel and backend.",
      gitLink: "https://github.com/malikrizwan177/E-Commerce-App-1",
    },
    {
      image: "/images/event-app.webp",
      link: "https://event-booking-app-omega.vercel.app/",
      description: "A frontend TypeScript project integrated with a Firebase backend.",
      gitLink: "https://github.com/malikrizwan177/Event-app",
    },
    {
      image: "/images/resume_4.webp",
      link: "https://resume-4-swart.vercel.app/",
      description: "The previous resume made with Vite, React, Tailwind CSS, and JavaScript.",
      gitLink: "https://github.com/malikrizwan177/Resume_4",
    },
    {
      image: "/images/resume_3.webp",
      link: "https://resume-3-six.vercel.app/",
      description: "A Vite, React, and Tailwind CSS resume with lazy loading optimizations.",
      gitLink: "https://github.com/malikrizwan177/Resume_3",
    },
    {
      image: "/images/harryphoto.webp",
      link: "https://harry-photo-frontend.vercel.app/",
      description: "A client MERN stack project from my second internship using Tailwind CSS.",
      gitLink: "https://github.com/malikrizwan177/Harry_Photo",
    },
    {
      image: "/images/bluecomm.webp",
      link: "https://blucomtechnologies.com/",
      description: "An official MERN stack website for BluComm Technologies.",
      gitLink: "blucomm",
    },
    {
      image: "/images/resume_antDesign.webp",
      link: "https://resume-lovat-eta.vercel.app/",
      description: "My first resume website built with React, custom CSS, and Ant Design.",
      gitLink: "https://github.com/malikrizwan177/Resume",
    },
    {
      image: "/images/brainwave.webp",
      link: "https://brainwave-theta-ten.vercel.app/",
      description: "An AI-themed frontend website built with React and Tailwind CSS.",
      gitLink: "https://github.com/malikrizwan177/Brainwave",
    },
    {
      image: "/images/resume_2.webp",
      link: "https://resume-2-two.vercel.app/",
      description:
        "A resume project built with React, Three.js, Framer Motion, and Tailwind CSS.",
      gitLink: "https://github.com/malikrizwan177/Resume2",
    },
  ],
  testimonials: [
    {
      rating: 5,
      review:
        "During his tenure with us, he exhibited a remarkable aptitude for front-end website development and consistently demonstrated a strong work ethic, dedication, and a keen interest in enhancing his skills in this field.",
      image: "/icons/profile.webp",
      name: "Umar Wazir",
      position: "CEO",
      company: "Poiesis Tech",
    },
    {
      rating: 5,
      review:
        "Rizwan really brought my vision to life with a stunning, user-friendly design that captures my brand perfectly. His attention to detail and quick responses made the whole process a breeze.",
      image: "/icons/profile.webp",
      name: "Ahsan Abbasi",
      position: "Manager",
      company: "Haveli One",
    },
    {
      rating: 5,
      review:
        "During the internship, he honed his technical skills, showed a collaborative spirit, and made significant contributions to our projects.",
      image: "/icons/profile.webp",
      name: "Ashfaq Ahmed",
      position: "Manager",
      company: "BluComm Tech",
    },
    {
      rating: 5,
      review:
        "Rizwan showed leadership and determination while delivering complete and optimized web pages. His abilities will bring value to any company.",
      image: "/icons/profile.webp",
      name: "Sajid Ali",
      position: "Web Developer",
      company: "Poiesis Tech",
    },
    {
      rating: 5,
      review:
        "All of my Figma designs were translated perfectly into React. He understood the tasks and provided feedback that helped me improve the designs.",
      image: "/icons/profile.webp",
      name: "Amna Gufran",
      position: "UI/UX Designer",
      company: "Poiesis Tech",
    },
    {
      rating: 5,
      review:
        "Working with Rizwan on React projects has been consistently positive. He approaches every task with focus and a problem-solving mindset.",
      image: "/icons/profile.webp",
      name: "Abdullah Siddiqui",
      position: "React Developer",
      company: "Envio by Vista",
    },
    {
      rating: 5,
      review:
        "He handled changing requirements with ease, communicated progress clearly, and always kept quality at the forefront.",
      image: "/icons/profile.webp",
      name: "Muzafar Shah",
      position: "Project Manager",
      company: "Envio by Vista",
    },
    {
      rating: 5,
      review:
        "Rizwan's expertise in React stood out in every project. His code was clean, scalable, and easy to maintain.",
      image: "/icons/profile.webp",
      name: "Hassaan Raheel",
      position: "React Developer",
      company: "Envio by Vista",
    },
    {
      rating: 5,
      review:
        "He quickly understands project needs, offers valuable input, and delivers high-quality results that exceed expectations.",
      image: "/icons/profile.webp",
      name: "Aqeel Ahmed",
      position: "CEO",
      company: "Envio by Vista",
    },
  ],
  contact: {
    email: "malik.rizwan1777@gmail.com",
    phone: "+92 313 1579396",
    linkedin: "https://www.linkedin.com/in/rizwan-malik-281888283/",
    github: "https://github.com/malikrizwan177",
    summary:
      "Let's connect and build eye-catching websites together using modern technologies such as React, Next.js, and Tailwind CSS.",
  },
};
