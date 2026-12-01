import Image from "next/image";
import { images } from "@/data/images";
import { cn } from "@/lib/utils";

/**
 * Coded interface previews for concept projects.
 * Rendered entirely on the server (no client JS). Everything inside
 * `.mockup-screen` is sized in `em`, and the root font-size is set in
 * container-query units, so the whole UI scales crisply with the card.
 */

function Img({ name, className, sizes = "40vw", cover = false }) {
  const img = images[name];
  const frame = cover ? "absolute inset-0" : "relative";
  if (!img) return <div className={cn(frame, "bg-stone", className)} />;
  return (
    <div className={cn(frame, "overflow-hidden bg-stone", className)}>
      <Image src={img.src} alt="" fill sizes={sizes} className="object-cover" />
    </div>
  );
}

const Bar = ({ w = "60%", className }) => (
  <span className={cn("block h-[0.45em] rounded-full bg-current opacity-15", className)} style={{ width: w }} />
);

function BrowserFrame({ project, children, className }) {
  const domain = `${project.slug} · concept preview`;
  return (
    <div
      className={cn(
        "mockup overflow-hidden rounded-[6px] border border-black/10 bg-white shadow-[0_30px_80px_-40px_rgba(23,23,23,0.45)]",
        className
      )}
    >
      <div className="mockup-screen">
        <div className="flex items-center gap-[0.5em] border-b border-black/5 bg-[#f6f5f2] px-[0.9em] py-[0.6em]">
          <span className="size-[0.6em] rounded-full bg-[#e5e2da]" />
          <span className="size-[0.6em] rounded-full bg-[#e5e2da]" />
          <span className="size-[0.6em] rounded-full bg-[#e5e2da]" />
          <span className="mx-auto rounded-[0.3em] bg-white px-[2.2em] py-[0.18em] text-[0.7em] text-neutral-400">
            {domain}
          </span>
        </div>
        <div className="aspect-[16/10] overflow-hidden text-neutral-900">{children}</div>
      </div>
    </div>
  );
}

function TopNav({ brand, accent, links = ["Explore", "About", "Contact"], cta = "Get started", dark = false }) {
  return (
    <div className={cn("flex items-center justify-between px-[1.6em] py-[0.9em]", dark && "text-white")}>
      <span className="text-[0.95em] font-semibold tracking-[-0.02em]">{brand}</span>
      <span className="hidden gap-[1.4em] text-[0.72em] opacity-70 sm:flex">
        {links.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </span>
      <span className="rounded-full px-[0.9em] py-[0.35em] text-[0.68em] font-medium text-white" style={{ background: accent }}>
        {cta}
      </span>
    </div>
  );
}

/* ─────────────────────────────── Variants ─────────────────────────────── */

function Listings({ p }) {
  const { accent, tint, brand } = p.mockup;
  return (
    <div className="flex h-full flex-col" style={{ background: tint }}>
      <TopNav brand={brand} accent={accent} links={["Buy", "Rent", "Sell", "Agents"]} cta="Enquire" />
      <div className="relative mx-[1.6em] h-[38%] overflow-hidden rounded-[0.6em]">
        <Img name={p.heroImage} cover />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <p className="absolute bottom-[2.4em] left-[1.2em] text-[1.35em] font-semibold leading-tight tracking-[-0.03em] text-white">
          Find a home that fits
        </p>
        <div className="absolute bottom-[0.8em] left-[1.2em] right-[1.2em] flex items-center gap-[0.6em] rounded-[0.4em] bg-white px-[0.8em] py-[0.45em] text-[0.68em] text-neutral-500">
          <span className="flex-1">Location · Any</span>
          <span className="flex-1">Budget · Any</span>
          <span className="flex-1">Bedrooms · 3+</span>
          <span className="rounded-[0.3em] px-[0.8em] py-[0.2em] text-white" style={{ background: accent }}>
            Search
          </span>
        </div>
      </div>
      <div className="mt-[1em] grid flex-1 grid-cols-3 gap-[0.8em] px-[1.6em] pb-[1.2em]">
        {p.gallery.map((g, i) => (
          <div key={g} className="flex flex-col overflow-hidden rounded-[0.5em] bg-white">
            <Img name={g} className="flex-1" sizes="15vw" />
            <div className="space-y-[0.35em] p-[0.6em]">
              <p className="text-[0.72em] font-semibold">{["Villa Serene", "Dusk House", "Palm Court"][i]}</p>
              <p className="text-[0.62em] text-neutral-500">{["4 bd · Pool", "3 bd · Garden", "5 bd · Sea view"][i]}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Booking({ p }) {
  const { accent, tint, brand } = p.mockup;
  const days = Array.from({ length: 28 }, (_, i) => i + 1);
  const busy = new Set([3, 4, 9, 15, 16, 22, 23]);
  return (
    <div className="flex h-full" style={{ background: tint }}>
      <div className="flex w-[22%] flex-col gap-[0.9em] border-r border-black/5 bg-white p-[1.1em]">
        <span className="text-[0.95em] font-semibold tracking-[-0.02em]">{brand}</span>
        {["Appointments", "Doctors", "Patients", "Reminders"].map((l, i) => (
          <span
            key={l}
            className={cn("rounded-[0.35em] px-[0.6em] py-[0.35em] text-[0.68em]", i === 0 ? "text-white" : "text-neutral-500")}
            style={i === 0 ? { background: accent } : undefined}
          >
            {l}
          </span>
        ))}
      </div>
      <div className="flex-1 p-[1.2em]">
        <div className="flex items-center gap-[0.8em]">
          <Img name="doctorPhone" className="size-[2.6em] rounded-full" sizes="5vw" />
          <div>
            <p className="text-[0.85em] font-semibold">Dr. A. Rao · General Physician</p>
            <p className="text-[0.65em] text-neutral-500">Choose a date and time</p>
          </div>
        </div>
        <div className="mt-[1em] grid grid-cols-[1.4fr_1fr] gap-[1em]">
          <div className="rounded-[0.5em] bg-white p-[0.8em]">
            <p className="mb-[0.5em] text-[0.68em] font-semibold">March</p>
            <div className="grid grid-cols-7 gap-[0.3em]">
              {days.map((d) => (
                <span
                  key={d}
                  className={cn(
                    "grid aspect-square place-items-center rounded-[0.3em] text-[0.58em]",
                    d === 12 ? "text-white" : busy.has(d) ? "text-neutral-300 line-through" : "bg-neutral-50"
                  )}
                  style={d === 12 ? { background: accent } : undefined}
                >
                  {d}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-[0.45em]">
            {["09:30", "10:15", "11:00", "14:30", "16:00"].map((t, i) => (
              <div
                key={t}
                className={cn(
                  "rounded-[0.4em] border px-[0.7em] py-[0.45em] text-[0.68em]",
                  i === 2 ? "border-transparent text-white" : "border-black/10 bg-white"
                )}
                style={i === 2 ? { background: accent } : undefined}
              >
                {t} {i === 2 && "· Selected"}
              </div>
            ))}
            <div className="mt-[0.6em] rounded-[0.4em] bg-neutral-900 py-[0.5em] text-center text-[0.68em] text-white">
              Confirm booking
            </div>
          </div>
        </div>
        <div className="mt-[1em] rounded-[0.5em] bg-white p-[0.8em]">
          <p className="text-[0.68em] font-semibold">Today&apos;s appointments</p>
          <div className="mt-[0.5em] divide-y divide-black/5">
            {[
              ["09:30", "R. Mehta", "Follow-up", "Checked in"],
              ["10:15", "S. Iyer", "Consultation", "Confirmed"],
              ["11:00", "New patient", "First visit", "Booked online"],
            ].map(([t, n, k, s]) => (
              <div key={t} className="grid grid-cols-[3.5em_1fr_1fr_auto] items-center gap-[0.6em] py-[0.4em] text-[0.62em]">
                <span className="font-semibold">{t}</span>
                <span>{n}</span>
                <span className="text-neutral-500">{k}</span>
                <span className="rounded-full px-[0.7em] py-[0.15em]" style={{ background: `${accent}1a`, color: accent }}>
                  {s}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Store({ p }) {
  const { accent, tint, brand } = p.mockup;
  const items = [
    { img: "headphonesProduct", name: "Studio Headphones", price: "₹8,490" },
    { img: "watchProduct", name: "Minimal Watch", price: "₹5,990" },
    { img: "sneakerProduct", name: "Run Lite", price: "₹4,250" },
  ];
  return (
    <div className="flex h-full flex-col" style={{ background: tint }}>
      <TopNav brand={brand} accent={accent} links={["New", "Audio", "Wearables", "Sale"]} cta="Cart · 2" />
      <div className="flex items-end justify-between px-[1.6em] pb-[0.8em] pt-[0.4em]">
        <p className="text-[1.45em] font-semibold leading-none tracking-[-0.035em]">New this season</p>
        <span className="flex gap-[0.4em] text-[0.62em]">
          {["All", "Audio", "Watches", "Shoes"].map((c, i) => (
            <span key={c} className={cn("rounded-full border px-[0.7em] py-[0.2em]", i === 0 ? "border-neutral-900 bg-neutral-900 text-white" : "border-black/15")}>
              {c}
            </span>
          ))}
        </span>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-[0.8em] px-[1.6em] pb-[1.2em]">
        {items.map((it) => (
          <div key={it.name} className="flex flex-col overflow-hidden rounded-[0.4em] bg-white">
            <Img name={it.img} className="flex-1" sizes="15vw" />
            <div className="flex items-center justify-between p-[0.6em]">
              <div>
                <p className="text-[0.7em] font-semibold">{it.name}</p>
                <p className="text-[0.64em] text-neutral-500">{it.price}</p>
              </div>
              <span className="grid size-[1.6em] place-items-center rounded-full text-[0.7em] text-white" style={{ background: accent }}>
                +
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Hotel({ p }) {
  const { accent, brand } = p.mockup;
  return (
    <div className="relative h-full">
      <Img name={p.heroImage} cover sizes="50vw" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black/55" />
      <div className="relative flex h-full flex-col">
        <TopNav brand={brand} accent={accent} links={["Rooms", "Dining", "Spa", "Offers"]} cta="Book a stay" dark />
        <div className="mt-[8%] px-[1.6em] text-white">
          <p className="text-[0.65em] uppercase tracking-[0.2em] opacity-80">Boutique hotel & retreat</p>
          <p className="mt-[0.3em] max-w-[70%] font-serif text-[2.3em] italic leading-[1]">Slow mornings, warm evenings.</p>
        </div>
        <div className="mx-[1.6em] mb-[1.4em] mt-auto grid grid-cols-4 items-center gap-[0.8em] rounded-[0.5em] bg-white p-[0.8em] text-[0.66em]">
          {[
            ["Check in", "12 Mar"],
            ["Check out", "15 Mar"],
            ["Guests", "2 adults"],
          ].map(([k, v]) => (
            <div key={k}>
              <p className="text-neutral-400">{k}</p>
              <p className="font-semibold">{v}</p>
            </div>
          ))}
          <span className="rounded-[0.4em] py-[0.7em] text-center font-medium text-white" style={{ background: accent }}>
            Check availability
          </span>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ p }) {
  const { accent, tint, brand } = p.mockup;
  const bars = [40, 62, 48, 75, 58, 88, 70, 94, 66, 80, 72, 90];
  return (
    <div className="flex h-full" style={{ background: tint }}>
      <div className="flex w-[19%] flex-col gap-[0.7em] bg-neutral-900 p-[1em] text-white">
        <span className="text-[0.9em] font-semibold tracking-[-0.02em]">{brand}</span>
        {["Overview", "Tasks", "Team", "Reports", "Settings"].map((l, i) => (
          <span key={l} className={cn("rounded-[0.35em] px-[0.55em] py-[0.32em] text-[0.64em]", i === 0 ? "bg-white/15" : "opacity-60")}>
            {l}
          </span>
        ))}
      </div>
      <div className="flex-1 space-y-[0.8em] p-[1.1em]">
        <div className="flex items-center justify-between">
          <p className="text-[1em] font-semibold tracking-[-0.02em]">Good morning, Priya</p>
          <span className="rounded-full px-[0.8em] py-[0.3em] text-[0.62em] text-white" style={{ background: accent }}>
            + New task
          </span>
        </div>
        <div className="grid grid-cols-3 gap-[0.7em]">
          {[
            ["Open tasks", "24"],
            ["Due this week", "9"],
            ["Completed", "61"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-[0.5em] bg-white p-[0.7em]">
              <p className="text-[0.6em] text-neutral-500">{k}</p>
              <p className="text-[1.25em] font-semibold tracking-[-0.03em]">{v}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-[1.5fr_1fr] gap-[0.7em]">
          <div className="rounded-[0.5em] bg-white p-[0.8em]">
            <p className="text-[0.64em] font-semibold">Throughput</p>
            <div className="mt-[0.6em] flex h-[6.5em] items-end gap-[0.35em]">
              {bars.map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t-[0.2em]"
                  style={{ height: `${h}%`, background: i === bars.length - 1 ? accent : `${accent}33` }}
                />
              ))}
            </div>
          </div>
          <div className="space-y-[0.4em] rounded-[0.5em] bg-white p-[0.8em]">
            <p className="text-[0.64em] font-semibold">Today</p>
            {["Review homepage copy", "API auth tests", "Client call · 3pm"].map((t, i) => (
              <div key={t} className="flex items-center gap-[0.5em] text-[0.6em]">
                <span className="size-[0.9em] rounded-[0.2em] border" style={i === 0 ? { background: accent, borderColor: accent } : { borderColor: "#d4d4d4" }} />
                <span className={i === 0 ? "text-neutral-400 line-through" : ""}>{t}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[0.5em] bg-white p-[0.8em]">
          <div className="flex items-center justify-between">
            <p className="text-[0.64em] font-semibold">Team workload</p>
            <p className="text-[0.56em] text-neutral-400">This week</p>
          </div>
          <div className="mt-[0.4em] divide-y divide-black/5">
            {[
              ["Priya S.", "Manager", 8, 72],
              ["Arjun K.", "Developer", 11, 90],
              ["Meera N.", "Designer", 5, 45],
            ].map(([n, r, c, w]) => (
              <div key={n} className="grid grid-cols-[1fr_1fr_2.5em_2fr] items-center gap-[0.6em] py-[0.4em] text-[0.6em]">
                <span className="font-medium">{n}</span>
                <span className="text-neutral-500">{r}</span>
                <span>{c}</span>
                <span className="h-[0.45em] overflow-hidden rounded-full bg-neutral-100">
                  <span className="block h-full rounded-full" style={{ width: `${w}%`, background: accent }} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Corporate({ p }) {
  const { accent, tint, brand } = p.mockup;
  return (
    <div className="flex h-full flex-col" style={{ background: tint }}>
      <TopNav brand={brand} accent={accent} links={["Services", "Projects", "Company", "Careers"]} cta="Request a quote" />
      <div className="grid flex-1 grid-cols-[1.05fr_1fr] gap-[1.2em] px-[1.6em] pb-[1.4em]">
        <div className="flex flex-col justify-center">
          <p className="text-[0.62em] uppercase tracking-[0.18em]" style={{ color: accent }}>
            Commercial · Residential · Infrastructure
          </p>
          <p className="mt-[0.5em] text-[1.9em] font-semibold leading-[1] tracking-[-0.04em]">
            Built right. Delivered on schedule.
          </p>
          <div className="mt-[0.9em] space-y-[0.45em] text-neutral-900">
            <Bar w="90%" />
            <Bar w="72%" />
          </div>
          <div className="mt-[1em] flex gap-[0.6em] text-[0.64em]">
            <span className="rounded-[0.3em] px-[0.9em] py-[0.45em] text-white" style={{ background: accent }}>
              Our projects
            </span>
            <span className="rounded-[0.3em] border border-black/20 px-[0.9em] py-[0.45em]">Services</span>
          </div>
        </div>
        <div className="grid grid-cols-2 grid-rows-2 gap-[0.5em]">
          <Img name={p.gallery[0]} className="col-span-2 rounded-[0.4em]" sizes="25vw" />
          <Img name={p.gallery[1]} className="rounded-[0.4em]" sizes="12vw" />
          <Img name={p.gallery[2]} className="rounded-[0.4em]" sizes="12vw" />
        </div>
      </div>
    </div>
  );
}

function Learning({ p }) {
  const { accent, tint, brand } = p.mockup;
  const courses = [
    { t: "Product Design Basics", pct: 72, img: "studyDesk" },
    { t: "Writing for the Web", pct: 38, img: "writingNotes" },
    { t: "Intro to Analytics", pct: 90, img: "onlineLesson" },
  ];
  return (
    <div className="flex h-full flex-col" style={{ background: tint }}>
      <TopNav brand={brand} accent={accent} links={["Courses", "My learning", "Community"]} cta="Resume" />
      <div className="px-[1.6em]">
        <p className="text-[1.3em] font-semibold tracking-[-0.03em]">Continue learning</p>
        <p className="text-[0.64em] text-neutral-500">3 courses in progress · next lesson ready</p>
      </div>
      <div className="mt-[0.9em] grid flex-1 grid-cols-3 gap-[0.8em] px-[1.6em] pb-[1.3em]">
        {courses.map((c) => (
          <div key={c.t} className="flex flex-col overflow-hidden rounded-[0.5em] bg-white">
            <Img name={c.img} className="h-[48%]" sizes="15vw" />
            <div className="flex flex-1 flex-col p-[0.65em]">
              <p className="text-[0.7em] font-semibold leading-tight">{c.t}</p>
              <div className="mt-auto">
                <div className="h-[0.4em] overflow-hidden rounded-full bg-neutral-100">
                  <div className="h-full rounded-full" style={{ width: `${c.pct}%`, background: accent }} />
                </div>
                <p className="mt-[0.3em] text-[0.58em] text-neutral-500">{c.pct}% complete</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Events({ p }) {
  const { accent, brand } = p.mockup;
  const evs = [
    { img: "conferenceStage", d: "14", m: "MAR", t: "Product Summit", s: "Conference · 320 seats" },
    { img: "concertCrowd", d: "22", m: "MAR", t: "Night Sessions", s: "Live music · Few left" },
    { img: "eventHall", d: "05", m: "APR", t: "Founders Dinner", s: "Networking · 80 seats" },
  ];
  return (
    <div className="flex h-full flex-col bg-white">
      <TopNav brand={brand} accent={accent} links={["Discover", "Organise", "Tickets"]} cta="Create event" />
      <div className="relative mx-[1.6em] h-[34%] overflow-hidden rounded-[0.6em]">
        <Img name={p.heroImage} cover sizes="45vw" />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute bottom-[0.9em] left-[1.1em] text-white">
          <p className="text-[0.6em] uppercase tracking-[0.2em] opacity-80">Featured · 14 March</p>
          <p className="text-[1.4em] font-semibold tracking-[-0.03em]">Product Summit</p>
        </div>
        <span className="absolute bottom-[1em] right-[1.1em] rounded-full px-[0.9em] py-[0.35em] text-[0.64em] text-white" style={{ background: accent }}>
          Register
        </span>
      </div>
      <div className="mt-[0.9em] flex-1 space-y-[0.5em] px-[1.6em] pb-[1.2em]">
        {evs.map((e) => (
          <div key={e.t} className="flex items-center gap-[0.8em] rounded-[0.45em] border border-black/5 p-[0.45em]">
            <div className="w-[2.6em] text-center leading-none">
              <p className="text-[1.05em] font-semibold">{e.d}</p>
              <p className="text-[0.55em] tracking-[0.12em]" style={{ color: accent }}>
                {e.m}
              </p>
            </div>
            <Img name={e.img} className="h-[2.4em] w-[3.6em] rounded-[0.3em]" sizes="8vw" />
            <div className="flex-1">
              <p className="text-[0.7em] font-semibold">{e.t}</p>
              <p className="text-[0.6em] text-neutral-500">{e.s}</p>
            </div>
            <span className="text-[0.62em] text-neutral-400">Tickets →</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const VARIANTS = {
  listings: Listings,
  booking: Booking,
  store: Store,
  hotel: Hotel,
  dashboard: Dashboard,
  corporate: Corporate,
  learning: Learning,
  events: Events,
};

export default function ProjectMockup({ project, className }) {
  const View = VARIANTS[project.mockup.variant] || Listings;
  return (
    <BrowserFrame project={project} className={className}>
      <div role="img" aria-label={`Interface concept for ${project.name}: ${project.type}`} className="h-full">
        <View p={project} />
      </div>
    </BrowserFrame>
  );
}
