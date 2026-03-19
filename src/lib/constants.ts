// src/lib/constants.ts
// List of real or popular developer events for use in EventCard

export interface Event {
  title: string;
  date: string; // ISO format
  location: string;
  time: string;
  image: string; // Path relative to public/images
  slug: string;
}

export const events: Event[] = [
  {
    title: "React Summit 2026",
    date: "2026-06-15",
    location: "Amsterdam, Netherlands",
    time: "09:00 AM",
    image: "/images/event1.png",
    slug: "The biggest React conference worldwide, bringing together thousands of React enthusiasts and experts.",
  },
  {
    title: "JSConf EU 2026",
    date: "2026-09-10",
    location: "Berlin, Germany",
    time: "09:00 AM",
    image: "/images/event2.png",
    slug: "A premier JavaScript conference with talks, workshops, and networking for the global JS community.",
  },
  {
    title: "HackMIT 2026",
    date: "2026-10-03",
    location: "Cambridge, MA, USA",
    time: "09:00 AM",
    image: "/images/event3.png",
    slug: "One of the largest undergraduate hackathons, hosted annually at MIT, attracting top student hackers worldwide.",
  },
  {
    title: "PyCon US 2026",
    date: "2026-05-01",
    location: "Pittsburgh, PA, USA",
    time: "09:00 AM",
    image: "/images/event4.png",
    slug: "The largest annual gathering for the Python community, featuring talks, tutorials, and development sprints.",
  },
  {
    title: "DevTernity 2026",
    date: "2026-12-04",
    location: "Riga, Latvia",
    time: "09:00 AM",
    image: "/images/event5.png",
    slug: "A leading software architecture conference focusing on coding, architecture, and leadership skills.",
  },
  {
    title: "Google I/O 2026",
    date: "2026-05-18",
    location: "Mountain View, CA, USA",
    time: "09:00 AM",
    image: "/images/event6.png",
    slug: "Google’s annual developer conference with keynotes, hands-on learning, and the latest product announcements.",
  }
];
