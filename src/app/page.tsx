import Link from "next/link";

const BRAND = process.env.NEXT_PUBLIC_BRAND_NAME || "XChat CRM";
const SUPPORT_WHATSAPP = (process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP || "").replace(/\D/g, "");

const features = [
  ["Bulk Broadcast", "Send offers, updates and reminders to your customers with approved WhatsApp templates, with delivery and read reports."],
  ["Shared Inbox", "Your whole team replies from one WhatsApp number. Assign chats, add notes, and never miss a lead."],
  ["Contacts & Tags", "Import contacts from CSV, organise them with tags, and send the right message to the right people."],
  ["Automations", "Automatic welcome messages, keyword replies and follow-ups, so customers get answers even after hours."],
  ["Sales Pipeline", "Track every lead on a Kanban board, from New to Won, with your full sales pipeline in one place."],
  ["Reports", "See how many messages were sent, read and replied to, clearly on one dashboard."],
  ["AI Auto-Reply", "An AI assistant trained on your business answers customer questions 24×7, and hands the chat to your team when it is not sure."],
];

const plans = [
  { name: "Starter", price: "₹999", note: "/month onwards", highlight: false,
    points: ["1 WhatsApp number", "Shared inbox (5 users)", "Contacts and tags", "Broadcast campaigns", "Quick replies"] },
  { name: "Growth", price: "₹1,999", note: "/month onwards", highlight: true,
    points: ["Everything in Starter", "Unlimited team members", "Automations and follow-ups", "Sales pipeline", "Setup help included"] },
  { name: "Business", price: "Custom", note: "based on your volume", highlight: false,
    points: ["Multiple WhatsApp numbers", "Dedicated account manager", "API access", "Priority support", "Custom automation setup"] },
];

const addons = [
  ["AI Auto-Reply (24×7 answers)", "₹499/mo"],
  ["Chatbot menu (press 1 for prices…)", "₹799/mo"],
  ["Website order updates + cart reminders", "₹999/mo"],
  ["Payment links in chat", "₹299/mo"],
  ["Campaign management (4 campaigns)", "₹1,499/mo"],
  ["Click-to-WhatsApp ad setup", "₹999/ad"],
  ["Extra WhatsApp number", "₹499/mo"],
  ["One-time setup (number, Meta, 3 templates, training)", "₹1,499"],
];

const faqs = [
  ["Does this run on the official WhatsApp API?",
   "Yes. It runs on Meta's official WhatsApp Business (Cloud) API, so there is no number-ban risk like unofficial tools, as long as Meta's rules are followed."],
  ["Who can I send bulk messages to?",
   "Only customers who have opted in to receive messages from you. Sending spam without permission breaks Meta's rules and can get your number restricted."],
  ["What do messages cost?",
   "Meta charges per message, depending on category and country, and bills your own Meta account directly. We add 0% markup on message charges — you only pay our plan fee."],
  ["How does the free trial work?",
   "Every new account gets 7 days free with all Starter features. No card needed. After 7 days, choose a plan to continue — your chats, contacts and settings stay saved."],
  ["I am not technical. What happens then?",
   "No problem. We help you connect your WhatsApp Business number, get your templates approved, and run your first campaign."],
];

export default function LandingPage() {
  const whatsappHref = SUPPORT_WHATSAPP
    ? `https://wa.me/${SUPPORT_WHATSAPP}?text=${encodeURIComponent(
        `Hello, I would like to know more about the ${BRAND} WhatsApp CRM service.`
      )}`
    : "/signup";

  return (
    <main className="min-h-screen bg-[#07130d] text-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-lg font-black">W</div>
          <span className="text-lg font-bold tracking-tight">{BRAND}</span>
        </div>
        <nav className="flex items-center gap-3 text-sm">
          <a href="#features" className="hidden text-emerald-100/80 hover:text-white sm:block">Features</a>
          <a href="#pricing" className="hidden text-emerald-100/80 hover:text-white sm:block">Pricing</a>
          <Link href="/login" className="rounded-full border border-white/20 px-4 py-2 font-medium hover:bg-white/10">Login</Link>
          <Link href="/signup" className="rounded-full bg-emerald-500 px-4 py-2 font-semibold hover:bg-emerald-400">Get started</Link>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-16 pt-10 text-center sm:pt-16">
        <p className="mx-auto inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-300">
          Official WhatsApp Business API
        </p>
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-6xl">
          WhatsApp bulk messaging, <span className="text-emerald-400">without the fear of a number ban</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-emerald-50/75 sm:text-lg">
          Send offers, reminders and updates to your customers, manage every chat in one inbox,
          and track each lead through to a sale. We handle the setup, you run the business.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href={whatsappHref} className="rounded-full bg-emerald-500 px-7 py-3.5 font-semibold shadow-lg shadow-emerald-500/25 hover:bg-emerald-400">
            Chat with us on WhatsApp
          </a>
          <Link href="/signup" className="rounded-full border border-white/25 px-7 py-3.5 font-semibold hover:bg-white/10">
            Create a free account
          </Link>
        </div>
        <p className="mt-4 text-xs text-emerald-50/50">
          Messages can only be sent to opted-in customers, as required by Meta's rules.
        </p>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-center text-3xl font-extrabold">Your entire WhatsApp business in one place</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([title, text]) => (
            <article key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <h3 className="text-lg font-bold text-emerald-300">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-emerald-50/75">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-center text-3xl font-extrabold">How does it work?</h2>
        <ol className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-3">
          {[
            ["1. Talk to us", "Tell us about your business on WhatsApp and we will suggest the right plan."],
            ["2. We set it up", "Your WhatsApp Business number gets connected and your first template approved."],
            ["3. Run your campaign", "Upload contacts, send your broadcast, and manage replies in the inbox."],
          ].map(([title, text]) => (
            <li key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <h3 className="font-bold text-emerald-300">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-emerald-50/75">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-center text-3xl font-extrabold">Simple pricing</h2>
        <p className="mx-auto mt-4 w-fit rounded-full bg-emerald-500 px-5 py-2 text-center text-sm font-bold text-emerald-950">
          7 days FREE trial — no card needed
        </p>
        <p className="mt-3 text-center text-sm text-emerald-50/60">
          0% markup on WhatsApp message charges: Meta bills your account directly. All prices + 18% GST.
        </p>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <article key={plan.name} className={`rounded-3xl border p-7 ${plan.highlight ? "border-emerald-400/60 bg-emerald-400/10" : "border-white/10 bg-white/[0.04]"}`}>
              <h3 className="font-bold uppercase tracking-wide text-emerald-300">{plan.name}</h3>
              <p className="mt-4 text-4xl font-black">
                {plan.price}
                <span className="ml-2 align-middle text-sm font-medium text-emerald-50/60">{plan.note}</span>
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-emerald-50/85">
                {plan.points.map((point) => <li key={point}>✓ {point}</li>)}
              </ul>
              <a href={whatsappHref} className="mt-7 block rounded-full bg-emerald-500 py-3 text-center font-semibold hover:bg-emerald-400">
                Talk to us about this plan
              </a>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-white/10 bg-white/[0.04] p-7">
          <h3 className="font-bold uppercase tracking-wide text-emerald-300">Add-ons</h3>
          <ul className="mt-4 divide-y divide-white/10 text-sm text-emerald-50/85">
            {addons.map(([name, price]) => (
              <li key={name} className="flex justify-between gap-4 py-2.5">
                <span>{name}</span>
                <span className="whitespace-nowrap font-semibold">{price}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-12">
        <h2 className="text-center text-3xl font-extrabold">Frequently asked questions</h2>
        <div className="mt-8 space-y-4">
          {faqs.map(([q, a]) => (
            <details key={q} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p className="mt-3 text-sm leading-relaxed text-emerald-50/75">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-emerald-50/55">
        <p>{BRAND} — WhatsApp CRM service. WhatsApp is a trademark of Meta; this service uses the official WhatsApp Business API.</p>
        <p className="mt-2">
          <Link href="/login" className="underline hover:text-white">Login</Link>
          {" · "}
          <Link href="/signup" className="underline hover:text-white">Create account</Link>
          {" · "}
          <Link href="/privacy" className="underline hover:text-white">Privacy Policy</Link>
        </p>
      </footer>
    </main>
  );
}
