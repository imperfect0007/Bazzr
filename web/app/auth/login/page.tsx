"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { PublicNav } from "@/components/public-nav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { loginSchema, type LoginForm } from "@/lib/validations/auth";
import { signInWithEmail, signInWithGoogle, signInWithPhone } from "@/services/auth.service";
import { useToast } from "@/components/toast-context";

export default function LoginPage() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") ?? "/";
  const roleHint = params.get("role");
  const toast = useToast();
  const [phoneMode, setPhoneMode] = useState(false);
  const [phone, setPhone] = useState("");

  const form = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values: LoginForm) {
    const { error } = await signInWithEmail(values.email, values.password);
    if (error) {
      toast.show(error.message);
      return;
    }
    toast.show("Welcome back.");
    router.push(roleHint === "store" ? "/dashboard" : next);
    router.refresh();
  }

  async function onGoogle() {
    const { error } = await signInWithGoogle();
    if (error) toast.show(error.message);
  }

  async function onPhone() {
    const { error } = await signInWithPhone(phone);
    if (error) toast.show(error.message);
    else toast.show("OTP sent — check your phone.");
  }

  return (
    <div className="public-shell min-h-screen">
      <PublicNav />
      <div className="mx-auto flex max-w-md flex-col px-6 py-16">
        <Card>
          <CardHeader>
            <CardTitle>Sign in to BAZZR</CardTitle>
            <CardDescription>
              {roleHint === "store"
                ? "Store console access for owners and operators."
                : "Discover stores, save wishlists, and signal visit intent."}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {!phoneMode ? (
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" autoComplete="email" {...form.register("email")} />
                  {form.formState.errors.email && (
                    <p className="text-xs text-[var(--brand-coral)]">{form.formState.errors.email.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" autoComplete="current-password" {...form.register("password")} />
                  {form.formState.errors.password && (
                    <p className="text-xs text-[var(--brand-coral)]">{form.formState.errors.password.message}</p>
                  )}
                </div>
                <Button type="submit" className="w-full">
                  Sign in
                </Button>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone (E.164, e.g. +9198…)</Label>
                  <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91…" />
                </div>
                <Button type="button" className="w-full" onClick={() => void onPhone()}>
                  Send OTP
                </Button>
              </div>
            )}

            <div className="relative text-center text-xs text-[var(--soft)]">
              <span className="bg-white px-2">or continue with</span>
            </div>

            <div className="grid gap-3">
              <Button type="button" variant="outline" className="w-full" onClick={() => void onGoogle()}>
                Google
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="w-full"
                onClick={() => setPhoneMode((v) => !v)}
              >
                {phoneMode ? "Use email instead" : "Phone OTP"}
              </Button>
            </div>

            <p className="text-center text-sm text-[var(--muted)]">
              New here?{" "}
              <Link href="/auth/signup" className="font-semibold text-[var(--ink)] underline">
                Create account
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
