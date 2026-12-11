import Stripe from "stripe";
import { adminAuth } from "../../../lib/firebaseAdmin";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(request) {
  const authHeader = request.headers.get("Authorization");
  const idToken = authHeader?.startsWith("Bearer ")
  ? authHeader.slice(7).trim()
  : null;

  if (!idToken) {
    return Response.json({ error: "Authentication required" }, { status: 401 });
  }

  let decodedToken;

console.log("Firebase key checks:", {
  loaded: Boolean(process.env.FIREBASE_PRIVATE_KEY),
  startsCorrectly: process.env.FIREBASE_PRIVATE_KEY?.startsWith(
    "-----BEGIN PRIVATE KEY-----",
  ),
  hasEscapedNewlines: process.env.FIREBASE_PRIVATE_KEY?.includes("\\n"),
  hasActualNewlines: process.env.FIREBASE_PRIVATE_KEY?.includes("\n"),
});

  try {
    decodedToken = await adminAuth.verifyIdToken(idToken);
  } catch (error) {
    return Response.json(
      { error: "Invalid or expired authentication token" },
      { status: 401 },
    );
  }

  let body;

  try {
    body = await request.json();
  } catch (error) {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const plan = body?.plan;

  if (plan !== "monthly" && plan !== "yearly") {
    return Response.json(
      { error: "Invalid subscription plan." },
      { status: 400 },
    );
  }

  const priceId =
    plan === "monthly"
      ? process.env.STRIPE_MONTHLY_PRICE_ID
      : process.env.STRIPE_YEARLY_PRICE_ID;

  const appUrl = process.env.APP_URL;

  if (!priceId || !appUrl) {
    console.error("Missing Stripe price ID or APP_URL.");

    return Response.json(
      { error: "Checkout is not configured correctly." },
      { status: 500 },
    );
  }

  const sessionConfig = {
    mode: "subscription",
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    success_url: `${appUrl}/choose-plan?success=true`,
    cancel_url: `${appUrl}/choose-plan?canceled=true`,
    client_reference_id: decodedToken.uid,

    subscription_data: {
      metadata: {
        firebaseUID: decodedToken.uid,
      },
      ...(plan === "yearly" ? { trial_period_days: 7 } : {}),
    },
  };

  try {
    const session = await stripe.checkout.sessions.create(sessionConfig);
    return Response.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout error:", error);

    return Response.json(
      { error: "Unable to create checkout session." },
      { status: 500 },
    );
  }
}
