// app/actions/stripe.ts
"use server";

import { auth } from "@/auth";
import { stripe } from "@/lib/stripe";
import { redirect } from "next/navigation";

export async function createCheckoutSession() {
  const session = await auth();
  
  if (!session?.user?.id) {
    throw new Error("You must be logged in to subscribe.");
  }

  const checkoutSession = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "subscription",
    customer_email: session.user.email!,
    line_items: [
      {
        price: process.env.STRIPE_PRO_PRICE_ID!, 
        quantity: 1,
      },
    ],
    metadata: {
      userId: session.user.id, // Passed to the webhook
    },
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?success=true`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing?canceled=true`,
  });

  redirect(checkoutSession.url!);
}