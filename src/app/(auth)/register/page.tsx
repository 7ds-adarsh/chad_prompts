import { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { getConfig } from "@/lib/config";
import { AuthContent } from "@/components/auth/auth-content";

export const metadata: Metadata = {
  title: "Register",
  description: "Create a new account",
};

// Helper to get providers from config (supports both old `provider` and new `providers` array)
function getProviders(config: Awaited<ReturnType<typeof getConfig>>): string[] {
  if (config.auth.providers && config.auth.providers.length > 0) {
    return config.auth.providers;
  }
  if (config.auth.provider) {
    return [config.auth.provider];
  }
  return ["credentials"];
}

export default async function RegisterPage() {
  const t = await getTranslations("auth");
  const config = await getConfig();
  const providers = getProviders(config);
  const hasCredentials = providers.includes("credentials");

  // Block registration if disabled or credentials not enabled
  if (!hasCredentials || !config.auth.allowRegistration) {
    redirect("/login");
  }

  return (
    <div className="w-full max-w-sm space-y-5">
      <div className="space-y-1.5 text-left">
        <h1 className="text-2xl font-semibold tracking-tight">{t("register")}</h1>
        <p className="text-xs text-muted-foreground">{t("registerDescription")}</p>
      </div>
      <div className="border rounded-2xl bg-card/80 p-5 shadow-sm">
        <AuthContent providers={providers} mode="register" />
      </div>
      <p className="text-xs text-muted-foreground">
        {t("hasAccount")}{" "}
        <Link href="/login" className="text-foreground hover:underline">{t("login")}</Link>
      </p>
    </div>
  );
}
