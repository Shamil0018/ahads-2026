import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";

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
  "https://drive.google.com/file/d/1r5WQ_l2vyWRMW6HjDd8F_lgGjPddUk6l/view?usp=sharing";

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
    <div className="container-prose py-20">
      <PageHeader
        eyebrow="Scientific Program"
        title="Four Days of Lectures, Talks and Discussions"
        intro=""
      />

      <div className="max-w-xl mx-auto mt-16 text-center">
        <div className="border border-border/80 bg-secondary/20 p-12 shadow-soft rounded-sm backdrop-blur-sm relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 via-transparent to-transparent opacity-50" />
          <div className="flex justify-between items-baseline mb-5 text-xs uppercase tracking-[0.25em] text-accent font-semibold border-b border-border/60 pb-3">
            <span>Schedule</span>
            <span className="font-sans text-[0.72rem] tracking-[0.1em] font-bold text-foreground/80">
              15–18th Dec
            </span>
          </div>
          <h2 className="font-serif text-3xl text-primary font-bold mb-4">Schedule Available</h2>
          <div className="rule-gold w-20 mx-auto my-5" />
          <p className="text-muted-foreground text-sm leading-relaxed">
            The schedule can be accessed via the link below.
          </p>
          <a
            href={SCHEDULE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="relative mt-8 inline-flex items-center border border-primary px-7 py-3 text-xs uppercase tracking-[0.22em] text-primary font-semibold transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            View Schedule
          </a>
        </div>
      </div>
    </div>
  );
}
