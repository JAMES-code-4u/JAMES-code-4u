/**
 * ┌──────────────────────────────────────────────┐
 * │  jayesh.js — résumé, compiled to JavaScript  │
 * └──────────────────────────────────────────────┘
 *
 *  Read it here, or run it:  $ node jayesh.js
 */

const jayesh = {
  name: "Jayesh Vaniyar",
  role: "Full-Stack Developer",
  location: "Ahmedabad, India",
  email: "jayeshvaniyar@gmail.com",
  linkedin: "https://www.linkedin.com/in/jayesh-vaniyar-63aa63195",
  github: "https://github.com/JAMES-code-4u",

  about:
    "A forward-thinking software developer specializing in AI-accelerated development, " +
    "full-stack engineering, and rapid product iteration. Adept at orchestrating advanced " +
    "AI tools to write, debug, and optimize robust codebases across modern stacks, including " +
    "Java, Node.js, and Express. Combines a strong understanding of core IT principles with " +
    "modern workflow automation to architect scalable RESTful APIs and manage dynamic data " +
    "layers using MongoDB. A natural problem-solver who views AI as a force multiplier for " +
    "high-performance React frontends and clean backend logic under tight deadlines.",

  skills: {
    languages: ["Java", "JavaScript", "Python (basics)"],
    frontend: ["React.js", "Next.js", "HTML5", "CSS3"],
    backend: ["Node.js", "Express.js", "REST APIs"],
    database: ["MongoDB", "NoSQL"],
    networking: ["Router & Exchange Config", "LAN/WAN", "CCTV", "Telecom Protocols"],
  },

  experience: [
    {
      role: "Software Engineer Trainee — Signal & Telecommunication",
      company: "Western Railway, Ministry of Railways (Govt. of India), Ahmedabad",
      period: "Jan 2025 – Apr 2025",
      highlights: [
        "Gained practical knowledge of the core components of railway telecommunication infrastructure at the DRM Office",
        "Analyzed the architecture and workflow of the Passenger Reservation System (PRS) and the Passenger Information & Announcement System",
        "Observed the configuration, operation, and maintenance of critical network hardware, including routers, exchanges, and CCTV systems",
        "Received training on the Control Communication System used for railway operations and coordination",
        "Assisted in understanding the diagnostic and repair processes for telecommunication equipment at the divisional Repair Center",
      ],
    },
  ],

  education: [
    {
      degree: "B.Tech in Computer Engineering",
      school: "Gandhinagar University",
      period: "2022 – 2026",
      score: "CGPA 9.2",
    },
  ],

  projects: [
    {
      name: "ChatVerse — Real-time Chat Application",
      repo: "https://github.com/JAMES-code-4u/chat_App",
      stack: ["Node.js", "React", "MongoDB", "JavaScript", "REST APIs", "WebSockets"],
      highlights: [
        "Built a real-time chat application allowing users to communicate instantly",
        "Leveraged WebSockets for live message transmission and a responsive React.js interface",
        "Integrated user registration and authentication for personalized chat experiences",
        "Features: real-time messaging, live chat and video, voice and video call recording, AI avatars, responsive UI",
      ],
    },
    {
      name: "The Doppelganger — Visual Web Archiving & Customization Sandbox",
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Puppeteer", "MutationObserver API", "Sandboxed iframes"],
      highlights: [
        "Full-stack app to fetch, render, and visually customize webpage layouts inside an isolated development environment",
        "Backend pipeline using Puppeteer to capture clean layouts, injecting absolute base paths and rendering configurations",
        "Interactive design studio with real-time drag-and-drop, style editing, and text modification of viewport elements",
        "DOM MutationObserver detects layout changes inside the iframe and syncs the mutated structure back to a React code-editor view",
        "Strict HTML5 sandbox rules neutralize cross-origin framework crashes and top-level navigation loops",
      ],
    },
    {
      name: "Stream Video Grabber — Browser Video Downloader Extension",
      stack: ["JavaScript (ES6+)", "Chrome Extensions API (MV3)", "Service Workers", "HTML5/CSS3", "Fetch API"],
      highlights: [
        "Lightweight Chrome Extension that detects, captures, and downloads embedded video streams with a single click",
        "Background scripts and web request listeners parse media manifests (MP4, HLS/M3U8) to extract direct video URLs",
        "Responsive popup UI showing available resolutions, file sizes, and download progress bars",
        "Asynchronous chunked downloading for stable, high-speed downloads that avoid browser memory limits on large files",
        "Built to Manifest V3 guidelines: scoped permissions and non-persistent background service workers",
      ],
    },
  ],

  achievements: ["Selected for Smart India Hackathon (SIH) 2024"],

  funFact: "I debug with console.log and I'm not ashamed 😄",
};

module.exports = jayesh;

// ─── $ node jayesh.js ────────────────────────────────────────────────
if (require.main === module) {
  // Open the HTML résumé in the default browser
  const { exec } = require("child_process");
  const path = require("path");
  const resumePath = path.join(__dirname, "resume.html");
  const url = `file://${resumePath.replace(/\\/g, "/")}`;

  const cmds = { win32: `start "" "${url}"`, darwin: `open "${url}"`, linux: `xdg-open "${url}"` };
  exec(cmds[process.platform] || cmds.linux, (err) => {
    if (err) console.log(`\n  Open manually: ${url}\n`);
    else console.log(`\n  🚇 Résumé opened in your browser!\n`);
  });

  // Also print the terminal version below
  const c = (code) => (s) => `\x1b[${code}m${s}\x1b[0m`;
  const blue = c("38;5;75"), green = c("38;5;77"), dim = c("2"), bold = c("1");
  const rule = dim("─".repeat(60));
  const bullet = (s) => console.log(`   ${green("▸")} ${s}`);

  console.log(`\n${bold(blue(jayesh.name))}  ${dim("·")}  ${jayesh.role}  ${dim("·")}  ${jayesh.location}`);
  console.log(dim([jayesh.email, jayesh.linkedin, jayesh.github].filter(Boolean).join("  ·  ")));
  console.log(rule);
  console.log(jayesh.about);

  console.log(`\n${bold("SKILLS")}`);
  for (const [area, list] of Object.entries(jayesh.skills)) {
    console.log(`  ${green(area.padEnd(11))} ${list.join(", ")}`);
  }

  console.log(`\n${bold("EXPERIENCE")}`);
  for (const e of jayesh.experience) {
    console.log(`  ${bold(blue(e.role))}  ${dim(e.period)}`);
    console.log(`  ${dim(e.company)}`);
    e.highlights.forEach(bullet);
  }

  console.log(`\n${bold("EDUCATION")}`);
  for (const ed of jayesh.education) {
    console.log(`  ${bold(blue(ed.degree))} — ${ed.school}  ${dim(`${ed.period} · ${ed.score}`)}`);
  }

  console.log(`\n${bold("PROJECTS")}`);
  for (const p of jayesh.projects) {
    console.log(`\n  ${bold(blue(p.name))}${p.repo ? `  ${dim(p.repo)}` : ""}`);
    console.log(`  ${dim(p.stack.join(" · "))}`);
    p.highlights.forEach(bullet);
  }

  console.log(`\n${bold("ACHIEVEMENTS")}`);
  jayesh.achievements.forEach(bullet);

  console.log(`\n${rule}\n${dim(jayesh.funFact)}\n`);
}
