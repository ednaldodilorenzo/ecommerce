import { zodResolver } from "@hookform/resolvers/zod";
import {
  profileSchema,
  type ProfileValues,
} from "./profileSchema";
import { useEffect } from "react";
import { useLoaderData, useFetcher } from "react-router";
import { useForm } from "react-hook-form";
import { CheckCircle2, Save } from "lucide-react";
import { ControlledInput } from "../../components/forms/ControlledInput";
import { Button } from "../../components/ui/Button";
//import type { CustomerProfile } from "./profileService";
import type { CustomerProfile } from "../../model/CustomerProfile";
import type { ProfileActionResult } from "./profileRoutes";
import { env } from "../../config/env";
export default function ProfilePage() {
  const profile = useLoaderData() as CustomerProfile;
  const fetcher = useFetcher<ProfileActionResult>();
  const {
    control,
    handleSubmit,
    reset,
    setError,
    formState: { isDirty, isSubmitting },
  } = useForm<ProfileValues>({
    defaultValues: profile,
    resolver: zodResolver(profileSchema),
    mode: "onTouched",
  });
  useEffect(() => reset(profile), [profile, reset]);
  useEffect(() => {
    if (fetcher.data && !fetcher.data.ok)
      for (const [key, message] of Object.entries(fetcher.data.errors))
        setError(key as keyof CustomerProfile, { message });
  }, [fetcher.data, setError]);
  return (
    <section className="mt-7 max-w-xl rounded-panel border border-line bg-white p-7">
      <h2 className="text-xl font-semibold">Personal details</h2>
      <p className="mt-3 text-xs leading-relaxed text-muted">
        Keep your contact information up to date.
      </p>
      <form
        noValidate
        onSubmit={handleSubmit(async (values) => {
          await fetcher.submit(values, { method: "post" });
        })}
      >
        <ControlledInput
          control={control}
          name="name"
          id="profile-name"
          label="Full name"
          autoComplete="name"
        />
        <ControlledInput
          control={control}
          name="email"
          id="profile-email"
          label="Email address"
          type="email"
          autoComplete="email"
        />
        <ControlledInput
          control={control}
          name="cpf"
          id="profile-cpf"
          label="CPF"
          type="number"
          maxLength={11}
          autoComplete="tel"
        />
        <ControlledInput
          control={control}
          name="phone"
          id="profile-phone"
          label="Phone (optional)"
          type="tel"
          autoComplete="tel"
        />        
        <Button
          type="submit"
          disabled={!isDirty}
          loading={isSubmitting || fetcher.state !== "idle"}
        >
          <Save size={16} />
          Save profile
        </Button>
        {fetcher.data?.ok && fetcher.state === "idle" && (
          <p
            role="status"
            className="mt-5 flex items-center gap-2 text-xs text-primary"
          >
            <CheckCircle2 size={17} />
            {env.authMode === "demo"
              ? "Demo profile updated for this preview session."
              : "Profile updated."}
          </p>
        )}
      </form>
      {env.authMode === "demo" && (
        <p className="mt-6 text-xs leading-relaxed text-muted">
          Demonstration mode: changes stay in memory and reset when you reload
          or sign out.
        </p>
      )}
    </section>
  );
}
