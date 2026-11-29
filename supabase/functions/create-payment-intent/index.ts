import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1'
import Stripe from 'https://esm.sh/stripe@11.1.0?target=deno'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: req.headers.get('Authorization')! } } }
    )

    const { data: { user } } = await supabaseClient.auth.getUser()
    if (!user) throw new Error('Unauthorized')

    // 1. Verify Phone Number (Server-side OTP check)
    // In a real environment, we'd check customer_profiles.is_phone_verified.
    // For safety, we check if the user object has phone confirmed.
    const hasVerifiedPhone = user.phone && user.phone_confirmed_at;
    const hasVerifiedEmail = user.email && user.email_confirmed_at;
    const { data: profile } = await supabaseClient.from('customer_profiles').select('is_phone_verified, is_email_verified').eq('id', user.id).single();
    
    if (!hasVerifiedPhone && !profile?.is_phone_verified && !hasVerifiedEmail && !profile?.is_email_verified) {
        throw new Error('Unverified account. Order creation rejected.');
    }

    const { items, branchId, deliveryType } = await req.json()
    if (!items || !items.length) throw new Error('Cart is empty');

    // 2. Server-side price calculation
    const productIds = items.map((i: any) => i.product.id);
    const { data: dbProducts, error: dbErr } = await supabaseClient
        .from('products')
        .select('*')
        .in('id', productIds);
        
    if (dbErr) throw dbErr;

    let totalSek = 0;
    
    for (const item of items) {
        const dbProd = dbProducts?.find((p: any) => p.id === item.product.id);
        if (!dbProd) throw new Error(`Product ${item.product.id} not found in catalogue`);
        
        // 3. Enforce Sale Limit Security Server-Side
        if (dbProd.is_special_offer && item.quantity > 2) {
            throw new Error(`Security Exception: Sale quantity limit exceeded for ${dbProd.name}`);
        }
        
        totalSek += (dbProd.price_sek * item.quantity);
    }
    
    // Add delivery fee (Simplified logic: e.g., 49 SEK if under 500 SEK)
    let deliveryFee = 0;
    if (deliveryType === 'delivery' && totalSek < 500) {
        deliveryFee = 49;
    }
    
    totalSek += deliveryFee;

    const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') || '', {
      apiVersion: '2022-11-15',
      httpClient: Stripe.createFetchHttpClient(),
    })

    const amountOre = Math.round(totalSek * 100);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountOre,
      currency: 'sek',
      payment_method_types: ['swish', 'card'],
      metadata: {
        userId: user.id,
        branchId: branchId,
        deliveryType: deliveryType,
        items: JSON.stringify(items.map((i: any) => ({ id: i.product.id, q: i.quantity })))
      },
    })

    return new Response(
      JSON.stringify({ clientSecret: paymentIntent.client_secret, totalSek }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    })
  }
})
