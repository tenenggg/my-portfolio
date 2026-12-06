/**
 * skills.js
 * ---------
 * Technical skills rendered as hexagonal badges grouped by category.
 * Adding one object here automatically renders it in the matching category
 * (or creates a new category group if the category name is new).
 *
 * Fields:
 *   name     – display label shown beneath the hexagon
 *   icon     – React component from react-icons
 *   category – category heading
 *   color    – optional brand hex color for the icon
 */
import {
  SiJavascript,
  SiHtml5,
  SiCss,
  SiReact,
  SiNodedotjs,
  SiTailwindcss,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiGit,
  SiGithub,
  SiVite,
  SiCplusplus,
  SiExpress,
  SiSupabase,
  SiTinkercad,
  SiPostman,
  SiArduino,
  SiDotnet,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";

export const skills = [
  // Languages
  { name: "JavaScript", icon: SiJavascript, category: "Languages", color: "#E5B80B" },
  { name: "HTML5", icon: SiHtml5, category: "Languages", color: "#E34F26" },
  { name: "CSS3", icon: SiCss, category: "Languages", color: "#1572B6" },
  { name: "C++", icon: SiCplusplus, category: "Languages", color: "#00599C" },
  { name: "C#", icon: TbBrandCSharp, category: "Languages", color: "#512BD4" },

  // Frameworks & Libraries
  { name: "React", icon: SiReact, category: "Frameworks & Libraries", color: "#0891B2" },
  { name: "Node.js", icon: SiNodedotjs, category: "Frameworks & Libraries", color: "#339933" },
  { name: "Tailwind", icon: SiTailwindcss, category: "Frameworks & Libraries", color: "#06B6D4" },
  { name: "Vite", icon: SiVite, category: "Frameworks & Libraries", color: "#646CFF" },
  { name: "Express", icon: SiExpress, category: "Frameworks & Libraries", color: "#1F2937" },
  { name: ".NET", icon: SiDotnet, category: "Frameworks & Libraries", color: "#512BD4" },

  // Databases
  { name: "MySQL", icon: SiMysql, category: "Databases", color: "#4479A1" },
  { name: "PostgreSQL", icon: SiPostgresql, category: "Databases", color: "#336791" },
  { name: "MongoDB", icon: SiMongodb, category: "Databases", color: "#47A248" },
  { name: "Supabase", icon: SiSupabase, category: "Databases", color: "#2EA870" },

  // Tools & Platforms
  { name: "Git", icon: SiGit, category: "Tools & Platforms", color: "#F05032" },
  { name: "GitHub", icon: SiGithub, category: "Tools & Platforms", color: "#181717" },
  { name: "Tinkercad", icon: SiTinkercad, category: "Tools & Platforms", color: "#E56B24" },
  { name: "Postman", icon: SiPostman, category: "Tools & Platforms", color: "#FF6C37" },
  { name: "Arduino", icon: SiArduino, category: "Tools & Platforms", color: "#00979D" },
];
