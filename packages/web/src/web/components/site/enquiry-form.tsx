import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useCreateEnquiry } from "../../queries/enquiries";
import { STAGES } from "../../lib/content";

export function EnquiryForm({ kind }: { kind: "admission" | "contact" }) {
  const create = useCreateEnquiry();
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    if (get("parentName").length < 2 || get("phone").length < 7) {
      setError("Please enter your name and a valid phone number.");
      return;
    }
    create.mutate(
      {
        kind,
        parentName: get("parentName"),
        phone: get("phone"),
        email: get("email"),
        childName: get("childName") || undefined,
        level: get("level") || undefined,
        message: get("message") || undefined,
      },
      { onError: () => setError("Something went wrong. Please try again or call us directly.") },
    );
  };

  if (create.isSuccess) {
    return (
      <output className="flex flex-col items-center rounded-[20px] bg-white p-10 text-center soft-shadow">
        <CheckCircle2 className="h-14 w-14 text-green" aria-hidden />
        <h3 className="mt-5 text-3xl">Thank you!</h3>
        <p className="subhead mt-2 text-xl">God bless you — we have received your {kind === "admission" ? "enquiry" : "message"}.</p>
        <p className="mt-4 max-w-md text-ink/75">
          Your message has been saved. To arrange a response directly with the school, call{" "}
          <a href="tel:+233246726594" className="text-blue underline">
            +233 24 672 6594
          </a>
          .
        </p>
      </output>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[20px] bg-white p-6 soft-shadow md:p-10">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="parentName" className="field-label">
            Parent / Guardian name *
          </label>
          <input id="parentName" name="parentName" aria-label="Parent or guardian name" minLength={2} maxLength={120} required autoComplete="name" className="field" />
        </div>
        <div>
          <label htmlFor="phone" className="field-label">
            Phone number *
          </label>
          <input id="phone" name="phone" aria-label="Phone number" minLength={7} maxLength={30} type="tel" required autoComplete="tel" placeholder="+233" className="field" />
        </div>
        <div className={kind === "contact" ? "md:col-span-2" : ""}>
          <label htmlFor="email" className="field-label">
            Email (optional)
          </label>
          <input id="email" name="email" aria-label="Email" type="email" autoComplete="email" className="field" />
        </div>
        {kind === "admission" && (
          <>
            <div>
              <label htmlFor="childName" className="field-label">
                Child's name
              </label>
              <input id="childName" name="childName" aria-label="Child's name" maxLength={120} className="field" />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="level" className="field-label">
                Class of interest
              </label>
              <select id="level" name="level" aria-label="Class of interest" className="field" defaultValue="">
                <option value="" disabled>
                  Select a level
                </option>
                {STAGES.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name} — {s.ages}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}
        <div className="md:col-span-2">
          <label htmlFor="message" className="field-label">
            {kind === "admission" ? "Anything we should know?" : "Your message"}
          </label>
          <textarea id="message" name="message" aria-label="Message" maxLength={2000} rows={4} className="field resize-y" />
        </div>
      </div>
      {error && (
        <p className="mt-4 text-[16px] text-red-700" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="btn-gold mt-7 w-full md:w-auto" disabled={create.isPending}>
        {create.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {kind === "admission" ? "Submit Enquiry" : "Send Message"}
      </button>
    </form>
  );
}
