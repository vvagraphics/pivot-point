// app/pricing/page.tsx
import { createCheckoutSession } from "@/app/actions/stripe";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function PricingPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Pro Plan</CardTitle>
          <CardDescription>Unlock unlimited feedback boards.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-4xl font-bold">$9<span className="text-sm font-normal text-muted-foreground">/mo</span></p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>✓ Unlimited Boards</li>
            <li>✓ Custom Domains</li>
            <li>✓ Priority Support</li>
          </ul>
        </CardContent>
        <CardFooter>
          <form action={createCheckoutSession} className="w-full">
            <Button type="submit" className="w-full">
              Subscribe Now
            </Button>
          </form>
        </CardFooter>
      </Card>
    </main>
  );
}