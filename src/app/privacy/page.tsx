import Link from "next/link";

const BRAND = process.env.NEXT_PUBLIC_BRAND_NAME || "XChat CRM";
const SUPPORT_WHATSAPP = (process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP || "919116225442").replace(/\D/g, "");

export const metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${BRAND}, the WhatsApp CRM service.`,
};

const sections: [string, string[]][] = [
  ["1. Who we are", [
    `${BRAND} is a WhatsApp CRM service that helps businesses message their customers on WhatsApp using Meta's official WhatsApp Business (Cloud) API, manage a shared inbox, organise contacts, and track sales pipelines. This policy explains what data we collect, why, and the choices you have.`,
  ]],
  ["2. Data we collect", [
    "Account data: your name, email address, business name and login credentials (passwords are stored hashed by our authentication provider, never in plain text).",
    "WhatsApp data: the WhatsApp Business number you connect, message templates, and the messages sent and received through the service, including delivery and read status.",
    "Customer data you upload: contact names, phone numbers, tags and notes that you import or create in the CRM. You are responsible for having your customers' permission (opt-in) before messaging them.",
    "Technical data: basic logs, device/browser information and usage data needed to run and secure the service.",
  ]],
  ["3. How we use data", [
    "To provide the service: sending and receiving WhatsApp messages, broadcasts, automations, inbox and reporting.",
    "To secure accounts, prevent abuse and spam, and comply with Meta/WhatsApp policies and applicable law.",
    "To support you, respond to enquiries, and improve the product. We do not sell your data or your customers' data to anyone.",
  ]],
  ["4. WhatsApp and Meta", [
    "Messages are delivered through Meta's official WhatsApp Business API, so message data is also processed by Meta under WhatsApp's own terms and privacy policy. Broadcast messages can only be sent to customers who have opted in, using Meta-approved templates.",
  ]],
  ["5. Where data is stored", [
    "Data is stored with our infrastructure providers (database and hosting) using access controls and encryption in transit. WhatsApp access tokens are encrypted at rest. We keep data only as long as your account is active or as needed for legal and security purposes.",
  ]],
  ["6. Your choices and rights", [
    "You can access, correct or export your account and contact data, and ask us to delete your account and associated data. Your customers can opt out of messages at any time, and you must honour opt-outs immediately.",
    "To make a request, contact us on WhatsApp using the number below. We will respond within a reasonable time.",
  ]],
  ["7. Cookies", [
    "We use only the cookies and local storage needed to keep you signed in and remember your preferences. We do not use advertising trackers on the service.",
  ]],
  ["8. Changes to this policy", [
    "If we change this policy, we will update this page and the date below. Continued use of the service after a change means you accept the updated policy.",
  ]],
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#07130d] px-6 py-14 text-white">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm font-medium text-emerald-300 hover:text-emerald-200">
          ← Back to {BRAND}
        </Link>
        <h1 className="mt-6 text-4xl font-black tracking-tight">Privacy Policy</h1>
        <p className="mt-3 text-sm text-emerald-50/60">Last updated: 22 December 2026</p>
        <div className="mt-10 space-y-9">
          {sections.map(([title, paragraphs]) => (
            <section key={title}>
              <h2 className="text-xl font-bold text-emerald-300">{title}</h2>
              {paragraphs.map((p) => (
                <p key={p.slice(0, 32)} className="mt-3 leading-relaxed text-emerald-50/80">{p}</p>
              ))}
            </section>
          ))}
          <section>
            <h2 className="text-xl font-bold text-emerald-300">9. Contact</h2>
            <p className="mt-3 leading-relaxed text-emerald-50/80">
              Questions about this policy? Message us on WhatsApp at{" "}
              <a className="font-semibold text-emerald-300 underline" href={`https://wa.me/${SUPPORT_WHATSAPP}`}>
                +91 91162 25442
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
