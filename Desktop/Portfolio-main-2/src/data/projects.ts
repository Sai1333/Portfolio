import { Project } from '../types/project';
import mediCoreImage from "../assets/medicore.png";
import dietImage from "../assets/diet.png";
import drowsyImage from "../assets/drowsy.png";


export const projects: Project[] = [
  {
    title: "Digital Dietician.AI",
    description:
      "An AI-powered culinary assistant that generates personalized recipes based on ingredients, cuisine, and calorie preferences. Built with FastAPI, Next.js, and Ollama LLM (Llama 3.2 8B), it delivers structured, JSON-based outputs with macros, cooking instructions, and dynamic cuisine adaptation. Deployed with a modern cloud backend for scalability and real-time generation.",
    tech: ["FastAPI", "Next.js", "Ollama LLM", "Cloud DB"],
    imageUrl: dietImage,
    repoLink: "https://github.com/Sai1333/ai-digital-dietician"
  },
  {
    title: "MediCore – Cloud database",
    description:
      "Cloud-based management of patient records, doctor schedules, and billing with real-time updates and strong security. Real-time hospital management system using AWS and Firebase for instant updates to appointments, records, and billing. Designed scalable cloud databases and secure, role-based interfaces to optimize access control and streamline workflows",
    tech: ["Python", "Flask", "Firebase", "AWS"],
    imageUrl:mediCoreImage,
    repoLink: "https://github.com/Sai1333/Medicore-cloud"
  },

  {
    title: "Vigil Eye – Drowsiness Detection",
    description:
      "Developed an intelligent real-time drowsiness detection system using OpenCV and Haar cascades, enabling accurate behavioral modeling for fatigue recognition. Implemented facial recognition algorithms to detect drowsiness patterns, reducing potential risks of accidents.",
    tech: ["Python", "OpenCV", "Machine Learning"],
    imageUrl:drowsyImage,
    repoLink: "https://github.com/Sai1333/Vigil-eye.git"
  },

  {
    title: "Portfolio Website",
    description:
      "Crafted a sleek, fully responsive portfolio website to showcase my projects, skills, and achievements with dynamic animations and a modern user experience. Leveraged React.js and Tailwind CSS for fast performance, intuitive navigation, and seamless contact integration with real-time validation and SEO optimization.",
    tech: ["React.js", "Type Script", "Java Script", "Netlify"],
    imageUrl:
      "https://1stwebdesigner.com/wp-content/uploads/2017/09/02-adham-dannaway-portfolio-ux.jpg",
    repoLink: "https://github.com/Sai1333/Portfolio.git"
  }
];
