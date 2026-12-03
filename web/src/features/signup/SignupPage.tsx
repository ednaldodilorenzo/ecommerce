import { LockKeyhole } from "lucide-react";
import { Button, ControlledInput } from "../../components";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema, type SignupValues } from "./SignupSchema";
import { SignupActionResult } from "./SignupRoutes";
import { useFetcher } from "react-router";
import { useEffect } from "react";

export default function SignupPage() {
  const fetcher = useFetcher<SignupActionResult | Response>();
  const { control, handleSubmit, setError } = useForm<SignupValues>({
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(signupSchema),
  });

  useEffect(() => {
    if (fetcher.data && !fetcher.data.ok) {
      for (const [key, message] of Object.entries(((fetcher.data as SignupActionResult).errors))) {
        setError(key as keyof SignupValues, { message });
      }
    }
  }, [fetcher.data, setError]);

  return (
    <section className="mt-7 max-w-xl rounded-panel border border-line bg-white p-7">
      <LockKeyhole size={28} className="text-primary" />
      <h2 className="mt-4 text-2xl font-semibold">Cadastre-se</h2>
      <p className="my-4 text-sm leading-relaxed text-muted">
        Crie sua conta para completar suas compras e gerenciar seu perfil. Seu
        carrinho de compras permanecerá com você.
      </p>
      <p className="my-5 text-sm text-muted">
        Continue com segurança usando sua conta Keycloak.
      </p>
      <form
        noValidate
        onSubmit={handleSubmit(async (data) => {
          await fetcher.submit(data, { method: "post" });
        })}
      >
        <ControlledInput
          id="controlled-email"
          control={control}
          name="email"
          label="Email"
          type="email"
          placeholder="seu.email@exemplo.com"
        />
        <Button className="mt-6 w-full" type="submit">
          Criar conta
        </Button>
      </form>
    </section>
  );
}
