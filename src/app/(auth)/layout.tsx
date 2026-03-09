import { AnimatedText } from "@/components/layout/animated-text";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-background via-background to-background/80 -mt-16">
      <div className="container flex justify-center">
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-8 md:gap-10 items-center">
          <div className="hidden md:flex flex-col gap-4">
            <h1 className="text-3xl font-semibold tracking-tight">
              Welcome back to <span className="text-primary"><AnimatedText>Chad_Prompts</AnimatedText></span>
            </h1>
            <p className="text-sm text-muted-foreground max-w-md">
              Save your favorite prompts, organize them into collections, and discover new ideas from the community.
            </p>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-2xl border bg-card/70 p-3">
                <p className="font-medium mb-1">For power users</p>
                <p className="text-muted-foreground">
                  Quickly recall your best prompts across tools and workflows.
                </p>
              </div>
              <div className="rounded-2xl border bg-card/70 p-3">
                <p className="font-medium mb-1">For teams</p>
                <p className="text-muted-foreground">
                  Share prompt playbooks and keep everyone on the same page.
                </p>
              </div>
            </div>
          </div>
          <div className="md:justify-self-end w-full max-w-sm">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
