import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
 
});

export async function POST(req: Request) {
  try {
    const { userId } = await req.json();

    const session = await stripe.identity.verificationSessions.create({
      type: "document",
      metadata: { userId },
      options: {
        document: {
          allowed_types: ["id_card"],
          require_id_number: true,    
          require_live_capture: true, 
          require_matching_selfie: false, 
        },
      },
    });

    return NextResponse.json({
      sessionId: session.id,
      client_secret: session.client_secret,
      url: session.url,
    });
  } catch (err: any) {
    console.error("Error creating verification session:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
