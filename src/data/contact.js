/**
 * contact.js
 * ----------
 * Single source of truth for social & contact links used in Contact and Footer.
 */
import { FiMail, FiPhone, FiLinkedin, FiGithub } from "react-icons/fi";
import linkedinSvg from "../assets/figma/social-linkedin.svg";
import whatsappSvg from "../assets/figma/social-whatsapp.svg";
import gmailSvg from "../assets/figma/social-gmail.svg";
import githubSvg from "../assets/figma/social-github.svg";

export const GITHUB_HANDLE = "tenenggg";
export const GITHUB_URL = "https://github.com/tenenggg";

export const contactLinks = [
  {
    id: "email",
    label: "imamyunos7@email.com",
    shortLabel: "Email",
    href: "mailto:imamyunos7@email.com",
    icon: FiMail,
    footerIcon: gmailSvg,
    ariaLabel: "Send an email to imamyunos7@email.com",
  },
  {
    id: "phone",
    label: "+60 13-303 1378",
    shortLabel: "Phone",
    href: "tel:+60133031378",
    icon: FiPhone,
    footerIcon: whatsappSvg,
    ariaLabel: "Call or message +60 13-303 1378",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    shortLabel: "LinkedIn",
    href: "https://www.linkedin.com/in/imamyunos",
    icon: FiLinkedin,
    footerIcon: linkedinSvg,
    ariaLabel: "Visit LinkedIn profile",
  },
  {
    id: "github",
    label: "GitHub",
    shortLabel: "GitHub",
    href: GITHUB_URL,
    icon: FiGithub,
    footerIcon: githubSvg,
    ariaLabel: "Visit GitHub profile",
  },
];
