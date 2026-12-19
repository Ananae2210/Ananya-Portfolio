import type { CaseStudy, Img } from "./types";
/* DRAFT (2026-12-19): written from the "Webinar Platform — Name Ideas & Feature List" product doc.
   Still to confirm with Ananae: her role, real screens (these figures are explanatory diagrams),
   the public product name, and whether the company can be named. Company, competitor and pricing
   details are left out on purpose. */

const i = (src: string, alt: string): Img => ({ src: `/images/webinar/${src}`, alt, w: 1600, h: 1000 });

const clock = i(
  "clock.webp",
  "Clock-synced playback: a webinar scheduled for 10:00 shows a waiting room at 9:50, plays from 0:00 at 10:00, from 20:00 at 10:20, shows Buy Now at 42:00, and an ended page at 11:01",
);
const journey = i(
  "journey.webp",
  "AI follow-up in five stages: sign-up, before the webinar, while live, offer and after purchase, over WhatsApp, SMS, email and AI voice calls",
);
const setup = i(
  "setup.webp",
  "Webinar setup in eight steps: basic details, upload video, processing, schedule, offer, public pages, follow-up and publish",
);

export const webinar: CaseStudy = {
  slug: "webinar-platform",
  title: "Webinar Platform",
  titleLines: ["Webinar", "Platform"],
  tags: ["Product Design", "SaaS", "AI Product"],
  mission: "Turn one recorded video into a webinar that feels live, sells with a Buy Now button, and follows up with every lead.",
  description:
    "Case study: an automated webinar platform with clock-synced playback, a timed Buy Now offer and AI follow-up over WhatsApp, SMS, email and calls.",
  hero: {
    kind: "tour",
    steps: [
      { image: setup, label: "Set up a webinar from one video", cursor: [87, 45] },
      { image: clock, label: "Play it live, on the clock", cursor: [44, 59] },
      { image: journey, label: "Follow up with every lead", cursor: [53, 55] },
    ],
  },
  toc: true,
  sections: [
    {
      id: "context",
      toc: "Context",
      label: "Context & Premise",
      blocks: [
        {
          type: "lead",
          primary:
            "Course creators, coaches and agencies sell through webinars, but presenting the same talk live every day doesn’t scale. Evergreen webinar tools replay a recording on a schedule; separate AI tools chase the leads afterwards.",
          secondary:
            "This platform puts both in one product: an automated webinar room and an AI follow-up that talks to every registrant, from sign-up to purchase. It is built for India first, with WhatsApp as the main channel.",
        },
      ],
    },
    {
      id: "problem",
      toc: "The Problem",
      label: "The Problem",
      blocks: [
        { type: "heading", text: "A recorded webinar has to feel live, and most leads never show up." },
        {
          type: "numbered",
          n: "01",
          title: "Recordings feel like recordings.",
          body: "If a viewer can scrub, skip or restart the video, the event loses its urgency, and the offer at minute 42 gets skipped to or missed.",
        },
        {
          type: "numbered",
          n: "02",
          title: "Most registrants never attend.",
          body: "People sign up and forget. Reminders help, but nobody is there to answer “link not working?” or “can I join later?” in the moment.",
        },
        {
          type: "numbered",
          n: "03",
          title: "Follow-up tools are blind.",
          body: "Standalone follow-up tools have to read join and leave data from another webinar product. They can’t see who stayed for the pitch or who clicked Buy Now.",
        },
      ],
    },
    {
      id: "solution",
      toc: "The Solution",
      label: "The Solution",
      blocks: [
        { type: "heading", text: "Own the room, then follow up on what each viewer actually did." },
        {
          type: "steps",
          items: [
            { kicker: "01 · Set up", title: "One video", body: "Upload a 1 to 3 hour recording and schedule it in a guided flow." },
            { kicker: "02 · Play", title: "Live, on the clock", body: "Every viewer lands on the same minute, with no seek bar." },
            { kicker: "03 · Sell", title: "Timed Buy Now", body: "The offer appears at the pitch minute, with affiliate tracking." },
            { kicker: "04 · Follow up", title: "AI for every lead", body: "Two-way chat and calls from sign-up to after purchase." },
          ],
        },
      ],
    },
    {
      id: "setup",
      toc: "Webinar Setup",
      label: "Webinar Setup",
      blocks: [
        { type: "heading", text: "From a video file to a selling webinar in eight steps." },
        { type: "figure", figure: { kind: "framed", image: setup, ratio: 1.6 } },
        {
          type: "numbered",
          n: "01",
          title: "Scheduling that matches how people arrive.",
          body: "A fixed date, a repeating slot (every day at 10 AM and 7 PM), “just in time” sessions every 15 or 30 minutes so a visitor never waits long, or an instant replay for people who missed it. Holidays can be blocked out.",
        },
        {
          type: "numbered",
          n: "02",
          title: "Built for big files and slow networks.",
          body: "Uploads show progress and resume if they break. The video is cut into small streaming pieces so it plays smoothly on slow mobile internet.",
        },
        {
          type: "numbered",
          n: "03",
          title: "Three public pages per webinar.",
          body: "Registration, thank-you and the webinar room, each from a template with brand colours, logo, custom domain and a live desktop and mobile preview.",
        },
      ],
    },
    {
      id: "player",
      toc: "Live-Style Player",
      label: "Live-Style Player",
      blocks: [
        { type: "heading", text: "The clock decides the minute, not the viewer." },
        { type: "figure", figure: { kind: "framed", image: clock, ratio: 1.6 } },
        {
          type: "table",
          title: "Player rules",
          columns: ["Rule", "Why"],
          rows: [
            ["Use the server’s time", "People can change their device clock."],
            ["No seek bar, no fast-forward", "It has to behave like a real live event."],
            ["Pause or drop-out jumps back to live", "Everyone stays on the same minute."],
            ["“Click to join with sound” first", "Mobile browsers block sound on auto-play."],
            ["Start time in the viewer’s time zone", "No mental maths before joining."],
          ],
        },
        {
          type: "numbered",
          n: "↗",
          title: "The Buy Now button arrives with the pitch.",
          body: "The host picks the minute the offer appears, adds an optional offer timer and a slide-in offer card. Affiliate IDs from the registration link are carried through to the checkout link, so every sale is credited to the right partner.",
        },
      ],
    },
    {
      id: "follow-up",
      toc: "AI Follow-Up",
      label: "AI Follow-Up",
      blocks: [
        { type: "heading", text: "One conversation per lead, from sign-up to purchase." },
        { type: "figure", figure: { kind: "framed", image: journey, ratio: 1.6 } },
        {
          type: "numbered",
          n: "01",
          title: "It talks like a sales rep, and knows when to hand over.",
          body: "The AI reads every reply, remembers what each lead said, and learns from the offer, FAQs and video transcript. Angry leads, big deals and complex questions go to a human, and the team can take over any chat from a live inbox.",
        },
        {
          type: "numbered",
          n: "02",
          title: "It respects people.",
          body: "Opt-outs (“STOP”) are honoured straight away and quiet hours mean no messages at night.",
        },
        {
          type: "rows",
          title: "Ready-made workflows",
          items: [
            "Replays and encores for no-shows",
            "Multi-day challenges with daily reminders",
            "Checkout recovery for people who clicked Buy Now but didn’t pay",
            "Lead reactivation for past registrants who opted in",
          ],
        },
      ],
    },
    {
      id: "reports",
      toc: "Reports",
      label: "Reports & Team",
      blocks: [
        { type: "heading", text: "Every viewer, minute by minute." },
        {
          type: "lead",
          primary:
            "Because each registrant gets a personal join link, the platform knows who joined, when they left, who was still watching at the pitch, who clicked Buy Now and who bought.",
          secondary:
            "Reports follow the whole journey: registered, attended, at the pitch, booked or bought, with a drop-off graph for every minute of the video and sales per affiliate.",
        },
        {
          type: "overview",
          items: [
            { label: "Lead tags", value: "Registered → Bought" },
            { label: "Channels", value: "WhatsApp · SMS · Email · Calls" },
            { label: "Team roles", value: "Owner · Admin · Editor · Viewer" },
            { label: "Billing", value: "Plans + credit wallet" },
          ],
        },
      ],
    },
    {
      id: "summary",
      toc: "Summary",
      label: "Summary",
      blocks: [
        {
          type: "summary",
          body: "The platform turns one recording into a webinar that runs itself: it plays live on the clock, sells at the right minute, and follows up with every lead based on what they actually watched.",
          accent: "Record once. Run live. Follow up with everyone.",
        },
        {
          type: "note",
          title: "In progress",
          body: "The product is being defined and designed now. The figures on this page explain how it works; screens from the dashboard, the webinar room and the follow-up editor will be added as they are finished.",
        },
      ],
    },
  ],
  next: { slug: "ai-cohort-builder", title: "AI Cohort Builder" },
};
