import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/program")({
  head: () => ({
    meta: [
      { title: "Program · AHA & DS 2026" },
      {
        name: "description",
        content:
          "Four-day scientific program of the AHA & DS 2026 conference at IIT Madras: plenary lectures, contributed talks and poster sessions.",
      },
      { property: "og:title", content: "Program · AHA & DS 2026" },
      {
        property: "og:description",
        content: "Plenary lectures, contributed talks and poster sessions, 15–18 December 2026.",
      },
    ],
  }),
  component: ProgramPage,
});

const SCHEDULE_URL =
  "https://drive.google.com/file/d/1P1Arv0ex4m9HgXSz47RfG6KP4ewnKFm-/view?usp=sharing";

const ABSTRACTS_URL =
  "https://drive.google.com/file/d/1IzNfPXPsqfyRHuLvMzkpEyIO-sHP4k0m/view?usp=sharing";

const days = [
  {
    date: "Tuesday · 15 December",
    items: [
      {
        time: "09:00 - 10:30",
        category: "Registration & Inauguration",
        chair: "TBD",
        topic: "TBD",
      },
      { time: "10:30 - 11:30", category: "Plenary Lecture I", chair: "TBD", topic: "TBD" },
      { time: "11:30 - 11:45", category: "Tea Break", chair: "—", topic: "—" },
      { time: "11:45 - 12:45", category: "Plenary Lecture II", chair: "TBD", topic: "TBD" },
      { time: "12:45 - 14:30", category: "Lunch Break", chair: "—", topic: "—" },
      {
        time: "14:30 - 16:00",
        category: "Contributed Talks (Parallel)",
        chair: "TBD",
        topic: "TBD",
      },
      { time: "16:00 - 16:30", category: "Tea Break", chair: "—", topic: "—" },
      { time: "16:30 - 17:30", category: "Felicitation Session", chair: "TBD", topic: "TBD" },
      { time: "17:30 onwards", category: "Welcome Reception", chair: "—", topic: "—" },
    ],
  },
  {
    date: "Wednesday · 16 December",
    items: [
      { time: "09:30 - 10:30", category: "Plenary Lecture III", chair: "TBD", topic: "TBD" },
      { time: "10:30 - 10:45", category: "Tea Break", chair: "—", topic: "—" },
      { time: "10:45 - 11:45", category: "Plenary Lecture IV", chair: "TBD", topic: "TBD" },
      { time: "11:45 - 12:00", category: "Short Break", chair: "—", topic: "—" },
      { time: "12:00 - 13:00", category: "Contributed Talks", chair: "TBD", topic: "TBD" },
      { time: "13:00 - 14:30", category: "Lunch Break", chair: "—", topic: "—" },
      {
        time: "14:30 - 16:00",
        category: "Contributed Talks (Parallel)",
        chair: "TBD",
        topic: "TBD",
      },
      { time: "16:00 - 16:30", category: "Tea Break", chair: "—", topic: "—" },
      { time: "16:30 - 18:00", category: "Poster Session I", chair: "TBD", topic: "TBD" },
    ],
  },
  {
    date: "Thursday · 17 December",
    items: [
      { time: "09:30 - 10:30", category: "Plenary Lecture V", chair: "TBD", topic: "TBD" },
      { time: "10:30 - 10:45", category: "Tea Break", chair: "—", topic: "—" },
      { time: "10:45 - 11:45", category: "Plenary Lecture VI", chair: "TBD", topic: "TBD" },
      { time: "11:45 - 12:00", category: "Short Break", chair: "—", topic: "—" },
      { time: "12:00 - 13:00", category: "Contributed Talks", chair: "TBD", topic: "TBD" },
      { time: "13:00 - 14:30", category: "Lunch Break", chair: "—", topic: "—" },
      {
        time: "14:30 - 16:00",
        category: "Contributed Talks (Parallel)",
        chair: "TBD",
        topic: "TBD",
      },
      { time: "16:00 - 16:30", category: "Tea Break", chair: "—", topic: "—" },
      { time: "16:30 - 18:00", category: "Poster Session II", chair: "TBD", topic: "TBD" },
      { time: "19:00 onwards", category: "Conference Banquet", chair: "—", topic: "—" },
    ],
  },
  {
    date: "Friday · 18 December",
    items: [
      { time: "09:30 - 10:30", category: "Plenary Lecture VII", chair: "TBD", topic: "TBD" },
      { time: "10:30 - 10:45", category: "Tea Break", chair: "—", topic: "—" },
      { time: "10:45 - 11:45", category: "Plenary Lecture VIII", chair: "TBD", topic: "TBD" },
      { time: "11:45 - 12:00", category: "Short Break", chair: "—", topic: "—" },
      {
        time: "12:00 - 13:00",
        category: "Concluding Remarks & Vote of Thanks",
        chair: "TBD",
        topic: "TBD",
      },
    ],
  },
];

function ProgramPage() {
  return (
    <div className="container-prose py-20 text-center">
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-primary">Schedule</h1>
      <a
        href={SCHEDULE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex items-center border border-primary px-7 py-3 text-xs uppercase tracking-[0.22em] text-primary font-semibold transition-colors hover:bg-primary hover:text-primary-foreground"
      >
        View Schedule
      </a>

      <h2 className="mt-24 font-serif text-4xl md:text-5xl font-semibold text-primary">
        Book of Abstracts
      </h2>
      <a
        href={ABSTRACTS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex items-center border border-primary px-7 py-3 text-xs uppercase tracking-[0.22em] text-primary font-semibold transition-colors hover:bg-primary hover:text-primary-foreground"
      >
        View Abstracts
      </a>
    </div>
  );
}
