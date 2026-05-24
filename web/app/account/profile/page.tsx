"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/toast-context";

export default function AccountProfilePage() {
  const toast = useToast();

  return (
    <div>
      <h1 className="text-3xl font-extrabold tracking-tight text-white [font-family:var(--font-syne)]">Profile</h1>
      <p className="mt-2 text-white/50">Manage your account details.</p>

      <form
        className="mt-10 max-w-md space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          toast.show("Profile updated.");
        }}
      >
        <div className="space-y-2">
          <Label htmlFor="name" className="text-white/70">Full name</Label>
          <Input id="name" defaultValue="Ananya Rao" className="border-white/10 bg-white/5 text-white" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email" className="text-white/70">Email</Label>
          <Input id="email" defaultValue="ananya@email.com" className="border-white/10 bg-white/5 text-white" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="city" className="text-white/70">City</Label>
          <Input id="city" defaultValue="Mysore" className="border-white/10 bg-white/5 text-white" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="area" className="text-white/70">Preferred area</Label>
          <Input id="area" defaultValue="Saraswathipuram" className="border-white/10 bg-white/5 text-white" />
        </div>
        <Button type="submit" className="w-full">Save changes</Button>
      </form>
    </div>
  );
}
