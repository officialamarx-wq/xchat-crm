import Link from "next/link";

const BRAND = process.env.NEXT_PUBLIC_BRAND_NAME || "XChat CRM";
const SUPPORT_WHATSAPP = (process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP || "").replace(/\D/g, "");

const features = [
  ["Bulk Broadcast", "Approved WhatsApp templates se apne customers ko offer, update aur reminder bhejo — delivery aur read report ke saath."],
  ["Shared Inbox", "Ek hi WhatsApp number par poori team reply kare. Har chat assign karo, notes lagao, koi lead miss nahi hogi."],
  ["Contacts & Tags", "CSV se contacts import karo, tags aur groups banao, aur sahi logo ko sahi message bhejo."],
  ["Automations", "Welcome message, keyword reply aur follow-up automatic. Raat ko bhi customer ko jawab milega."],
  ["Sales Pipeline", "Har lead ko Kanban board par track karo — New, Interested, Quoted, Won. Sales ka poora hisaab ek jagah."],
  ["Reports", "Kitne message gaye, kitne read hue, kitne reply aaye — sab dashboard par saaf dikhega."],
];

const plans = [
  { name: "Starter", price: "₹999", note: "/mahina se shuru", highlight: false,
    points: ["1 WhatsApp number", "Contacts + tags", "Broadcast campaigns", "Shared inbox (2 users)"] },
  { name: "Growth", price: "₹1,999", note: "/mahina se shuru", highlight: true,
    points: ["Sab Starter features", "Automations + follow-ups", "Sales pipeline", "Team inbox (5 users)", "Setup help included"] },
  { name: "Business", price: "Custom", note: "aapke volume ke hisaab se", highlight: false,
    points: ["Zyada numbers / zyada users", "API access", "Priority support", "Custom automation setup"] },
];

const faqs = [
  ["Kya ye official WhatsApp API par chalta hai?",
   "Haan. Ye Meta ke official WhatsApp Business (Cloud) API par chalta hai, isliye number ban hone ka risk unofficial tools jaisa nahi hota — bas Meta ke rules follow karne hote hain."],
  ["Bulk message kisko bhej sakte hain?",
   "Sirf un customers ko jinhone aapko message karne ki permission (opt-in) di ho. Bina permission ke spam bhejna Meta ke rules ke khilaf hai aur number restrict ho sakta hai."],
  ["Message ka kharcha kitna aata hai?",
   "Meta har template conversation ka charge leta hai (category aur country ke hisaab se). Hamari service fee usse alag hai. Setup ke time hum aapko exact estimate bana kar denge."],
  ["Mujhe technical setup aata nahi, kya hoga?",
   "Koi tension nahi. Hum aapka WhatsApp Business number connect karne, template approve karwane aur pehla campaign chalane mein poori help karte hain."],
];

export default function LandingPage() {
  const whatsappHref = SUPPORT_WHATSAPP
    ? `https://wa.me/${SUPPORT_WHATSAPP}?text=${encodeURIComponent(
        `Namaste, mujhe ${BRAND} WhatsApp CRM service ke baare mein jaankari chahiye.`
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
          <Link href="/signup" className="rounded-full bg-emerald-500 px-4 py-2 font-semibold hover:bg-emerald-400">Shuru karein</Link>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-16 pt-10 text-center sm:pt-16">
        <p className="mx-auto inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-300">
          Official WhatsApp Business API
        </p>
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-6xl">
          WhatsApp par bulk message, <span className="text-emerald-400">bina number ban ke dar ke</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-emerald-50/75 sm:text-lg">
          Apne customers ko offer, reminder aur update bhejo, saari chats ek inbox mein sambhalo,
          aur har lead ko sale tak track karo. Setup hum karenge — aap bas business chalao.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href={whatsappHref} className="rounded-full bg-emerald-500 px-7 py-3.5 font-semibold shadow-lg shadow-emerald-500/25 hover:bg-emerald-400">
            WhatsApp par baat karein
          </a>
          <Link href="/signup" className="rounded-full border border-white/25 px-7 py-3.5 font-semibold hover:bg-white/10">
            Free account banayein
          </Link>
        </div>
        <p className="mt-4 text-xs text-emerald-50/50">
          Sirf opt-in customers ko message bhejna Meta ke rules ke hisaab se zaroori hai.
        </p>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-center text-3xl font-extrabold">Ek hi jagah, poora WhatsApp business</h2>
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
        <h2 className="text-center text-3xl font-extrabold">Kaise shuru hoga?</h2>
        <ol className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-3">
          {[
            ["1. Baat karein", "WhatsApp par apna business aur zaroorat batao. Hum sahi plan suggest karenge."],
            ["2. Setup hum karenge", "Aapka WhatsApp Business number connect hoga aur pehla template approve hoga."],
            ["3. Campaign chalao", "Contacts upload karo, broadcast bhejo, aur replies inbox mein sambhalo."],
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
        <p className="mt-3 text-center text-sm text-emerald-50/60">
          Meta ke per-message charges alag se lagenge. Final quote aapke volume par milega.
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
                Is plan ke liye baat karein
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-12">
        <h2 className="text-center text-3xl font-extrabold">Aksar poochhe jaane wale sawaal</h2>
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
        <p>{BRAND} — WhatsApp CRM service. WhatsApp, Meta ka trademark hai; ye service official WhatsApp Business API ka istemal karti hai.</p>
        <p className="mt-2">
          <Link href="/login" className="underline hover:text-white">Login</Link>
          {" · "}
          <Link href="/signup" className="underline hover:text-white">Account banayein</Link>
        </p>
      </footer>
    </main>
  );
}
