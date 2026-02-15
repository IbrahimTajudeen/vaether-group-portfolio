export interface CraftItem {
  icon: string;
  text: string;
  note: string;
}

export interface JourneyItem {
  year: number;
  title: string;
  note: string;
}

export interface SkillItem {
  title: string;
  note: string;
  progress: number;
}

export interface HobbyItem {
  icon: string;
  text: string;
}

export interface StatItem {
  text: string;
  amount: string;
  symbol: string;
}

export interface TestimonialItem {
  name: string;
  position: string;
  text: string;
  stars: number;
  image?: string;
}

export interface SkillsSection {
  caption: string;
  skill_set: SkillItem[];
}

export interface AboutData {
  name: string;
  nickname: string;
  image: string;
  punch_line: string;
  full_intro: string;
  goal: string;
  craft: CraftItem[];
  journey: JourneyItem[];
  skills: SkillsSection;
  hobby: HobbyItem[];
  stats: StatItem[];
  testmonial_caption: string;
  testimonials: TestimonialItem[];
  image_stack: string[];
}


const aboutData = {
  name: "Ibrahim Tajudeen",
  nickname: "Code Lux",
  image: "/img/profile/profile-square.jpg",
  socials: [
    {
      icon: "bi bi-twitter-x",
      link: "a.link",
      text: "a Text",
    },
  ],
  punch_line: "Crafting tomorrow with every line of code.",
  full_intro: `a full-stack developer and tech innovator. I build scalable, secure, and creative digital solutions — from web apps and backend systems to custom tools like KalmScript. I turn ideas into impactful, high-performance software.`,
  goal: `My goal is simple: To build powerful solutions, learn continuously, and create technology that truly matters`,
  craft: [
    {
      icon: "bi bi-code-slash",
      text: "UI/UX Design",
      note: "Crafting intuitive and engaging user interfaces for seamless digital experiences.",
    },
    {
      icon: "bi bi-server",
      text: "Backend Development",
      note: "Building robust and scalable server-side applications to power modern web experiences.",
    },
    {
      icon: "bi bi-hammer",
      text: "Compiler Design",
      note: "Designing efficient compilers to translate high-level code into optimized machine instructions.",
    },
    {
      icon: "bi bi-phone",
      text: "Mobile Development",
      note: "Creating responsive and user-friendly mobile applications for iOS and Android platforms.",
    },
    {
      icon: "bi bi-window",
      text: "Desktop Applications",
      note: "Developing cross-platform desktop applications with seamless performance and user experience.",
    },
    {
      icon: "bi bi-diagram-3",
      text: "DevOps",
      note: "Implementing CI/CD pipelines and automating deployments for seamless software delivery.",
    },
    {
      icon: "bi bi-shield-lock",
      text: "API Development",
      note: "Designing secure and scalable APIs to enable seamless integration and data exchange.",
    },
    {
      icon: "bi bi-cloud",
      text: "Cloud Computing",
      note: "Leveraging cloud platforms to build scalable and resilient applications.",
    },
  ],
  journey: [
    {
      year: 2020,
      title: "Diploma in Programming",
      note: "Completed a diploma in programming, laying the foundation for my software development journey.",
    },
    {
      year: 2021,
      title: "Freelance Developer",
      note: "Started working as a freelance developer, gaining practical experience and building a diverse portfolio.",
    },
    {
      year: 2022,
      title: "Open Source Contributor",
      note: "Contributed to various open-source projects, collaborating with developers worldwide and enhancing my coding skills.",
    },
    {
      year: 2023,
      title: "Junior Backend Developer at Zas Resources",
      note: "Joined Zas Resources as a Junior Backend Developer, working on building and maintaining web applications.",
    },
    {
      year: 2023,
      title: "Full-Stack Developer at TechNova",
      note: "Transitioned to TechNova as a Full-Stack Developer, taking on more responsibilities and working on end-to-end solutions.",
    },
    {
      year: 2024,
      title: "Lead Backend",
      note: "Took on the role of Lead Backend Developer for a major project, overseeing architecture and implementation.",
    },
    {
      year: 2025,
      title: "Internship at StoneTech",
      note: "Completed an internship at StoneTech Solutions, contributing to real-world projects and honing my skills.",
    },
    {
      year: 2025,
      title: "Scorche Pay",
      note: "Joined Scorche Pay as a Senior Backend Developer, working on payment processing systems and enhancing my expertise in fintech solutions.",
    },
  ],
  skills: {
    caption:
      "My skillset is where creativity meets engineering. From frontend experiences to backend architecture. I build solutions that are smart, scalable, and secure",
    skill_set: [
      {
        title: "Full-Stack Development",
        note: "Building end-to-end applications with clean architecture and scalable systems.",
        progress: 90,
      },
      {
        title: "Web Development(HTML, CSS, Bootstrap, JavaScript)",
        note: "Crafting responsive, modern, and visually appealing interfaces.",
        progress: 85,
      },
      {
        title: "Backend Development(Node.js, Express, NestJS, C#)",
        note: "Designing and implementing robust backend systems and APIs.",
        progress: 80,
      },
      {
        title: "Database Management(MongoDB, SQL Server)",
        note: "Efficient data modeling, querying, and optimization for performance.",
        progress: 75,
      },
      {
        title: "Mobile Development(Xamarin, .NET MAUI)",
        note: "Creating cross-platform mobile applications with native performance.",
        progress: 70,
      },
      {
        title: "EF Core & LINQ",
        note: "Leveraging Entity Framework Core and LINQ for efficient data access and manipulation in .NET applications.",
        progress: 85,
      },
      {
        title: "Compiler Design & Development",
        note: "Creating custom programming languages, lexers, parsers, ASTs, and sandbox systems.",
        progress: 70,
      },
      {
        title: "ASP.NET Core(Blazor, MVC, Razor Pages)",
        note: "Building dynamic web applications and APIs using ASP.NET Core framework.",
        progress: 75,
      },
      {
        title: "System Architecture & Software Design",
        note: "Designing scalable, maintainable, and efficient software systems using best practices and design patterns.",
        progress: 80,
      },
      {
        title: "Auth & Security (JWT, bcryptjs)",
        note: "Implementing secure authentication mechanisms and protecting applications from vulnerabilities.",
        progress: 85,
      },
    ],
  },
  hobby: [
    {
      icon: "bi bi-magic",
      text: "Minimalism",
    },
    {
      icon: "bi bi-code-slash",
      text: "Code",
    },
    { icon: "bi bi-book", text: "Reading" },
    {
      icon: "bi bi-geo-alt",
      text: "Travel",
    },
    {
      icon: "bi bi-brush",
      text: "Sketching",
    },
  ],
  stats: [
    {
      text: "Statisfied Clients",
      amount: "100",
      symbol: "%",
    },
    {
      text: "Projects Completed",
      amount: "20",
      symbol: "+",
    },
    {
      text: "Years of Experience",
      amount: (new Date().getFullYear() - 2019).toString(),
      symbol: "+",
    },
  ],
  testmonial_caption:
    "The impact of my work, told by those who’ve experienced it.",
  testimonials: [
    {
      name: "Dr. Bode Awofeso Olatunde",
      position: "Hospital Administrator",
      text: "Ibrahim delivered our entire Hospital Management System exactly the way we envisioned it. The multi-branch structure, security levels, and user roles were implemented flawlessly. Reliable, fast, and extremely professional.",
      stars: 5,
      image: "/img/person/person-m-9.webp",
    },
    {
      name: "Grace Okon",
      position: "Product Manager, PayFlex Services",
      text: "Our VAS and airtime billing platform became 10x more efficient after Ibrahim rebuilt it. The API integrations, virtual account system, and security features were top-notch. He’s one of the best developers we’ve worked with.",
      stars: 5,
      image: "",
    },
    {
      name: "Samuel Adeyemi,",
      position: "CEO, SafeBuild Constructions",
      text: `The website Ibrahim built for our company exceeded expectations. Clean UI, fast loading, mobile-friendly, and professionally designed. He communicates well and delivers on time.`,
      stars: 5,
      image: "",
    },
    {
      name: "Fatimah Lawal",
      position: "Lead Engineer, NexaTech",
      text: `Ibrahim created a secure backend API for our internal tools, and it has been running flawlessly. His understanding of NestJS, authentication, and architecture is outstanding. Highly recommended.`,
      stars: 5,
      image: "",
    },
    {
      name: "Micheal Johnson",
      position: "Operations Manager, Vortex Systems",
      text: `We approached Ibrahim to build a custom software solution, and he went beyond the requirements. His creativity, problem-solving skills, and attention to detail made the project a huge success. A true full-stack professional.`,
      stars: 5,
      image: "",
    },
  ],
  image_stack: [
    "/img/person/person-m-2.webp",
    "/img/person/person-m-2.webp",
    "/img/person/person-m-2.webp",
    "/img/person/person-m-2.webp",
  ],
};

export default aboutData;