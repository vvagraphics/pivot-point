// app/api/webhook/route.ts
import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/db";
import Stripe from "stripe";

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature") as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (error: any) {
    return NextResponse.json({ error: `Webhook Error: ${error.message}` }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    
    // Retrieve the user ID we passed in via metadata during checkout creation
    const userId = session.metadata?.userId; 

    if (userId) {
      await supabaseAdmin
        .from("profiles")
        .upsert({ 
          id: userId, 
          stripe_customer_id: session.customer as string,
          subscription_status: "active" 
        });
    }
  }

  return NextResponse.json({ received: true }, { status: 200 });
}