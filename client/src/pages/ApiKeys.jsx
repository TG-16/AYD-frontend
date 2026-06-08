import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { createApiKey } from '../api/auth';
import { getApiKeys } from '../api/app';
import { copyToClipboard } from '../utils/helpers';
import Card, { CardBody, CardTitle } from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Alert from '../components/ui/Alert';
import * as Icons from '../components/ui/Icons';
import '../styles/api-keys.css';

export default function ApiKeys() {
  const { token } = useAuth();
  const [keys, setKeys] = useState([]);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');
  const [newKey, setNewKey] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    getApiKeys(token)
      .then((res) => setKeys(res.data || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [token]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setCreating(true);
    setError('');
    try {
      const res = await createApiKey(name.trim(), token);
      setNewKey(res.data?.apiKey);
      setName('');
      const listRes = await getApiKeys(token);
      setKeys(listRes.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setCreating(false);
    }
  };

  const handleCopy = async () => {
    await copyToClipboard(newKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="page-content page-loading">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>API Keys</h1>
        <p>Manage programmatic access to your AYD account</p>
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}

      <Card className="create-key-card">
        <CardBody>
          <CardTitle><Icons.Plus size={16} /> Create API Key</CardTitle>
          <form onSubmit={handleCreate} className="create-form inline-form">
            <Input
              label="Key name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Production Key"
            />
            <Button type="submit" variant="primary" loading={creating}>
              Create Key
            </Button>
          </form>
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <CardTitle><Icons.ApiKeys size={16} /> Your API Keys ({keys.length})</CardTitle>
          {keys.length === 0 ? (
            <p className="text-muted">No API keys yet. Create one above.</p>
          ) : (
            <div className="keys-table-wrapper">
              <table className="keys-table">
                <thead>
                  <tr>
                    <th>Name / Hint</th>
                    <th>Created</th>
                    <th>Last Used</th>
                  </tr>
                </thead>
                <tbody>
                  {keys.map((k) => (
                    <tr key={k.id}>
                      <td><code>{k.key_hint || k.name || '—'}</code></td>
                      <td>{k.created_at ? new Date(k.created_at).toLocaleDateString() : '—'}</td>
                      <td>{k.last_used_at ? new Date(k.last_used_at).toLocaleDateString() : 'Never'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardBody>
      </Card>

      <Modal
        isOpen={!!newKey}
        onClose={() => setNewKey(null)}
        title="API Key Created"
        size="lg"
      >
        <div className="key-reveal">
          <div className="key-warning" style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
            <Icons.Warning size={16} /> Copy this key now. It will not be shown again.
          </div>
          <div className="key-display">
            <code>{newKey}</code>
            <Button variant="outline" size="sm" onClick={handleCopy}>
              {copied ? 'Copied!' : <><Icons.Copy size={14} /> Copy</>}
            </Button>
          </div>
          <p className="key-usage">
            Use this key in the <code>x-api-key</code> header for programmatic access.
          </p>
          <Button variant="primary" onClick={() => setNewKey(null)}>
            I've saved my key
          </Button>
        </div>
      </Modal>
    </div>
  );
}
