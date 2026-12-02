import type { Metadata } from "next";
import { contact, siteName, webmailUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Staff Webmail",
  description: "Sign in to your Green Vital work email.",
  alternates: { canonical: "/webmail" },
  // A staff convenience page, not something visitors should find through search.
  robots: { index: false, follow: false },
};

const steps = [
  "Select Open webmail below. It opens in a new tab.",
  "Type your full work address, for example name@gtravelsandtours.com.",
  "Enter your own password. Never share it, and never reuse one from another account.",
];

export default function WebmailPage() {
  return (
    <main className="mx-auto max-w-xl px-6 pb-24 pt-40 sm:px-10">
      <p className="eyebrow mb-4 text-xs uppercase text-accent-deep">{siteName} staff</p>
      <h1 className="text-balance font-serif text-4xl leading-tight text-ink">Staff Webmail</h1>
      <p className="mt-4 text-sm leading-relaxed text-ink/70">
        Read and send email from your company address in any web browser, on a phone or a computer.
      </p>

      <ol className="mt-8 space-y-3 text-sm leading-relaxed text-ink/80">
        {steps.map((s, i) => (
          <li key={s} className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-semibold text-ink">
              {i + 1}
            </span>
            <span>{s}</span>
          </li>
        ))}
      </ol>

      <a
        href={webmailUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-block rounded-full bg-accent px-8 py-4 text-xs eyebrow uppercase text-ink transition-colors hover:bg-accent-soft"
      >
        Open webmail
      </a>

      <p className="mt-10 text-sm leading-relaxed text-ink/60">
        Forgot your password or locked out? Ask the Commercial Manager to reset it, or write to{" "}
        <a href={`mailto:${contact.email}`} className="underline hover:text-accent-deep">
          {contact.email}
        </a>
        .
      </p>
    </main>
  );
}
