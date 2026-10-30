import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useFetcher } from "react-router";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { ControlledInput } from "../../components/forms/ControlledInput";
import { ControlledSelect } from "../../components/forms/ControlledSelect";
import { ControlledRadioGroup } from "../../components/forms/ControlledRadioGroup";
import { ControlledCheckbox } from "../../components/forms/ControlledCheckbox";
import type { ContactResult } from "./contactAction";
import { contactSchema, type ContactValues } from "./contactSchema";
export function ContactForm() {
  const fetcher = useFetcher<ContactResult>();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
    setError,
  } = useForm<ContactValues>({
    defaultValues: {
      email: "",
      name: "",
      country: "BR",
      size: "M",
      marketing: false,
    },
    mode: "onTouched",
    resolver: zodResolver(contactSchema),
  });
  useEffect(() => {
    if (fetcher.data && !fetcher.data.ok)
      for (const [key, message] of Object.entries(fetcher.data.errors))
        setError(key as keyof ContactValues, { type: "action", message });
  }, [fetcher.data, setError]);
  const pending = isSubmitting || fetcher.state !== "idle";
  return (
    <section className="mt-7 max-w-xl rounded-panel border border-line bg-white p-6 sm:p-8">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <span className="text-[10px] font-semibold tracking-widest text-primary">
            FORM PATTERN
          </span>
          <h2 className="mt-2 text-xl font-semibold">Contact details</h2>
        </div>
        <span className="rounded-full bg-primary/8 px-3 py-1 text-[10px] text-primary">
          React Hook Form · Zod
        </span>
      </div>
      <form
        noValidate
        onSubmit={handleSubmit(async (values) => {
          await fetcher.submit(
            { ...values, marketing: String(values.marketing) },
            { method: "post", action: "/form-elements" },
          );
        })}
      >
        <ControlledInput
          control={control}
          name="email"
          label="Email address"
          id="contact-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
        />
        <ControlledInput
          control={control}
          name="name"
          label="Full name"
          id="contact-name"
          autoComplete="name"
          placeholder="Alex Morgan"
        />
        <ControlledSelect
          control={control}
          name="country"
          id="contact-country"
          label="Country"
          options={[
            { value: "BR", label: "Brazil" },
            { value: "US", label: "United States" },
            { value: "PT", label: "Portugal" },
          ]}
        />
        <ControlledRadioGroup
          control={control}
          name="size"
          id="contact-size"
          label="Size"
          options={["S", "M", "L", "XL"].map((value) => ({
            value,
            label: value,
          }))}
        />
        <ControlledCheckbox
          control={control}
          name="marketing"
          id="contact-marketing"
          label="Email me about new collections"
        />
        <Button type="submit" loading={pending}>
          Validate details <ArrowRight size={16} />
        </Button>
        {fetcher.data?.ok && fetcher.state === "idle" && (
          <div
            role="status"
            className="mt-5 flex items-center gap-2 rounded-control bg-green-50 p-4 text-xs text-green-800"
          >
            <CheckCircle2 size={18} />
            Details validated successfully. Demo only; no data saved.
          </div>
        )}
      </form>
      <p className="mt-6 flex gap-2 rounded-control bg-surface p-4 text-xs leading-relaxed text-muted">
        <Info size={16} className="shrink-0" />
        useController connects each field to React Hook Form. Zod validates the
        same schema in the form and its React Router action. Connect your
        customer API for real saves.
      </p>
    </section>
  );
}
