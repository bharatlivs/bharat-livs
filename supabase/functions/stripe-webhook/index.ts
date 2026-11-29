import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1'
import Stripe from 'https://esm.sh/stripe@11.1.0?target=deno'

serve(async (req) => {
  const signature = req.headers.get('stripe-signature')
  if (!signature) return new Response('Missing signature', { status: 400 })

  const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') || '', {
    apiVersion: '2022-11-15',
    httpClient: Stripe.createFetchHttpClient(),
  })
  
  const webhookSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET') || ''
  
  try {
    const body = await req.text()
    const event = stripe.webhooks.constructEvent(body, signature, webhookSecret)

    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent = event.data.object as Stripe.PaymentIntent
      
      const supabaseAdmin = createClient(
        Deno.env.get('SUPABASE_URL') ?? '',
        Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
      )
      
      // 1. Check for duplicate processing
      const { data: existingPayment } = await supabaseAdmin
        .from('payments')
        .select('id')
        .eq('provider_payment_id', paymentIntent.id)
        .single()
        
      if (existingPayment) {
        return new Response(JSON.stringify({ received: true, note: 'Duplicate processing prevented' }), { status: 200 })
      }
      
      // 2. Safely create order in DB as admin
      const d = new Date();
      const orderNum = 'BL-' + d.getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
      const { data: order, error: orderError } = await supabaseAdmin
        .from('orders')
        .insert({
          customer_id: paymentIntent.metadata.userId,
          branch_id: paymentIntent.metadata.branchId,
          delivery_type: paymentIntent.metadata.deliveryType,
          payment_method: paymentIntent.payment_method_types[0],
          payment_status: 'paid',
          subtotal_sek: paymentIntent.amount / 100,
          delivery_fee_sek: 0,
          total_sek: paymentIntent.amount / 100,
          status: 'confirmed',
          order_number: orderNum
        })
        .select()
        .single()
        
      if (orderError) throw orderError;
      
      // 3. Record payment
      await supabaseAdmin
        .from('payments')
        .insert({
          order_id: order.id,
          provider: 'stripe',
          provider_payment_id: paymentIntent.id,
          amount_sek: paymentIntent.amount / 100,
          status: 'succeeded'
        })

    }

    return new Response(JSON.stringify({ received: true }), { status: 200 })
  } catch (err: any) {
    return new Response(`Webhook Error: ${err.message}`, { status: 400 })
  }
})
