require('dotenv').config();
const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const path = require('path');
const app = express();

app.use(express.static('public'));
app.use(express.json());

const DOMAIN = process.env.DOMAIN || 'http://localhost:3000';

app.post('/create-checkout-session', async (req, res) => {
  const { name, email, age, sex, goal, restrictions, habits, history } = req.body;

  try {
    const session = await stripe.checkout.sessions.create({
      customer_email: email,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Planful Personalized Nutrition Strategy',
              description: `Personalized nutrition strategy for ${name}. Goal: ${goal}.`,
            },
            unit_amount: 7500, // $75.00
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${DOMAIN}/success.html`,
      cancel_url: `${DOMAIN}/index.html#form`,
      metadata: {
        name,
        age,
        sex,
        goal,
        restrictions: Array.isArray(restrictions) ? restrictions.join(', ') : restrictions,
        habits,
        history,
      }
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error('Error creating checkout session:', error);
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => console.log(`Server running on http://0.0.0.0:${PORT}`));
