import { safeNext } from "@/lib/auth/redirect";
import { Panel } from "@/components/ui/card";
import { TextileAccent, TextilePattern } from "@/components/site/parts";
import { SITE } from "@/lib/site";
import { RegisterForm } from "./register-form";

export const metadata = { title: "Create an account" };

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safeNext((await searchParams).next, "");
  const fields = (
    <>
      <Panel className="mb-6 text-sm">
        <p><strong>Your privacy.</strong> Creating an account does not give consent to anything else. The practice will ask separately, through forms, for any consents it needs, such as treatment or sharing information. We use your name and email only to run your account.</p>
      </Panel>
      <RegisterForm next={next || undefined} />
    </>
  );
  const heading = (
    <>
      <h1 className="mb-3">Create an account</h1>
      <p className="text-ink-muted">An account lets you book appointments and use the patient portal.</p>
    </>
  );

  if (!SITE.textileAccent) return <><div className="mb-5">{heading}</div>{fields}</>;

  return (
    <div className="overflow-hidden rounded-card border border-line bg-surface shadow-card">
      <header className="relative isolate border-b border-line bg-sage-100 p-6 sm:px-8">
        <TextilePattern className="absolute inset-0 -z-10" />
        <TextileAccent className="mb-4" />
        {heading}
      </header>
      <div className="px-6 py-7 sm:px-8">{fields}</div>
    </div>
  );
}
