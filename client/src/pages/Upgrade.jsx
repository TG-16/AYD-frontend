import React from 'react';
import Button from '../components/ui/Button';
import * as Icons from '../components/ui/Icons';
import '../styles/upgrade.css';

const plans = [
  {
    name: 'Free',
    price: '$0',
    current: true,
    features: ['1 workspace', '1,000 requests/mo', '1 API key', 'Hybrid search'],
  },
  {
    name: 'Pro',
    price: '$29',
    popular: true,
    features: [
      '5 workspaces',
      '50,000 requests/mo',
      '10 API keys',
      'Priority search',
      'Email support',
    ],
  },
  {
    name: 'Business',
    price: '$99',
    features: [
      'Unlimited workspaces',
      '500,000 requests/mo',
      'Unlimited API keys',
      'SSO & teams',
      '99.95% SLA',
      'Dedicated support',
    ],
  },
];

const matrix = [
  { feature: 'Workspaces', free: '1', pro: '5', business: '∞' },
  { feature: 'Monthly requests', free: '1K', pro: '50K', business: '500K' },
  { feature: 'Storage', free: '1 GB', pro: '10 GB', business: '100 GB' },
  { feature: 'Hybrid search', free: '✓', pro: '✓', business: '✓' },
  { feature: 'API keys', free: '1', pro: '10', business: '∞' },
  { feature: 'Autoscaling', free: '—', pro: '✓', business: '✓' },
  { feature: 'Point-in-time recovery', free: '—', pro: '—', business: '✓' },
  { feature: 'SSO', free: '—', pro: '—', business: '✓' },
  { feature: 'Support', free: 'Community', pro: 'Email', business: 'Dedicated' },
];

export default function Upgrade() {
  return (
    <div className="page-content upgrade-page">
      <div className="page-header">
        <h1>Upgrade Your Plan</h1>
        <p>Scale your database platform as you grow</p>
      </div>

      <div className="upgrade-banner">
        <span className="upgrade-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          <Icons.Upgrade size={14} /> Limited offer
        </span>
        <h2>Get 2× requests on Pro for your first 3 months</h2>
      </div>

      <div className="upgrade-plans">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`upgrade-card ${plan.popular ? 'popular' : ''} ${plan.current ? 'current' : ''}`}
          >
            {plan.popular && <span className="plan-badge">Recommended</span>}
            {plan.current && <span className="plan-badge current-badge">Current plan</span>}
            <h3>{plan.name}</h3>
            <div className="upgrade-price">
              <span>{plan.price}</span>
              {plan.price !== '$0' && <small>/mo</small>}
            </div>
            <ul>
              {plan.features.map((f) => (
                <li key={f}><Icons.Check size={14} /> {f}</li>
              ))}
            </ul>
            <Button
              variant={plan.current ? 'outline' : 'primary'}
              disabled={plan.current}
              className="upgrade-cta"
            >
              {plan.current ? 'Current Plan' : `Upgrade to ${plan.name}`}
            </Button>
          </div>
        ))}
      </div>

      <div className="feature-matrix">
        <h2>Full feature comparison</h2>
        <div className="matrix-wrapper">
          <table className="matrix-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>Free</th>
                <th>Pro</th>
                <th>Business</th>
              </tr>
            </thead>
            <tbody>
              {matrix.map((row) => (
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

      <div className="upgrade-footer-cta">
        <h3>Need a custom enterprise plan?</h3>
        <p>Contact our sales team for volume pricing, dedicated infrastructure, and custom SLAs.</p>
        <Button variant="outline">Contact Sales</Button>
      </div>
    </div>
  );
}
