/* Clickable LiveLoop "New webinar" flow, from the "Webinar Platform UI" Figma file (page "On Air · Dark").
   Frames are 1440 wide; wizard frames are 900 tall (the Figma viewport), so the step card's own footer
   is below the fold on most steps: the step list and the buttons under the screen move you on.
   Hotspot boxes are in frame pixels. */
import type { Screen, Spot } from "../components/ClickPrototype.astro";

export const FRAME_W = 1440;
export const START = "home";

const STEPS: [string, string][] = [
  ["s1", "Basics"],
  ["s2", "Video"],
  ["s3", "Processing"],
  ["s4", "Schedule"],
  ["s5", "Offer"],
  ["s6", "Page Layout"],
  ["s7", "Reminders"],
  ["s8", "AI follow-up"],
  ["s9", "Publish"],
];
/* stepper rows: top y of each row (rows are 56 tall, the first 58) */
const ROW_Y = [253, 315, 375, 469, 529, 589, 683, 743, 803];

const stepper = (here: number): Spot[] =>
  STEPS.flatMap(([to, name], i) =>
    i === here ? [] : [{ to, x: 65, y: ROW_Y[i], w: 222, h: i === 0 ? 58 : 56, label: `Go to step ${i + 1}: ${name}` }],
  );
/* top app bar: [target, label, x, width]; y 18, height 40 on every app screen */
const NAV_ITEMS: [string, string, number, number][] = [
  ["home", "Home", 360, 75],
  ["list", "Webinars", 437, 100],
  ["library", "Library", 539, 81],
  ["leads", "Leads", 622, 76],
  ["inbox", "Inbox", 700, 73],
  ["followup", "Follow-up", 775, 101],
  ["reports", "Reports", 877, 89],
  ["integration", "Integration", 968, 110],
];
const nav = (here: string): Spot[] => [
  ...NAV_ITEMS.filter(([to]) => to !== here).map(([to, name, x, w]) => ({ to, x, y: 18, w, h: 40, label: `Open ${name}` })),
  ...(here === "home" ? [] : [{ to: "home", x: 48, y: 22, w: 118, h: 32, label: "LiveLoop logo: go Home" }]),
];
const close: Spot = { to: "list", x: 48, y: 116, w: 44, h: 44, label: "Close the wizard" };
const preview: Spot = { to: "s6-preview", x: 1228, y: 116, w: 164, h: 44, label: "Preview page" };
const next = (i: number): Spot => ({ to: STEPS[i + 1][0], x: 0, y: 0, w: 0, h: 0, label: `Continue to ${STEPS[i + 1][1]}` });

/* a spot with no box is offered only as a button under the screen */
const step = (i: number, title: string, alt: string, extra: Spot[] = [], cont = true): Screen => ({
  id: STEPS[i][0],
  h: 900,
  title: `Step ${i + 1} of 9 · ${title}`,
  alt,
  spots: [...extra, ...(cont && i < 8 ? [next(i)] : []), ...stepper(i), preview, close, ...nav("s")],
});

export const screens: Screen[] = [
  {
    id: "home",
    h: 3251,
    title: "Home",
    alt: "Home dashboard: a session live now, the AI producer’s follow-up stats, hot leads, latest conversations, performance, webinars and acquisition",
    spots: [{ to: "s1", x: 1226, y: 196, w: 168, h: 40, label: "New webinar" }, ...nav("home")],
  },
  {
    id: "library",
    h: 1156,
    title: "Library",
    alt: "Video library: drop-zone upload, storage used, and video cards with length, size, processing status and which webinars use them",
    spots: nav("library"),
  },
  {
    id: "leads",
    h: 1500,
    title: "Leads",
    alt: "All leads: every registrant with stage, source, affiliate, intent score and last activity, with filters",
    spots: nav("leads"),
  },
  {
    id: "inbox",
    h: 1012,
    title: "Inbox",
    alt: "Live inbox: AI conversations in real time, with the lead’s details and an AI summary beside the thread",
    spots: [{ to: "inbox-takeover", x: 966, y: 230, w: 96, h: 36, label: "Take over" }, ...nav("inbox")],
  },
  {
    id: "inbox-takeover",
    h: 1012,
    title: "Inbox · You’re replying",
    alt: "Live inbox after taking over: the AI is paused, the thread says so, and you reply on WhatsApp with suggested replies",
    spots: [{ to: "inbox", x: 900, y: 232, w: 160, h: 36, label: "Hand back to AI" }, ...nav("inbox")],
  },
  {
    id: "followup",
    h: 1776,
    title: "Follow-up · Sequences",
    alt: "AI follow-ups, Sequences tab: sequences that start from what a lead did, each with its steps and channels",
    spots: [{ to: "setter", x: 166, y: 372, w: 92, h: 32, label: "AI setter tab" }, ...nav("followup")],
  },
  {
    id: "setter",
    h: 1703,
    title: "Follow-up · AI setter",
    alt: "AI follow-ups, AI setter tab: tone, two-way chat, quiet hours, opt-outs, qualifying questions, knowledge and handover rules",
    spots: [{ to: "followup", x: 60, y: 372, w: 96, h: 32, label: "Sequences tab" }, ...nav("setter")],
  },
  {
    id: "reports",
    h: 1913,
    title: "Reports",
    alt: "Reports: the webinar funnel, AI-booked calls, registrations against attendance, revenue per day and channel usage",
    spots: nav("reports"),
  },
  {
    id: "integration",
    h: 900,
    title: "Integration",
    alt: "Integrations: a leads-in webhook, results-out tags for your CRM, and connections by category such as social, email and CRM",
    spots: nav("integration"),
  },
  {
    id: "list",
    h: 1378,
    title: "Webinars",
    alt: "Webinars list: totals, a live-now banner and webinar cards with status, show-up rate and revenue",
    spots: [{ to: "s1", x: 1214, y: 144, w: 178, h: 42, label: "Create webinar" }, ...nav("list")],
  },
  step(0, "Basics", "Step 1, Basics: webinar title with AI title suggestions, description, language, category and presenter"),
  step(1, "Video", "Step 2, Video: upload a recording or paste a link", [
    { to: "s1", x: 361, y: 676, w: 103, h: 44, label: "Back" },
    { to: "s3", x: 778, y: 676, w: 237, h: 44, label: "Continue to Processing" },
  ], false),
  step(2, "Processing", "Step 3, Processing: the video is converted for smooth playback and a thumbnail is made", [
    { to: "s2", x: 361, y: 760, w: 103, h: 44, label: "Back" },
    { to: "s4", x: 791, y: 760, w: 224, h: 44, label: "Continue to Schedule" },
  ], false),
  step(3, "Schedule", "Step 4, Schedule: one date, repeating, just in time or instant replay, with days, start times and time zone", [
    { to: "s4-time", x: 590, y: 630, w: 74, h: 30, label: "Add a start time" },
  ]),
  {
    id: "s4-time",
    h: 900,
    title: "Step 4 of 9 · Add start time",
    alt: "Add start time dialog: sessions run at this time on every day you picked, in IST, with a time picker",
    spots: [
      { to: "s4", x: 820, y: 574, w: 96, h: 32, label: "Add time" },
      { to: "s4", x: 730, y: 576, w: 66, h: 30, label: "Close" },
      { to: "s4", x: 884, y: 234, w: 28, h: 28, label: "Close the dialog" },
    ],
  },
  step(4, "Offer", "Step 5, Offer: product, price, checkout link and the chapter timeline for when the Buy button appears"),
  step(5, "Page Layout", "Step 6, Page Layout: six page templates with a live registration page preview", [
    { to: "s6b", x: 830, y: 820, w: 184, h: 42, label: "Customise page" },
    { to: "s6-preview", x: 690, y: 820, w: 130, h: 42, label: "Preview the template" },
  ], false),
  {
    id: "s6-preview",
    h: 900,
    title: "Registration page preview",
    alt: "Registration page preview: the full page as a visitor sees it, with the Save my free seat button",
    spots: [{ to: "s6", x: 904, y: 39, w: 44, h: 44, label: "Close the preview" }],
  },
  {
    id: "s6b",
    h: 900,
    title: "Step 6 of 9 · Customise your page",
    alt: "Customise your page: template, accent colour, logo and copy, with the page preview updating live",
    spots: [
      { to: "s6", x: 0, y: 0, w: 0, h: 0, label: "Back to templates" },
      { to: "s7", x: 0, y: 0, w: 0, h: 0, label: "Save and continue" },
      ...stepper(5).filter((s) => s.to !== "s6"),
      preview,
      close,
      ...nav("s"),
    ],
  },
  step(6, "Reminders", "Step 7, Reminders: a timeline of reminders before and after the session, each with its channels and an on/off switch", [
    { to: "s7b", x: 845, y: 339, w: 170, h: 44, label: "Add reminder" },
  ]),
  {
    id: "s7b",
    h: 900,
    title: "Step 7 of 9 · New reminder",
    alt: "New reminder: when it sends, which channels, and the message with name and time filled in",
    spots: [
      { to: "s7", x: 0, y: 0, w: 0, h: 0, label: "Cancel" },
      { to: "s7c", x: 0, y: 0, w: 0, h: 0, label: "Save reminder" },
      ...stepper(6),
      preview,
      close,
      ...nav("s"),
    ],
  },
  {
    id: "s7c",
    h: 900,
    title: "Step 7 of 9 · Reminder added",
    alt: "Reminders with the new 3 hours before reminder added and highlighted",
    spots: [{ to: "s7b", x: 845, y: 339, w: 170, h: 44, label: "Add another reminder" }, next(6), ...stepper(6), preview, close, ...nav("s")],
  },
  step(7, "AI follow-up", "Step 8, AI follow-up: AI setter on, channels, what it does at each stage and a preview conversation", [
    { to: "s8b", x: 0, y: 0, w: 0, h: 0, label: "Train the AI setter" },
  ]),
  {
    id: "s8b",
    h: 900,
    title: "Step 8 of 9 · Train the AI setter",
    alt: "Train the AI setter: a system prompt pre-filled from the transcript and FAQ answers the AI can use word for word",
    spots: [{ to: "s8", x: 0, y: 0, w: 0, h: 0, label: "Back" }, next(7), ...stepper(7), preview, close, ...nav("s")],
  },
  step(8, "Publish", "Step 9, Publish: a readiness checklist with an Edit link per step, and the links you get after publishing", [
    { to: "s9-published", x: 0, y: 0, w: 0, h: 0, label: "Publish & get links" },
    ...([
      ["s1", 402, "Title & presenter"],
      ["s2", 476, "Video"],
      ["s4", 550, "Schedule"],
      ["s5", 624, "Offer"],
      ["s6", 698, "Registration page"],
      ["s7", 772, "Reminders"],
      ["s8", 846, "AI setter"],
    ] as const).map(([to, y, name]) => ({ to, x: 636, y: y - 14, w: 56, h: 28, label: `Edit ${name}` })),
  ]),
  {
    id: "s9-published",
    h: 900,
    title: "Your webinar is published",
    alt: "Published dialog: Your webinar is published, with the registration link, next session time and buttons to view the public page or go to webinars",
    spots: [
      { to: "list", x: 732, y: 575, w: 148, h: 44, label: "Go to webinars" },
      { to: "s6-preview", x: 532, y: 575, w: 160, h: 44, label: "View public page" },
      { to: "s9", x: 926, y: 228, w: 28, h: 28, label: "Close the dialog" },
    ],
  },
];

export const done: Record<string, { title: string; body: string }> = {};
