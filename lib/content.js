export const SECTIONS = ["home", "about", "projects", "experience", "skills", "contact"];

export const content = {
  en: {
    nav: { about: "about", projects: "projects", experience: "experience", skills: "skills", contact: "contact" },
    hero: {
      hi: "Hi, I’m",
      role: "Software Developer",
      text: "I build intuitive and scalable web solutions, combining technical skills with a creative mindset.",
      work: "Explore my work",
      touch: "get in touch",
      scroll: "Scroll to explore",
    },
    about: {
      title: ["about", "me"],
      p1: "I’m a software developer with a background in Architecture and passion for creating functional and accessible digital experiences.",
      p2: "Currently pursuing a degree in Systems Analysis and Development, I’m always eager to learn, explore new technologies and grow in the tech field.",
      more: "More about my journey",
    },
    projects: {
      title: ["my", "projects"],
      text: "Here’s a selection of projects that showcase my skills.",
      all: "View all projects",
    },
    experience: {
      title: ["exper", "ience"],
      education: "Education",
    },
    skills: {
      title: "skills",
      text: "A mix of technical skills and soft skills to build meaningful solutions.",
      see: "See my skills",
      tabs: { tech: "Tech", tools: "Tools", soft: "Soft Skills" },
    },
    contact: {
      title: ["let’s build something great ", "together!"],
      text: "I’m open to new opportunities, collaborations and exciting projects.",
      cta: "get in touch",
      location: "Location",
    },
    footer: { rights: "All rights reserved.", top: "Back to top" },
  },
  pt: {
    nav: { about: "sobre", projects: "projetos", experience: "experiência", skills: "skills", contact: "contato" },
    hero: {
      hi: "Olá, eu sou",
      role: "Desenvolvedora de Software",
      text: "Construo soluções web intuitivas e escaláveis, unindo habilidades técnicas e mentalidade criativa.",
      work: "Ver meus trabalhos",
      touch: "fale comigo",
      scroll: "Role para explorar",
    },
    about: {
      title: ["sobre", "mim"],
      p1: "Sou desenvolvedora de software com formação em Arquitetura e paixão por criar experiências digitais funcionais e acessíveis.",
      p2: "Atualmente cursando Análise e Desenvolvimento de Sistemas, estou sempre disposta a aprender, explorar novas tecnologias e crescer na área.",
      more: "Mais sobre minha jornada",
    },
    projects: {
      title: ["meus", "projetos"],
      text: "Uma seleção de projetos que mostram minhas habilidades.",
      all: "Ver todos os projetos",
    },
    experience: {
      title: ["experi", "ência"],
      education: "Formação",
    },
    skills: {
      title: "skills",
      text: "Uma mistura de habilidades técnicas e comportamentais para construir soluções com significado.",
      see: "Ver minhas skills",
      tabs: { tech: "Tech", tools: "Ferramentas", soft: "Soft Skills" },
    },
    contact: {
      title: ["vamos construir algo incrível ", "juntos!"],
      text: "Estou aberta a novas oportunidades, parcerias e projetos empolgantes.",
      cta: "fale comigo",
      location: "Localização",
    },
    footer: { rights: "Todos os direitos reservados.", top: "Voltar ao topo" },
  },
};

// Language-neutral data — edit freely
export const experience = {
  en: [
    { role: "Content Creator - Focus on AI", where: "Sticky", date: "09/2025 - 08/2026", text: "Created digital content, tested and analyzed AI tools and performed QA activities." },
    { role: "Development and Support Intern", where: "MGA", date: "05/2025 - 10/2025", text: "Provided technical support and developed web solutions." },
    { role: "Au Pair", where: "Cultural Care", date: "11/2022 - 08/2024", text: "International experience in New York, USA." },
  ],
  pt: [
    { role: "Criadora de Conteúdo - Foco em IA", where: "Sticky", date: "09/2025 - 08/2026", text: "Criação de conteúdo digital, testes e análise de ferramentas de IA e atividades de QA." },
    { role: "Estagiária de Desenvolvimento e Suporte", where: "MGA", date: "05/2025 - 10/2025", text: "Suporte técnico e desenvolvimento de soluções web." },
    { role: "Au Pair", where: "Cultural Care", date: "11/2022 - 08/2024", text: "Experiência internacional em Nova York, EUA." },
  ],
};

export const education = {
  en: [
    { name: "System Analysis and Development", date: "2024 - ongoing" },
    { name: "Architecture and Urbanism", date: "2016 - 2020" },
  ],
  pt: [
    { name: "Análise e Desenvolvimento de Sistemas", date: "2024 - em andamento" },
    { name: "Arquitetura e Urbanismo", date: "2016 - 2020" },
  ],
};

// Put screenshots in /public/projects and reference as "/projects/name.png"
export const projects = {
  en: [
    { title: "moovy", text: "Moovy is a personal project designed for logging and rating movies watched by the user", image: "/projects/moovy.png", link: "https://github.com/" },
    { title: "project two", text: "Short description of your second project.", image: "", link: "https://github.com/" },
    { title: "project three", text: "Short description of your third project.", image: "", link: "https://github.com/" },
  ],
  pt: [
    { title: "moovy", text: "Moovy é um projeto pessoal para registrar e avaliar os filmes assistidos pelo usuário", image: "/projects/moovy.png", link: "https://github.com/" },
    { title: "projeto dois", text: "Breve descrição do seu segundo projeto.", image: "", link: "https://github.com/" },
    { title: "projeto três", text: "Breve descrição do seu terceiro projeto.", image: "", link: "https://github.com/" },
  ],
};

export const contact = {
  email: "jessiesousavi@gmail.com",
  whatsapp: "+55 61 99172-7126",
  location: "Brasília - DF, Brazil",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/in/",
};
