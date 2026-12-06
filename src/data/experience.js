/**
 * experience.js
 * -------------
 * Work experience & current role entries rendered in the About section.
 * Add a new object to this array to display a new role.
 *
 * Fields:
 *   id          – unique key
 *   group       – section card label (e.g. "Current Role", "Work Experience ( Fresh Graduate )")
 *   role        – job title & organization
 *   date        – timeframe
 *   highlights  – array of responsibility / achievement strings
 */
export const experience = [
  {
    id: "exp-current",
    group: "Current Role",
    role: "Protege IT Executive — Rangkaian Bekalan Sdn Bhd",
    date: "Apr 2026–Present",
    highlights: [
      "Maintain, troubleshoot, and repair 100+ PCs, laptops, servers, UPS units, printers, monitors, and TVs across biweekly site visits — component-level repairs, CLI network diagnostics, Kaspersky-based security monitoring, and OS deployment via Ghost imaging.",
      "Side project: building a Ticketing System proposal with React and Node.js.",
    ],
  },
  {
    id: "exp-internship",
    group: "Work Experience ( Fresh Graduate )",
    role: "Internship at Qaizer Consultancy — Administrative Support",
    date: "Sept–Dec 2025",
    highlights: [
      "Assisted in preparing project proposals, reports, and client presentations; managed office inventory; coordinated team meetings and appointments.",
    ],
  },
];
