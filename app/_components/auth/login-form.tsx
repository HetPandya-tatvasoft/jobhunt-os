"use client";

import { useActionState, useEffect } from "react";
import { login } from "@/app/actions/auth.actions";
import { ActionResponse } from "@/app/types/action";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Mail, Lock } from "lucide-react";
import { toast } from "sonner";

const initialState: ActionResponse<undefined> = {
  success: false,
  error: "",
};

export default function LoginForm() {
  //   const [state, formAction, pending] = useActionState(login, initialState);

  //   useEffect(() => {
  //     if (state?.error && !state?.validationErrors) {
  //       toast.error(state.error);
  //     }
  //   }, [state]);

  const handleSubmit = async (formData: FormData) => {
    const result = await login(formData);

    console.log("result", result);
  };

  return (
    <Card className="w-100 shadow-xl border border-muted-foreground/10 bg-background/95 backdrop-blur-sm">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-2xl font-bold tracking-tight">
          Welcome back
        </CardTitle>
        <CardDescription>
          Enter your credentials to sign in to your Career OS dashboard
        </CardDescription>
      </CardHeader>
      <form action={handleSubmit}>
        <CardContent className="space-y-4 py-4">
          <div className="space-y-2">
            <Label
              htmlFor="email"
              className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5"
            >
              <Mail className="size-3.5" /> Email Address
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
              className="w-full bg-muted/30 focus-visible:ring-1 focus-visible:ring-primary"
            />
            {/* {state?.validationErrors?.email && (
              <p className="text-xs text-destructive mt-1 animate-in fade-in">
                {state.validationErrors.email[0]}
              </p>
            )} */}
          </div>
          <div className="space-y-2">
            <Label
              htmlFor="password"
              className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5"
            >
              <Lock className="size-3.5" /> Password
            </Label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              required
              className="w-full bg-muted/30 focus-visible:ring-1 focus-visible:ring-primary"
            />
            {/* {state?.validationErrors?.password && (
              <p className="text-xs text-destructive mt-1 animate-in fade-in">
                {state.validationErrors.password[0]}
              </p>
            )} */}
          </div>
        </CardContent>

        <CardFooter className="pt-2">
          <Button
            type="submit"
            className="w-full cursor-pointer py-2 font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-all rounded-lg active:scale-[0.98]"
            disabled={false}
          >
            {false ? "Signing in..." : "Sign In"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
