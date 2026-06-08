import React from 'react';
import Button from '../components/ui/Button';
import * as Icons from '../components/ui/Icons';
import '../styles/pricing.css';

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    desc: 'Perfect for side projects and learning.',
    features: [
      '1 workspace',
      '5 tables per workspace',
      '1,000 requests / month',
      'Hybrid search included',
      'Community support',
    ],
    cta: 'Get started',
    href: '/register',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/ month',
    desc: 'For growing apps and small teams.',
    features: [
      '5 workspaces',
      'Unlimited tables',
      '50,000 requests / month',
      'Priority hybrid search',
      'API key management',
      'Email support',
    ],
    cta: 'Start Pro trial',
    href: '/register',
    highlighted: true,
  },
  {
    name: 'Business',
    price: '$99',
    period: '/ month',
    desc: 'Enterprise-grade for production workloads.',
    features: [
      'Unlimited workspaces',
      'Unlimited tables',
      '500,000 requests / month',
      'Advanced filters & analytics',
      'SSO & team management',
      'Dedicated support & SLA',
    ],
    cta: 'Contact sales',
    href: '/upgrade',
    highlighted: false,
  },
];

const comparison = [
  { feature: 'Workspaces', free: '1', pro: '5', business: 'Unlimited' },
  { feature: 'Monthly requests', free: '1,000', pro: '50,000', business: '500,000' },
  { feature: 'Hybrid search', free: '✓', pro: '✓', business: '✓' },
  { feature: 'API keys', free: '1', pro: '10', business: 'Unlimited' },
  { feature: 'Support', free: 'Community', pro: 'Email', business: 'Dedicated' },
  { feature: 'SLA', free: '—', pro: '—', business: '99.95%' },
];

export default function Pricing() {
  return (
    <div className="pricing-page">
      <section className="pricing-hero">
        <div className="container">
          <h1>Simple, transparent pricing</h1>
          <p>No platform fees. Enterprise-grade features available to everyone.</p>
        </div>
      </section>

      <section className="pricing-cards-section">
        <div className="container pricing-cards">
          {plans.map((plan) => (
            <div key={plan.name} className={`pricing-card ${plan.highlighted ? 'highlighted' : ''}`}>
              {plan.highlighted && <span className="pricing-badge">Most popular</span>}
              <h2>{plan.name}</h2>
              <div className="pricing-price">
                <span className="price">{plan.price}</span>
                <span className="period">{plan.period}</span>
              </div>
              <p className="pricing-desc">{plan.desc}</p>
              <ul className="pricing-features">
                {plan.features.map((f) => (
                  <li key={f}><Icons.Check size={14} /> {f}</li>
                ))}
              </ul>
              <Button
                href={plan.href}
                variant={plan.highlighted ? 'primary' : 'outline'}
                className="pricing-cta"
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </section>

      <section className="pricing-comparison">
        <div className="container">
          <h2>Compare plans</h2>
          <div className="comparison-table-wrapper">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Free</th>
                  <th>Pro</th>
                  <th>Business</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.feature}>
                    <td>{row.feature}</td>
                    <td>{row.free}</td>
                    <td>{row.pro}</td>
                    <td>{row.business}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="pricing-cta">
        <div className="container">
          <h2>Ready to ship faster?</h2>
          <p>Start free and upgrade when you need more.</p>
          <Button href="/register" variant="primary" size="lg">Get started free</Button>
        </div>
      </section>
    </div>
  );
}
