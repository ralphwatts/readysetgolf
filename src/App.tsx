import { useState, useEffect } from "react";
import {
  ArrowDown,
  createLucideIcon,
  ArrowUp,
  Truck,
  FlagTriangleRight,
  House,
  UsersRound,
  MapPin,
  Menu,
  X,
  Plus,
} from "lucide-react";

const survey =
  "https://docs.google.com/forms/d/e/1FAIpQLSdfjTqLSeKppyt5WKbqaL7XO0nwVnRrXaDYK97_V8Q0C52Hmw/viewform?usp=dialog";
const links = [
  ["home", "Home"],
  ["how", "How It Works"],
  ["events", "Events"],
  ["faq", "FAQs"],
];
const features = [
  { icon: Truck, title: "Delivery & Setup" },
  { icon: House, title: "Indoor & Outdoor" },
  { icon: FlagTriangleRight, title: "Realistic Gameplay" },
  { icon: UsersRound, title: "Solo & Multiplayer" },
];
const steps = [
  [
    "Plan your rental",
    "Choose your space, gather your group, and pick a date. Ahead of opening, use our interest form to tell us what you have in mind.",
  ],
  [
    "We bring the course",
    "We deliver the portable simulator and set up the screen, hitting area, and projection equipment at your location.",
  ],
  [
    "Tee off",
    "Practice your swing or take turns competing with friends. When you’re done, we pack up and take the equipment away.",
  ],
];
const events = [
  [
    "At-home practice",
    "Work on your drive in the backyard or turn a spacious garage into your own practice bay.",
  ],
  [
    "Parties & gatherings",
    "Give birthdays, family nights, and backyard get-togethers a little friendly competition.",
  ],
  [
    "Corporate events",
    "Get coworkers and clients playing together with a closest-to-the-pin challenge.",
  ],
];
const questions = [
  [
    "Can I book a rental now?",
    "We’re opening soon. Join the waitlist through our customer interest survey for grand opening offers. The survey is not a reservation.",
  ],
  [
    "What areas do you serve?",
    "We deliver and set up portable golf simulators at homes, businesses, and event venues throughout South Florida.",
  ],
  [
    "How much space do I need?",
    "You’ll need a flat area with enough clearance for a full golf swing, the enclosure, and a safe spot for spectators. Measure the width, depth, and overhead clearance of your space so the setup can be confirmed before booking.",
  ],
  [
    "Can I play indoors or outdoors?",
    "Yes. The portable setup works in open indoor spaces and outdoors in suitable weather. For outdoor events, plan for shade or evening play so the screen is easy to see.",
  ],
  [
    "Do I need golf experience?",
    "No. You can take your first swing, practice on your own, or play a multiplayer round with experienced golfers.",
  ],
  [
    "What are the rental rates?",
    "Rental pricing hasn’t been announced yet. Tell us about your preferred rental length and event in the customer interest survey to receive opening offers.",
  ],
];

const GolfPin = createLucideIcon("GolfPin", [
  ["path", { d: "M9 18V2", key: "pin" }],
  ["path", {
    d: "M9 3c4-3 7 3 13 1-3 5-9 3-13 7Z",
    fill: "currentColor",
    strokeWidth: 1.3,
    key: "pennant",
  }],
  ["path", { d: "M5 16.5C-3 19 6 23 14 21c4-1 3-3.5-1-4.5", key: "cup" }],
  ["circle", { cx: 20, cy: 14, r: 1.8, fill: "currentColor", stroke: "none", key: "ball" }],
]);

function Waitlist() {
  return (
    <a className="cta" href={survey} target="_blank" rel="noopener noreferrer">
      Join Waitlist <GolfPin size={20} aria-hidden="true" />
    </a>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    function update() {
      const visible = links.filter(
        ([id]) => document.getElementById(id)!.getBoundingClientRect().top <= 150,
      );
      setActive(visible.at(-1)?.[0] ?? "home");
    }
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        <div className="wrap flex items-center justify-between h-full">
          <a href="#home" onClick={() => setOpen(false)}>
            <img
              className="logo"
              src="/logo.webp"
              alt="Ready Set Golf home"
              width={900}
              height={300}
            />
          </a>
          <nav className={open ? "open" : ""} id="navigation">
            {links.map(([id, label]) => (
              <a
                key={id}
                href={"#" + id}
                aria-current={active === id ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <Waitlist />
            <button
              className="md:hidden"
              aria-controls="navigation"
              aria-expanded={open}
              aria-label="Toggle navigation"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main onClick={() => setOpen(false)}>
        <section id="home" className="hero">
          <img
            className="hero-photo"
            src="/backyard.webp"
            alt="Guests watching a portable golf simulator set up in a backyard at dusk"
            width={1536}
            height={864}
          />
          <div className="wrap">
            <div className="eyebrow flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
              <span className="flex items-center gap-3">
                <span className="dot" />
                Grand Opening Soon
              </span>
              <span className="flex items-center gap-2 text-white sm:border-l sm:border-white/30 sm:pl-5">
                <MapPin size={17} color="var(--lime)" aria-hidden="true" />
                Palm Beach County and South Florida
              </span>
            </div>
            <h1>Portable Golf Simulator Rentals in Palm Beach County</h1>
            <p className="slogan">
              Your Place. <em>Your Tee Time.</em>
            </p>
            <p>
              Premium portable golf simulator rentals delivered and set up at your home, party, or
              corporate event across Palm Beach County and South Florida.
            </p>
            <div className="actions flex items-center gap-4">
              <Waitlist />
              <a className="secondary" href="#how">
                How It Works <ArrowDown size={19} />
              </a>
            </div>
          </div>
        </section>
        <div className="features">
          <div className="wrap grid grid-cols-2 md:grid-cols-4">
            {features.map(({ icon: Icon, title }) => (
              <div key={title} className="flex items-center justify-center gap-4">
                <Icon size={34} strokeWidth={1.6} />
                {title}
              </div>
            ))}
          </div>
        </div>
        <section
          className="wrap block-section grid md:grid-cols-2 items-center gap-12 lg:gap-24"
          id="how"
        >
          <div>
            <div className="eyebrow">How it works</div>
            <h2>From setup to swing.</h2>
            {steps.map(([title, text], i) => (
              <div key={title} className="row flex gap-6">
                <span>0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
          <img
            src="/party.webp"
            loading="lazy"
            className="rounded-2xl w-full"
            alt="Friends watching a golfer play on a backyard simulator at dusk"
          />
        </section>
        <section id="events" className="bg-[#15131c]">
          <div className="wrap block-section">
            <div className="eyebrow">Events</div>
            <h2>Golf for every occasion.</h2>
            <div className="grid md:grid-cols-3 md:gap-12">
              {events.map(([title, text]) => (
                <div className="row" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="wrap block-section grid md:grid-cols-[2fr_3fr] gap-10" id="faq">
          <div>
            <div className="eyebrow">FAQs</div>
            <h2>Before you play.</h2>
          </div>
          <div>
            {questions.map(([q, a]) => (
              <details key={q} className="row">
                <summary className="flex items-center justify-between cursor-pointer gap-3">
                  {q}
                  <Plus className="shrink-0" />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="closing text-center">
          <div className="wrap block-section">
            <div className="eyebrow">Grand Opening Soon</div>
            <h2>Get first swing.</h2>
            <p>
              Take our short interest survey to join the waitlist for exclusive grand opening
              offers.
            </p>
            <Waitlist />
          </div>
        </section>
      </main>
      <footer className="wrap flex flex-col justify-between items-center gap-4 py-8 text-sm md:flex-row">
        <span>© {new Date().getFullYear()} Ready Set Golf</span>
        <span className="flex items-center gap-2">
          <MapPin size={16} color="var(--lime)" aria-hidden="true" />
          Proudly Serving South Florida
        </span>
        <a className="flex items-center gap-2" href="#home">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </>
  );
}
