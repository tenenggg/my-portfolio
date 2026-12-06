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
      "Support IT operations across 150+ endpoints through recurring site visits, troubleshooting hardware and network issues and replacing components including RAM, power supplies, and storage.",
      "Diagnose client-server connectivity issues using command-line tools and monitor endpoint security through Kaspersky.",
      "Perform Ghost-based operating system deployment and data migration to standardize workstation configurations.",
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
