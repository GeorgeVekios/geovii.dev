import type { Education, Experience } from "@/types";

export const experience: Experience[] = [
  {
    company: "Department of War",
    team: "Chief Digital and Artificial Intelligence Office (CDAO)",
    role: "Member of Technical Staff",
    start: "Aug 2026",
    end: "Present",
    bullets: [
      "Build AI-first, mission-oriented software to solve complex problems at organizational scale.",
      "Apply AI-native engineering practices to deliver modern digital capabilities across one of the largest organizations in the world.",
    ],
  },
  {
    company: "RSM US LLP",
    role: "Technical Consultant",
    focus: "Modern Work",
    start: "Oct 2025",
    end: "Jul 2026",
    bullets: [
      "Integrated Microsoft 365 solutions, specializing in SharePoint migrations, Power Automate, and Power Apps.",
      "Applied Microsoft Copilot to optimize workflows and guided clients through practical Copilot adoption.",
    ],
  },
  {
    company: "RSM US LLP",
    role: "Technical Consultant Intern",
    focus: "Content",
    start: "Jun 2024",
    end: "Aug 2024",
    bullets: [
      "Built custom Power Platform and Azure solutions, reducing manual data transfer errors by 70% using PowerShell and Power Automate.",
      "Led migrations from on-premises systems to SharePoint and Azure, improving scalability and agility by 50%.",
    ],
  },
  {
    company: "RSM US LLP",
    role: "Technical Consultant Intern",
    focus: "Collaboration & Voice",
    start: "Jun 2023",
    end: "Aug 2023",
    bullets: [
      "Developed Microsoft Teams and SharePoint adoption roadmaps and training, increasing user adoption by 60%.",
      "Resolved complex Teams implementation issues with an 80% troubleshooting resolution rate.",
    ],
  },
  {
    company: "Lebanon School District",
    role: "Technology Associate",
    start: "Jun 2022",
    end: "Aug 2022",
    bullets: [
      "Prepared 1,000+ devices for deployment and wrote custom Bash scripts that cut inventory assignment time by 70%.",
      "Upgraded district network cabling and verified endpoint connectivity for 1+ gigabit speeds.",
    ],
  },
];

export const education: Education = {
  school: "Temple University",
  degree: "B.S. Information Science & Technology",
  end: "Dec 2025",
  location: "Philadelphia, PA",
  notes: ["Certificate in Computer Security and Digital Forensics", "Dean’s List 2025"],
};
