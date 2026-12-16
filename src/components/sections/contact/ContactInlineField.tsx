import { useState, type FormEvent } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactInlineFieldProps = {
  title?: string;
  namePlaceholder?: string;
  emailPlaceholder?: string;
  companyPlaceholder?: string;
  companyLabel?: string;
  buttonText?: string;
  successText?: string;
  errorText?: string;
  sendingText?: string;
  sendErrorText?: string;
  contactEmail?: string;
  contactLocation?: string;
  onSubmit?: (data: { name: string; email: string; company: string }) => void;
  ariaLabel?: string;
  className?: string;
};

const ContactInlineField = ({
  title = "Let's talk.",
  namePlaceholder = "Name",
  emailPlaceholder = "Email",
  companyPlaceholder = "Briefly describe your business, what you do, and what you're looking for in a website.",
  companyLabel = "Tell us about your company",
  buttonText = "Contact us",
  successText = "Thanks, we will write back within a day.",
  errorText = "Please fill in all required fields so we can reply.",
  sendingText = "Sending...",
  sendErrorText = "Not sent, please try again",
  contactEmail = "create@studioorbit.net",
  contactLocation = "Dallas, Texas",
  onSubmit,
  ariaLabel,
  className,
}: ContactInlineFieldProps) => {
  const [invalid, setInvalid] = useState(false);
  const form = useSiteForm((fields) =>
    onSubmit?.({
      name: (fields.name ?? "").trim(),
      email: (fields.email ?? "").trim(),
      company: (fields.company ?? "").trim(),
    })
  );

  const submit = (event: FormEvent<HTMLFormElement>) => {
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const company = String(formData.get("company") ?? "").trim();
    const ok = /.+@.+\..+/.test(email) && company.length > 0;
    setInvalid(!ok);
    if (ok) form.onSubmit(event);
    else event.preventDefault();
  };

  return (
    <section id="contact" data-drift="hero" aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)]", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center gap-9 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] text-center backdrop-blur-[14px] lg:p-8 rounded-[var(--radius-card)]">
        <BlurReveal as="h2" className="max-w-[14ch] text-balance text-[length:var(--text-h2)] lg:text-[length:var(--text-h1)]">
          {title}
        </BlurReveal>

        <BlurReveal
          delay={0.05}
          className="flex w-full max-w-[35rem] flex-col gap-4 text-left border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] p-6 lg:p-8 rounded-[var(--radius-card)]"
        >
          <h3 className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            Contact Information
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground block mb-1">
                Location
              </span>
              <p className="text-[length:var(--text-body)] text-foreground">{contactLocation}</p>
            </div>
            <div>
              <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground block mb-1">
                Email
              </span>
              <a
                href={`mailto:${contactEmail}`}
                className="text-[length:var(--text-body)] text-foreground hover:text-accent hover:underline transition-colors duration-[var(--dur-fast)] break-all inline-block"
              >
                {contactEmail}
              </a>
            </div>
          </div>
        </BlurReveal>

        <BlurReveal
          as="form"
          delay={0.1}
          onSubmit={submit}
          className="flex w-full max-w-[35rem] flex-col gap-5 text-left border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] p-6 lg:p-8 rounded-[var(--radius-card)]"
        >
          {form.honeypot}
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="flex flex-1 flex-col gap-2">
              <label htmlFor="contact-name" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                placeholder={namePlaceholder}
                aria-label={namePlaceholder}
                autoComplete="name"
                className="h-[3.25rem] w-full border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] px-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:border-accent focus:outline-none transition-colors duration-[var(--dur-fast)]"
              />
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <label htmlFor="contact-email" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                placeholder={emailPlaceholder}
                aria-label={emailPlaceholder}
                autoComplete="email"
                className="h-[3.25rem] w-full border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] px-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:border-accent focus:outline-none transition-colors duration-[var(--dur-fast)]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="contact-company" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {companyLabel}
            </label>
            <textarea
              id="contact-company"
              name="company"
              required
              rows={4}
              placeholder={companyPlaceholder}
              aria-label={companyLabel}
              className="w-full min-h-[6.5rem] resize-y border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] p-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:border-accent focus:outline-none transition-colors duration-[var(--dur-fast)]"
            />
          </div>

          <button type="submit" disabled={form.sent || form.sending} className="btn-primary min-h-[3.25rem] w-full mt-2 cursor-pointer">
            <p className="btn-label">{form.sending ? sendingText : buttonText}</p>
          </button>
        </BlurReveal>
        <p role="status" className="min-h-5 text-[length:var(--text-small)] text-accent text-center">{invalid ? errorText : form.sent ? successText : form.failed ? sendErrorText : ""}</p>
      </div>
    </section>
  );
};

export default ContactInlineField;
