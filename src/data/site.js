export const goals = [
  { id: 'rest-recover', title: 'Rest & Recover', blurb: 'Unwind, relax, and recharge in total comfort.', tone: 'warm' },
  { id: 'move-perform', title: 'Move & Perform', blurb: 'Supports movement, energy, and flexibility.', tone: 'steel' },
  { id: 'stay-ready', title: 'Stay Warm & Ready', blurb: 'Layered essentials built for everyday confidence.', tone: 'cool' },
  { id: 'style-shine', title: 'Style & Shine', blurb: 'Effortless looks made for every moment.', tone: 'rose' },
];

export const posts = [
  {
    slug: 'simple-daily-wellness-routine',
    title: 'How to Build a Simple Daily Wellness Routine',
    date: '2026-01-31', read: '2 min read', tone: 'steel',
    body: [
      'The best routine is the one you actually stick to. Start with three anchors: water when you wake up, movement at some point in the day, and a consistent bedtime.',
      'Once those feel automatic, layer in one supplement at a time so you can notice how each one fits your day.',
    ],
  },
  {
    slug: 'protein-greens-hydration',
    title: 'Protein, Greens & Hydration: What Your Body Really Needs',
    date: '2026-01-31', read: '3 min read', tone: 'warm',
    body: [
      'Protein, greens and fluids are the three basics most busy people under-do. A shake, a scoop of greens and an electrolyte drink can close the gap on hectic days.',
      'Whole foods come first — supplements are there to fill in, not replace.',
    ],
  },
  {
    slug: 'stress-energy-focus',
    title: 'Stress, Energy & Focus: Finding Your Natural Balance',
    date: '2026-01-31', read: '2 min read', tone: 'cool',
    body: [
      'Energy is mostly sleep, food and light. Get outside early, eat protein with breakfast, and keep caffeine to the first half of the day.',
      'In the evening, a calm routine — low light, no screens, something warm to drink — makes it easier to switch off.',
    ],
  },
  {
    slug: 'pre-workout-vs-daily-nutrition',
    title: "Pre-Workout vs Daily Nutrition: What's Right for You?",
    date: '2026-01-31', read: '3 min read', tone: 'rose',
    body: [
      'Pre-workout is about the next hour; daily nutrition is about the next year. If your basics are not in place, start there.',
      'If they are, a pre-workout can be a useful tool on hard training days — just keep an eye on total caffeine.',
    ],
  },
];

export const policies = {
  shipping: { title: 'Shipping & Returns', body: ['Orders are processed within 1–3 business days. Delivery times depend on your location and are shown at checkout.', 'Unopened items can be returned within 30 days of delivery. Contact us to start a return.'] },
  privacy: { title: 'Privacy Policy', body: ['We collect only the information needed to process and deliver your order. Payments are processed securely by Stripe; we never see or store your card details.', 'We do not sell your personal information.'] },
  refund: { title: 'Refund Policy', body: ['If something is wrong with your order, contact us within 30 days of delivery and we will make it right with a replacement or refund.', 'Refunds are issued to the original payment method.'] },
};

export const formatPrice = (cents) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
