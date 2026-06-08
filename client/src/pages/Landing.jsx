import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import * as Icons from '../components/ui/Icons';
import '../styles/landing.css';

const heroImages = [
  'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=82',
  'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=82',
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=82',
];

const features = [
  {
    icon: <Icons.Search size={22} />,
    title: 'Search that understands shape and meaning',
    desc: 'Blend keyword, fuzzy, vector, and filtered search so every table becomes discoverable from one query.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=760&q=80',
  },
  {
    icon: <Icons.Workspaces size={22} />,
    title: 'Workspaces for every product environment',
    desc: 'Create isolated databases for clients, teams, staging, and experiments without rebuilding infrastructure.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=760&q=80',
  },
  {
    icon: <Icons.Plug size={22} />,
    title: 'APIs ready for apps and agents',
    desc: 'Use JWT sessions or API keys to connect dashboards, internal tools, autonomous workflows, and customer apps.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=760&q=80',
  },
];

const journey = [
  { label: 'Create', title: 'Create a workspace', detail: 'AYD provisions the database layer, registry, and access boundary.' },
  { label: 'Model', title: 'Define your tables', detail: 'Shape collections, fields, and table logic around the product you are building.' },
  { label: 'Search', title: 'Search everything', detail: 'Run hybrid queries across structured records and semantic intent in milliseconds.' },
  { label: 'Ship', title: 'Connect your API', detail: 'Give users, services, and agents secure access with keys or dashboard sessions.' },
];

const stats = [
  { value: '12M+', label: 'daily searches' },
  { value: '99.95%', label: 'platform uptime' },
  { value: '<120ms', label: 'workspace setup' },
  { value: '5x', label: 'faster backend launch' },
];

const endpoints = [
  {
    name: 'Workspace',
    method: 'POST',
    path: '/api/crud/createWorkspace',
    request: '{ "workspaceName": "marketplace_core" }',
    response: '{ "status": true, "workspaceId": "ws_live_29a" }',
  },
  {
    name: 'Search',
    method: 'POST',
    path: '/api/search/globalSearch',
    request: '{ "query": "wireless keyboard", "limit": 10 }',
    response: '{ "resultsCount": 3, "latency": "86ms", "data": [...] }',
  },
  {
    name: 'Insert',
    method: 'POST',
    path: '/api/crud/insertData',
    request: '{ "tableName": "products", "data": [{...}] }',
    response: '{ "status": true, "insertedCount": 24 }',
  },
];

const Reveal = ({ children, className = '', delay = 0 }) => (
  <div className={`reveal ${className}`} style={{ '--reveal-delay': `${delay}ms` }}>
    {children}
  </div>
);

export default function Landing() {
  const [activeEndpoint, setActiveEndpoint] = useState(1);
  const endpoint = endpoints[activeEndpoint];

  const copyCode = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="landing landing-v2">
      <section className="ayd-hero" style={{ '--hero-photo': `url(${heroImages[0]})` }}>
        <div className="hero-image-strip" aria-hidden="true">
          {heroImages.map((image, index) => (
            <span key={image} style={{ backgroundImage: `url(${image})`, '--strip-delay': `${index * 1.4}s` }} />
          ))}
        </div>

        <div className="container hero-composition">
          <Reveal className="hero-copy">
            <h1>AYD turns scattered data into a searchable backend for modern apps.</h1>
            <p>
              Build workspaces, store product data, expose secure APIs, and let users or agents search across every table with one vivid workflow.
            </p>
            <div className="hero-actions">
              <Button href="/register" variant="primary" size="lg">
                Start building <Icons.ChevronRight size={18} />
              </Button>
              <a href="#docs" className="btn btn-outline btn-lg">
                Explore APIs
              </a>
            </div>
          </Reveal>

          <Reveal className="hero-product-stage" delay={150}>
            <div className="search-orbit" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="product-window">
              <div className="window-top">
                <span />
                <span />
                <span />
                <strong>AYD Workspace</strong>
              </div>
              <div className="query-row">
                <Icons.Search size={18} />
                <span>wireless keyboard for remote teams</span>
                <b>86ms</b>
              </div>
              <div className="result-stack">
                {['products', 'orders', 'support_notes'].map((item, index) => (
                  <div className="result-card" key={item} style={{ '--card-delay': `${index * 0.35}s` }}>
                    <span className="result-index">0{index + 1}</span>
                    <div>
                      <strong>{item}</strong>
                      <p>Semantic match, filtered by workspace and ranked by intent.</p>
                    </div>
                    <em>{index === 0 ? '0.97' : index === 1 ? '0.84' : '0.76'}</em>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="stats-ribbon">
        <div className="container stats-ribbon-inner">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} className="stat-item" delay={index * 80}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="features" className="image-features">
        <div className="container">
          <Reveal className="section-heading">
            <h2>A backend interface that feels alive, visual, and immediately useful.</h2>
            <p>AYD is not just storage. It is the working layer where schemas, records, search, auth, and API access come together.</p>
          </Reveal>
          <div className="feature-gallery">
            {features.map((feature, index) => (
              <Reveal className="feature-panel" delay={index * 120} key={feature.title}>
                <img src={feature.image} alt="" loading="lazy" />
                <div className="feature-panel-body">
                  <span>{feature.icon}</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="journey-section">
        <div className="container journey-grid">
          <Reveal className="journey-copy">
            <h2>From blank workspace to searchable product system.</h2>
            <p>
              The homepage now mirrors the real AYD flow: create the workspace, model your data, search across it, and connect the API surface.
            </p>
            <Button href="/register" variant="primary">
              Create workspace <Icons.ChevronRight size={16} />
            </Button>
          </Reveal>

          <div className="journey-rail">
            {journey.map((step, index) => (
              <Reveal className="journey-step" delay={index * 110} key={step.title}>
                <span>{step.label}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="docs" className="api-lab">
        <div className="container api-lab-inner">
          <Reveal className="api-visual">
            <div className="api-tabs">
              {endpoints.map((item, index) => (
                <button
                  key={item.name}
                  className={activeEndpoint === index ? 'active' : ''}
                  onClick={() => setActiveEndpoint(index)}
                  type="button"
                >
                  {item.name}
                </button>
              ))}
            </div>
            <div className="api-code-window">
              <div className="api-code-head">
                <span className="doc-method method-post">{endpoint.method}</span>
                <code>{endpoint.path}</code>
                <button onClick={() => copyCode(endpoint.request)} type="button">
                  <Icons.Copy size={14} /> Copy
                </button>
              </div>
              <div className="code-columns">
                <pre>{endpoint.request}</pre>
                <pre>{endpoint.response}</pre>
              </div>
            </div>
          </Reveal>

          <Reveal className="api-copy" delay={120}>
            <h2>Developer-friendly endpoints, shown as an interactive lab.</h2>
            <p>
              Swap between workspace creation, search, and insert examples. The UI stays descriptive while still giving developers real request shapes.
            </p>
            <div className="signal-list">
              <span><Icons.Lock size={16} /> JWT and API key auth</span>
              <span><Icons.Branch size={16} /> Isolated environments</span>
              <span><Icons.Search size={16} /> Hybrid ranked results</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="final-cta">
        <div className="container final-cta-inner">
          <Reveal>
            <h2>Build the backend your interface already imagines.</h2>
            <p>Use AYD to launch searchable data products, internal tools, and agent-ready workflows from one modern frontend-friendly platform.</p>
            <div className="cta-actions">
              <Button href="/register" variant="primary" size="lg">Get started</Button>
              <Link to="/pricing" className="cta-link">View pricing <Icons.ChevronRight size={15} /></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
