export const profile = {
  name: "Shivam Gupta",
  role: "AI/ML & Computer Vision Engineer",
  location: "Faridabad, Haryana, India",
  email: "shivamgupta.3971@gmail.com",
  phone: "+91 8920808390",
  github: "https://github.com/shivamgupta3971",
  linkedin: "https://linkedin.com/in/shivamgupta2525",
  resume: "/Shivam_Gupta_Resume.pdf",
  objective:
    "B.Tech Computer Science (AI/ML) student building scalable, real-world systems with computer vision and modern web technologies. Seeking AI/ML & software engineering opportunities.",
  education: {
    degree: "B.Tech, Computer Science (AI/ML)",
    school: "Aravali College of Engineering & Management",
    period: "2024 – Present",
  },
};

export const skillNodes = [
  { label: "Python", group: "lang", color: "#7CF6FF" },
  { label: "C", group: "lang", color: "#7CF6FF" },
  { label: "JavaScript", group: "lang", color: "#7CF6FF" },
  { label: "OpenCV", group: "ai", color: "#C77DFF" },
  { label: "MediaPipe", group: "ai", color: "#C77DFF" },
  { label: "Autoencoders", group: "ai", color: "#C77DFF" },
  { label: "Model APIs", group: "ai", color: "#C77DFF" },
  { label: "React", group: "web", color: "#A6FFB8" },
  { label: "HTML", group: "web", color: "#A6FFB8" },
  { label: "CSS", group: "web", color: "#A6FFB8" },
  { label: "Git", group: "tool", color: "#FFD479" },
  { label: "GitHub", group: "tool", color: "#FFD479" },
  { label: "Postman", group: "tool", color: "#FFD479" },
  { label: "VS Code", group: "tool", color: "#FFD479" },
] as const;

export type Project = {
  id: string;
  name: string;
  tag: string;
  stack: string[];
  summary: string;
  bullets: string[];
  accent: "cyan" | "violet" | "lime";
};

export const projects: Project[] = [
  {
    id: "fitveda",
    name: "FITVEDA",
    tag: "AI Fitness & Dance Coaching",
    stack: ["MediaPipe", "OpenCV", "yt-dlp", "ffmpeg", "Python"],
    summary:
      "Real-time coaching system that learns from YouTube videos using pose detection and video segmentation.",
    bullets: [
      "Pose-detection pipeline aligned to reference choreography",
      "Video ingestion with yt-dlp and ffmpeg preprocessing",
      "Frame-level feedback overlay for posture correction",
    ],
    accent: "cyan",
  },
  {
    id: "ghost-clone",
    name: "Delayed AI Clone",
    tag: "Computer Vision",
    stack: ["MediaPipe", "OpenCV", "Streaming Pipeline"],
    summary:
      "A delayed ‘ghost’ clone that mirrors you a few seconds behind using real-time landmark tracking.",
    bullets: [
      "Pose, hand, and face landmark tracking in real time",
      "Custom buffering pipeline for time-shifted playback",
      "Rendered overlay with adjustable delay window",
    ],
    accent: "violet",
  },
  {
    id: "f1-replay",
    name: "F1 Race Replay",
    tag: "Data Visualization",
    stack: ["JavaScript", "Canvas", "Data Pipelines"],
    summary:
      "Data-driven replay simulating lap timing, car positions, overtakes, and pit stops on a virtual circuit.",
    bullets: [
      "Smooth playback rendering tuned for high frame rate",
      "Analytics layer for laps, sectors, and overtakes",
      "Event-driven timeline scrubbing",
    ],
    accent: "lime",
  },
  {
    id: "carelink",
    name: "CareLink",
    tag: "Healthcare Platform · Ongoing",
    stack: ["System Design", "Real-time", "Scalable Arch"],
    summary:
      "Platform improving healthcare accessibility and patient connectivity with real-time interaction features.",
    bullets: [
      "Designing scalable service architecture",
      "Real-time messaging and presence layer",
      "Structured data handling for patient records",
    ],
    accent: "cyan",
  },
];

export const achievements = [
  {
    title: "National Hackathon Winner",
    detail: "1× national-level hackathon champion",
  },
  {
    title: "Top 10 of 1000+ Teams",
    detail: "Chandigarh University Hackathon",
  },
  {
    title: "India Innovates 2026",
    detail: "Qualified through nationwide selection",
  },
];

export const strengths = [
  "Problem solving",
  "Team collaboration",
  "Leadership",
  "Proactive learner",
];

export const interests = [
  "Artificial Intelligence",
  "Machine Learning",
  "Hackathons",
  "Product Development",
];
