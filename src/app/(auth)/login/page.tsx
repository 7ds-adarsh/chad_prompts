import { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { getConfig } from "@/lib/config";
import { AuthContent } from "@/components/auth/auth-content";

export const metadata: Metadata = {
  title: "Login",
  description: "Login to your account",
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

export default async function LoginPage() {
  const t = await getTranslations("auth");
  const config = await getConfig();
  const providers = getProviders(config);
  const hasCredentials = providers.includes("credentials");
  const hasOnlyCredentials = providers.length === 1 && hasCredentials;
  const useCloneBranding = config.homepage?.useCloneBranding ?? false;

  return (
    <div className="w-full max-w-sm space-y-5">
      <div className="space-y-1.5 text-left">
        <h1 className="text-2xl font-semibold tracking-tight">{t("login")}</h1>
        <p className="text-xs text-muted-foreground">
            {hasOnlyCredentials ? t("loginDescription") : t("loginDescriptionOAuth")}
          </p>
      </div>
      <div className="border rounded-2xl bg-card/80 p-5 shadow-sm">
        <AuthContent providers={providers} mode="login" useCloneBranding={useCloneBranding} />
      </div>
      {hasCredentials && (
        <p className="text-xs text-muted-foreground">
          {t("noAccount")}{" "}
          <Link href="/register" className="text-foreground hover:underline">{t("register")}</Link>
        </p>
      )}
    </div>
  );
}
