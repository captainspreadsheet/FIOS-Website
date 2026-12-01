// Netlify counts requests at its edge. Continue to the Next.js route below the limit.
export default function contactRateLimit() {}

export const config = {
  path: ['/api/contact', '/api/contact/fluent'],
  rateLimit: {
    windowLimit: 10,
    windowSize: 60,
    aggregateBy: ['ip', 'domain'],
  },
};
