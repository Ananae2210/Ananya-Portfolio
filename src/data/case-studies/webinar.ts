import type { CaseStudy, Img } from "./types";
/* Company project (Ananae: UI Designer). Screens exported from the "Webinar Platform UI" Figma file
   (page "On Air · Dark"). Copy draws on the product's feature doc; no company name, competitor or
   pricing strategy is named. */

const i = (src: string, alt: string, w: number, h: number): Img => ({ src: `/images/webinar/${src}`, alt, w, h });

const landing = i("landing.webp", "LiveLoop marketing site, full page: “Record once. Go live forever.”, the clock-synced player, the AI setter journey, the room tour, pricing and FAQ", 1440, 9650);
const home = i("home.webp", "Home dashboard: a session live now with 312 watching and the offer price, the AI producer’s follow-up stats, hot leads ranked by intent and the latest conversations", 1276, 2880);
const list = i("list.webp", "Webinars list: totals for webinars, registrations, sales and revenue, a live-now banner and cards for each webinar with status, show-up rate and revenue", 1440, 1378);
const schedule = i("w4-schedule.webp", "New webinar step 4, Schedule: one date, repeating, just in time or instant replay, with days, start times, time zone and the next sessions, beside a live registration page preview", 1440, 900);
const offer = i("w5-offer.webp", "New webinar step 5, Offer: product, price, checkout link and a chapter timeline for when the Buy button appears at 48:00, with countdown and pop-up card toggles and a preview of what viewers see", 1440, 900);
const customise = i("w6b-customise.webp", "New webinar step 6, Customise your page: template, accent colour, logo and copy, with the registration page updating live on the right", 1440, 900);
const train = i("w8b-train.webp", "New webinar step 8, Train the AI setter: a system prompt pre-filled from the transcript and FAQ answers the AI can use word for word", 1440, 900);
const attendance = i("attendance.webp", "Webinar attendance: average watch time, share still watching at the offer and at the end, and a table of each lead’s stage, source, minutes watched and where they left", 1440, 1303);
const offers = i("offers.webp", "Offers and affiliates: the offer card that appears at 48:00, saw, clicked, bought and revenue, timing and checkout settings, and sales by affiliate link", 1440, 1364);
const inbox = i("inbox-takeover.webp", "Live inbox: a WhatsApp conversation the team has taken over from the AI setter, with the lead’s stage, watch time, intent score and an AI summary", 1440, 1012);
const setter = i("setter.webp", "AI follow-ups, AI setter tab: tone of voice, two-way chat, quiet hours and opt-out toggles, qualifying questions, knowledge sources and rules for handing over to a human", 1440, 1703);
const reports = i("reports.webp", "Reports: the webinar funnel from registered to bought, AI-booked calls, registrations against attendance over 30 days, revenue per day and channel and credit usage", 1440, 1913);

export const webinar: CaseStudy = {
  slug: "webinar-platform",
  title: "LiveLoop Webinar Platform",
  titleLines: ["LiveLoop", "Webinar Platform"],
  tags: ["UI Design", "SaaS", "AI Product"],
  mission: "One recorded video becomes a webinar that feels live, sells at the right minute and follows up with every lead.",
  description:
    "Case study: UI design for LiveLoop, a company webinar platform with clock-synced playback, a timed Buy Now offer, an AI setter that follows up with every lead, and the dashboard that runs it all.",
  hero: { kind: "scroll", image: landing, hint: "Scroll the marketing site ↕" },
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
            "Course creators, coaches and agencies sell through webinars, but presenting the same talk live every day doesn’t scale. Evergreen tools replay a recording on a schedule, and separate AI tools chase the leads afterwards.",
          secondary:
            "LiveLoop puts both in one product: an automated webinar room and an AI setter that talks to every registrant, from sign-up to purchase. It is built for India first, with WhatsApp as the main channel and prices in rupees.",
        },
        {
          type: "overview",
          items: [
            { label: "Role", value: "UI Designer" },
            { label: "Type", value: "Company project" },
            { label: "Platform", value: "Web · Dashboard & marketing site" },
            { label: "Scope", value: "Dashboard, 9-step wizard, follow-up, reports" },
          ],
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
          body: "If a viewer can scrub, skip or restart the video, the event loses its urgency, and the offer at minute 48 gets skipped to or missed.",
        },
        {
          type: "numbered",
          n: "02",
          title: "Most registrants never attend.",
          body: "People sign up and forget. Reminders help, but nobody is there to answer “link not working?” or “can I pay in two parts?” in the moment.",
        },
        {
          type: "numbered",
          n: "03",
          title: "Follow-up tools are blind.",
          body: "Standalone follow-up tools read join and leave data from another webinar product. They can’t see who stayed for the pitch or who clicked Buy Now.",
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
            { kicker: "01 · Set up", title: "One video", body: "A guided 9-step wizard turns a recording into a scheduled webinar." },
            { kicker: "02 · Play", title: "Live, on the clock", body: "Every viewer lands on the same minute, with no seek bar." },
            { kicker: "03 · Sell", title: "Timed Buy Now", body: "The offer appears at the pitch minute, with affiliate credit." },
            { kicker: "04 · Follow up", title: "An AI setter", body: "Two-way WhatsApp, SMS, email and calls, with a human one click away." },
          ],
        },
        {
          type: "numbered",
          n: "01",
          title: "A home screen that answers “what needs me right now?”",
          body: "The dashboard leads with whatever is live: watchers, the countdown to the offer and a one-click host view. Below it, the AI producer’s day: conversations, reply time, calls booked, and the leads it has handed to you.",
        },
        { type: "figure", figure: { kind: "crop", image: home, top: 0, height: 1.2 } },
      ],
    },
    {
      id: "setup",
      toc: "Webinar Setup",
      label: "Webinar Setup",
      blocks: [
        { type: "heading", text: "From a video file to a selling webinar in nine steps." },
        {
          type: "numbered",
          n: "01",
          title: "Always know where you are, and what viewers will see.",
          body: "A step list on the left groups the wizard into Content, Sell and Launch. A live preview of the registration page on the right fills in as each step is done, with a progress count underneath.",
        },
        {
          type: "figure",
          figure: {
            kind: "framed",
            image: schedule,
            ratio: 1440 / 900,
            hotspots: [
              { x: 53, y: 43, side: "right", title: "Four ways to run it", body: "One date, repeating, just in time every 15 or 30 minutes, or instant replay, each with a one-line explanation." },
              { x: 40, y: 64, side: "right", title: "Viewers’ own time zone", body: "The host sets times in IST; every viewer sees them in their local time." },
            ],
          },
        },
        {
          type: "numbered",
          n: "02",
          title: "Pick the minute the offer appears, on the video’s own chapters.",
          body: "Instead of typing a timestamp, the host drags a marker along the webinar’s chapters. It snaps to the start of “The offer” and shows how many viewers are usually still watching at that point.",
        },
        {
          type: "figure",
          figure: {
            kind: "framed",
            image: offer,
            ratio: 1440 / 900,
            hotspots: [
              { x: 47, y: 69, side: "right", title: "Chapter timeline", body: "The Buy button snaps to “The offer” chapter at 48:00, where 71% of viewers are still watching." },
              { x: 59, y: 91, side: "left", title: "What viewers see", body: "A live preview of the offer card, with the countdown timer and price." },
            ],
          },
        },
        {
          type: "numbered",
          n: "03",
          title: "Brand the pages and teach the AI in the same flow.",
          body: "Page Layout swaps templates and brand colours with the preview updating live. AI follow-up starts from a system prompt pre-filled from the video transcript, plus FAQ answers the setter can use word for word.",
        },
        { type: "figure", figure: { kind: "framed", image: customise, ratio: 1440 / 900 } },
        { type: "figure", figure: { kind: "framed", image: train, ratio: 1440 / 900 } },
      ],
    },
    {
      id: "room",
      toc: "The Live Room",
      label: "The Live Room",
      blocks: [
        { type: "heading", text: "The video follows the clock, not the viewer." },
        {
          type: "lead",
          primary:
            "Nothing is streamed live. Every player jumps to the right minute based on the server clock, so a late viewer at 10:20 lands on minute 20, exactly where a live event would be.",
        },
        { type: "figure", figure: { kind: "crop", image: landing, top: 2600 / 1440, height: 900 / 1440 } },
        {
          type: "table",
          title: "Player rules",
          columns: ["Rule", "Why"],
          rows: [
            ["Server time, not device time", "Changing the laptop clock does nothing."],
            ["No seek bar, no fast-forward", "It has to behave like a real live event."],
            ["Pause or drop-out snaps back to live", "Everyone stays on the same minute."],
            ["Tap to join with sound", "Mobile browsers block sound on auto-play."],
            ["Start time in the viewer’s time zone", "No mental maths before joining."],
          ],
        },
      ],
    },
    {
      id: "results",
      toc: "Attendance & Offers",
      label: "Attendance & Offers",
      blocks: [
        { type: "heading", text: "Every viewer, minute by minute." },
        {
          type: "numbered",
          n: "01",
          title: "Owning the player means seeing who stayed for the pitch.",
          body: "Each registrant has a personal join link, so the attendance tab shows how long every lead watched, where they left, and a stage tag: attended, left early, saw the pitch, clicked Buy, bought. A marker on each bar shows where the offer starts.",
        },
        {
          type: "figure",
          figure: {
            kind: "framed",
            image: attendance,
            ratio: 1440 / 1303,
            hotspots: [{ x: 58, y: 67.5, side: "left", title: "Watch bars with an offer marker", body: "The orange tick is the offer minute, so you can see at a glance who was still there when the pitch started." }],
          },
        },
        {
          type: "numbered",
          n: "02",
          title: "Affiliate credit that sticks.",
          body: "The offer tab follows the funnel from saw the offer to clicked, bought and revenue. Anyone who registers through an affiliate link is credited, even if they buy days later.",
        },
        { type: "figure", figure: { kind: "framed", image: offers, ratio: 1440 / 1364 } },
      ],
    },
    {
      id: "follow-up",
      toc: "AI Follow-Up",
      label: "AI Follow-Up",
      blocks: [
        { type: "heading", text: "An AI setter for every lead, and a human one click away." },
        {
          type: "numbered",
          n: "01",
          title: "Settings people can trust.",
          body: "The AI setter tab reads as plain rules: tone of voice, two-way chat, quiet hours, instant opt-outs (including “band karo”), qualifying questions with what each answer means, the knowledge it learns from, and exactly when it hands over to a human.",
        },
        { type: "figure", figure: { kind: "crop", image: setter, top: 0, height: 0.8 } },
        {
          type: "numbered",
          n: "02",
          title: "Take over with one click, hand back with one more.",
          body: "The live inbox shows every AI conversation as it happens. When the team steps in, the AI pauses and the thread says so; the side panel shows the lead’s stage, watch time, intent score and an AI summary of their objection.",
        },
        {
          type: "figure",
          figure: {
            kind: "framed",
            image: inbox,
            ratio: 1440 / 1012,
            hotspots: [
              { x: 39, y: 71, side: "right", title: "Clear handover", body: "“You took over this conversation · AI paused” sits in the thread, so nobody talks over the bot." },
              { x: 81, y: 50, side: "left", title: "AI summary", body: "Why this lead hasn’t bought yet, in two lines, before you reply." },
            ],
          },
        },
      ],
    },
    {
      id: "reports",
      toc: "Reports",
      label: "Reports",
      blocks: [
        { type: "heading", text: "The full journey, from registration to rupees." },
        {
          type: "lead",
          primary:
            "Reports open on the funnel: registered, joined live, at the pitch, clicked Buy and bought, with the drop between each step. Below it sit AI-booked calls, attendance over time, revenue per day and how many messages and credits each channel used.",
        },
        { type: "figure", figure: { kind: "crop", image: reports, top: 0, height: 0.95 } },
      ],
    },
    {
      id: "summary",
      toc: "Summary",
      label: "Summary",
      blocks: [
        {
          type: "summary",
          body: "LiveLoop turns one recording into a webinar that runs itself: it plays live on the clock, sells at the right minute, and follows up with every lead based on what they actually watched. My job was to make a dense, data-heavy product feel calm, from the first wizard step to the live inbox.",
          accent: "Record once. Go live forever.",
        },
      ],
    },
  ],
  showcase: {
    title: "Try LiveLoop yourself.",
    body: "Move between the app’s pages with its own navbar, then create a webinar through all nine wizard steps to publishing, using the real screens from the design file.",
    link: { label: "Open the prototype", href: "/work/webinar-platform/prototype/" },
    image: schedule,
    grid: { caption: "More screens · click any to zoom", images: [list, schedule, offer, customise, train, attendance, offers, inbox, setter, reports] },
  },
  next: { slug: "consoldata-website", title: "ConSolData Website" },
};
