"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PublicNav } from "@/components/public-nav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { signupSchema, type SignupForm } from "@/lib/validations/auth";
import { signUpWithEmail, signInWithGoogle } from "@/services/auth.service";
import { useToast } from "@/components/toast-context";

export default function SignupPage() {
  const router = useRouter();
  const toast = useToast();

  const form = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
    defaultValues: { full_name: "", email: "", password: "", role: "shopper" },
  });

  const role = form.watch("role");

  async function onSubmit(values: SignupForm) {
    const { error } = await signUpWithEmail(values.email, values.password, {
      full_name: values.full_name,
      role: values.role,
    });
    if (error) {
      toast.show(error.message);
      return;
    }
    toast.show("Check your email to confirm, then sign in.");
    router.push(values.role === "store_owner" ? "/onboarding" : "/auth/login");
  }

  return (
    <div className="public-shell min-h-screen">
      <PublicNav />
      <div className="mx-auto flex max-w-md flex-col px-6 py-16">
        <Card>
          <CardHeader>
            <CardTitle>Join BAZZR</CardTitle>
            <CardDescription>Mysore&apos;s fashion discovery layer for stores and shoppers.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-2 rounded-xl bg-neutral-100 p-1">
              {(["shopper", "store_owner"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  className={[
                    "rounded-lg py-2 text-sm font-semibold transition-colors",
                    role === r ? "bg-white shadow-sm text-[var(--ink)]" : "text-[var(--muted)]",
                  ].join(" ")}
                  onClick={() => form.setValue("role", r)}
                >
                  {r === "shopper" ? "Shopper" : "Store owner"}
                </button>
              ))}
            </div>

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="full_name">Full name</Label>
                <Input id="full_name" {...form.register("full_name")} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" {...form.register("email")} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" {...form.register("password")} />
              </div>
              <Button type="submit" className="w-full">
                Create account
              </Button>
            </form>

            <Button type="button" variant="outline" className="w-full" onClick={() => void signInWithGoogle()}>
              Continue with Google
            </Button>

            <p className="text-center text-sm text-[var(--muted)]">
              Already have an account?{" "}
              <Link href="/auth/login" className="font-semibold underline">
                Sign in
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
