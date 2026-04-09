import { auth, signIn, signOut } from "@/auth";
import { supabaseAdmin } from "@/lib/db";
import { createCheckoutSession } from "@/app/actions/stripe";
import { Button } from "@/components/ui/button";

export default async function TestingHub() {
  const session = await auth();
  const user = session?.user;

  // Fetch the user's profile from Supabase to check subscription status
  let profile = null;
  if (user?.id) {
    const { data } = await supabaseAdmin
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();
    profile = data;
  }

  return (
    <div className="max-w-2xl mx-auto p-10 space-y-8">
      <header className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">PivotPoint Testing Hub</h1>
        <p className="text-muted-foreground mt-2">Verify your Micro-SaaS "Pipes" below.</p>
      </header>

      <hr />

      {/* SECTION 1: AUTHENTICATION */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">1. Authentication Check</h2>
        {user ? (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm font-medium text-green-800">✅ Logged in as: {user.email}</p>
            <form action={async () => { "use server"; await signOut(); }} className="mt-2">
              <Button variant="outline" size="sm">Sign Out</Button>
            </form>
          </div>
        ) : (
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm font-medium text-yellow-800">⚠️ Not logged in.</p>
            <form action={async () => { "use server"; await signIn("google"); }} className="mt-2">
              <Button size="sm">Sign In with Google</Button>
            </form>
          </div>
        )}
      </section>

      {/* SECTION 2: DATABASE TRIGGERS */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">2. Database Sync Check</h2>
        {profile ? (
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">✅ Profile found in Supabase.</p>
            <p className="text-xs text-blue-600 mt-1">Status: <strong>{profile.subscription_status}</strong></p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Log in to see your Supabase profile data.</p>
        )}
      </section>

      {/* SECTION 3: STRIPE CHECKOUT */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">3. Stripe Payment Check</h2>
        <p className="text-sm text-muted-foreground">
          Clicking this should open a Stripe Checkout window.
        </p>
        <form action={createCheckoutSession}>
          <Button disabled={!user} className="w-full" variant="default">
            {profile?.subscription_status === 'active' ? "Manage Subscription" : "Upgrade to Pro ($9/mo)"}
          </Button>
        </form>
      </section>

      <footer className="pt-10 text-center text-xs text-muted-foreground">
        If all boxes are green, your Boilerplate is 100% functional.
      </footer>
    </div>
  );
}