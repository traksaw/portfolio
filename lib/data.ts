/* ──────────────────────────────────────────────────────────
 * Central data file — single source of truth for site content.
 *
 * Edit this file to update copy across the portfolio.
 * Components import typed arrays/objects from here.
 * ────────────────────────────────────────────────────────── */

// ── Identity lanes (homepage cards) ──────────────────────

export interface IdentityLane {
  label: string
  body: string
  cta: string
  href: string
}

export const identityLanes: IdentityLane[] = [
  {
    label: "Builder",
    body: "Full-stack engineer and creative technologist — ships production AI tools, community platforms, and native apps.",
    cta: "View projects",
    href: "/projects",
  },
  {
    label: "Speaker",
    body: "Microsoft AI Community Conference, PhillyJS, Black Tech Philly panels, community events.",
    cta: "See talks",
    href: "/speaking",
  },
  {
    label: "Writer",
    body: "\u201CThe Bodega Cat Runs the Place\u201D and other stories about building in public.",
    cta: "Read more",
    href: "/writing",
  },
]

// -- Talks (homepage strip + speaking page) ----------------

export type TalkFormat = "Talk" | "Workshop" | "Panel" | "Host"

export interface Talk {
  title: string
  description: string
  date: string // first day, ISO 8601 (e.g. "2026-05-10")
  endDate?: string // last day, for multi-day events
  venue: string
  format?: TalkFormat
  url?: string
}

// Order doesn't matter here: the helpers below sort by date.
export const talks: Talk[] = [
  // Upcoming
  {
    title: "Feel Fast or Be Fast: Four Steps for Building With AI",
    description:
      "Four habits for using AI tools while still understanding every line you ship. Session format and time to be announced.",
    date: "2027-01-26",
    endDate: "2027-01-28",
    venue: "Latino AI Summit (virtual)",
  },
  {
    title: "Build It in the Room: Designing Tech Events Where People Make Things",
    description:
      "The design principles behind PhilaCon Valley's hands-on PATCH labs, where people leave an event with something they built, plus the attendance data that changed how we run them.",
    date: "2027-03-22",
    endDate: "2027-03-25",
    venue: "DrupalCon Orlando 2027, Orlando, FL",
    format: "Talk",
    url: "https://events.drupal.org/orlando2027",
  },
  {
    title: "Technical.ly Builders Conference 2027",
    description:
      "Speaking at Technical.ly's annual conference. Session details will be posted when the agenda is final.",
    date: "2027-05-19",
    endDate: "2027-05-21",
    venue: "Technical.ly Builders Conference, Pittsburgh, PA",
  },

  // Past
  {
    title: "The AI Confessional: What People Won't Admit They Don't Understand",
    description:
      "An interactive session where attendees submit anonymous questions about AI and get plain-English answers. Co-hosted with Grace Alwan and Matt McCorkle.",
    date: "2026-12-09",
    venue: "The AI Summit New York, Javits Center, New York, NY",
    format: "Host",
  },
  {
    title: "Feeling Fast vs. Being Fast: Building With AI Without Losing the Plot",
    description:
      "Why AI tools make developers feel faster than they are, and four practices for closing that gap, each built live with attendees.",
    date: "2026-09-26",
    venue: "OwlHacks '26, Temple University, Philadelphia, PA",
    format: "Workshop",
    url: "https://sessionize.com/s/waskar-paulino/feeling-fast-vs.-being-fast-building-with-ai-witho/189860",
  },
  {
    title: "STEAM, Not STEM: Taste Is the Last Scarce Thing",
    description:
      "AI made a first version nearly free, so taste is what's scarce. I made the case by building an audio-reactive visualizer live, with the audience directing.",
    date: "2026-09-12",
    venue: "FamCon '26, Philadelphia, PA",
    format: "Talk",
    url: "https://sessionize.com/s/waskar-paulino/steam-not-stem-taste-is-the-last-scarce-thing/189862",
  },
  {
    title: "From Pixels to Meaning: Building an AI Content Pipeline That Actually Works",
    description:
      "On turning unstructured creative content into something a machine can actually reason about.",
    date: "2026-06-26",
    venue: "Microsoft AI Community Conference, New York, NY",
    format: "Talk",
    url: "https://www.communitydays.org/event/2026-06-26/ai-community-conference-new-york#sessions",
  },
  {
    title: "Technical.ly Builders Conference",
    description: "Panelist at Technical.ly's annual conference during Philly Tech Week.",
    date: "2026-05-06",
    endDate: "2026-05-08",
    venue: "Technical.ly Builders Conference, Philadelphia, PA",
    format: "Panel",
  },
  {
    title: "PhilaCon Valley Is Migrating",
    description: "A community update on where PhilaCon Valley is headed next.",
    date: "2026-05-05",
    venue: "Philly Tech Week, Philadelphia, PA",
    format: "Talk",
  },
]

// A talk stays "upcoming" until the day after it ends, so a talk on a
// conference's last day still reads as upcoming that morning. Dates are
// compared in UTC because the server that renders the page runs in UTC.
const DAY_RE = /^(\d{4})-(\d{2})-(\d{2})$/

function dayStartUTC(iso: string, addDays = 0): number {
  const m = DAY_RE.exec(iso)
  if (!m) return new Date(iso).getTime()
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]) + addDays)
}

const talkStart = (iso: string) => dayStartUTC(iso)
const talkOver = (talk: Talk) => dayStartUTC(talk.endDate ?? talk.date, 1)

export function getUpcomingTalks(now = Date.now()): Talk[] {
  return talks
    .filter((t) => talkOver(t) > now)
    .sort((a, b) => talkStart(a.date) - talkStart(b.date))
}

export function getPastTalks(now = Date.now()): Talk[] {
  return talks
    .filter((t) => talkOver(t) <= now)
    .sort((a, b) => talkStart(b.date) - talkStart(a.date))
}

export function getNextTalk(now = Date.now()): Talk | null {
  return getUpcomingTalks(now)[0] ?? null
}

// -- Projects (homepage grid + hero constellation) ---------

export interface Project {
  title: string
  description: string
  techStack: string[]
  liveLink?: string
  githubLink?: string
  imageUrl?: string
  imageAlt?: string
}

export const projects: Project[] = [
  {
    title: "Brave Search RAG Demo",
    description:
      "A retrieval-augmented-generation demo: queries the Brave Search API, then grounds a Claude-generated answer in the results with inline citations back to every source. Built with the Vercel AI SDK.",
    techStack: ["Next.js", "Vercel AI SDK", "Claude", "Brave Search API", "TypeScript"],
    liveLink: "/projects/brave-search-rag",
  },
  {
    title: "Back Against the Wall",
    description:
      "An interactive short-film experience that helps users discover their financial archetype through narrative-driven decision making.",
    techStack: ["Next.js", "TypeScript", "CSS Modules"],
    liveLink: "https://backagainstthewall.vercel.app/",
    githubLink: "https://github.com/traksaw/backAgainstTheWall",
    imageUrl: "/projects/back-against-the-wall/quiz-experience.png",
    imageAlt: "Back Against the Wall quiz experience",
  },
  {
    title: "riffMemo",
    description:
      "A native iOS app that rebuilds Apple's discontinued Music Memos — one-tap recording with automatic tempo and key detection for capturing musical ideas.",
    techStack: ["Swift", "SwiftUI", "AVFoundation", "SwiftData"],
    githubLink: "https://github.com/traksaw/riffMemo",
    imageUrl: "/projects/riffmemo/app-screens.png",
    imageAlt: "riffMemo — recording a take and viewing auto-detected tempo and key",
  },
  {
    title: "DJ Visualizer",
    description:
      "A live-coded, real-time audio visualizer and effects processor for DJs, built with the Web Audio API and p5.js. Performed live at Indy Hall Philadelphia, driving visuals off a Pioneer DDJ-REV1 in front of an audience.",
    techStack: ["JavaScript", "Web Audio API", "p5.js"],
    liveLink: "https://dj-visualizer.netlify.app",
    githubLink: "https://github.com/philaconvalley/djVisualizer",
    imageUrl: "/projects/dj-visualizer/spectrum-bars.png",
    imageAlt: "DJ Visualizer spectrum bars mode reacting to audio",
  },
  {
    title: "Shopping Debate",
    description:
      "Three AI personalities debate your purchase decisions in real time before checkout, streaming token-by-token. Built live in 4 hours with Victor Jackson for CodeTV's Web Dev Challenge S2.E12, sponsored by OpenRouter.",
    techStack: ["Chrome Extension", "OpenRouter", "Webpack", "Streaming AI"],
    githubLink:
      "https://github.com/philaconvalley/shoppingDebateChromeExtension",
    imageUrl: "/projects/shopping-debate/debate-demo.jpg",
    imageAlt: "Shopping Debate live demo at CodeTV's Web Dev Challenge",
  },
  {
    title: "PhilaCon Valley",
    description:
      "A Philadelphia tech community for Black, Brown, LGBTQIA+, and underrepresented technologists — by us, for us. Founded and lead this; named a 2025 Technical.ly REALlist Innovator for it.",
    techStack: ["Astro", "Tailwind CSS", "Alpine.js"],
    liveLink: "https://philaconvalley.com",
    githubLink: "https://github.com/philaconvalley/website",
    imageUrl: "/projects/philacon-valley/homepage.png",
    imageAlt: "PhilaCon Valley homepage",
  },
]
