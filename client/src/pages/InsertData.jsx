import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useWorkspace } from '../context/WorkspaceContext';
import { insertData } from '../api/crud';
import { parseJsonSafe } from '../utils/helpers';
import Card, { CardBody, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Alert from '../components/ui/Alert';
import '../styles/data.css';

const SAMPLE = `[
  { "description": "Mechanical Keyboard", "amount": 89.99 },
  { "description": "4K Monitor", "amount": 349.99 }
]`;

export default function InsertData() {
  const { token } = useAuth();
  const { activeWorkspace, activeTable, tables } = useWorkspace();
  const [jsonText, setJsonText] = useState(SAMPLE);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const workspaceId = activeWorkspace?.workspace_id;

  const handleFormat = () => {
    const parsed = parseJsonSafe(jsonText);
    if (parsed.ok) {
      setJsonText(JSON.stringify(parsed.data, null, 2));
      setError('');
    } else {
      setError(`Invalid JSON: ${parsed.error}`);
    }
  };

  const handleSubmit = async () => {
    if (!activeTable) {
      setError('Select a table first from the Tables page.');
      return;
    }

    const parsed = parseJsonSafe(jsonText);
    if (!parsed.ok) {
      setError(`Invalid JSON: ${parsed.error}`);
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const res = await insertData(activeTable, workspaceId, parsed.data, token);
      setSuccess(res.message || `Inserted ${res.insertedCount || ''} row(s) successfully`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Insert Data</h1>
        <p>Insert rows into your tables as JSON</p>
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

      <div className="data-layout">
        <Card className="table-selector-card">
          <CardBody>
            <CardTitle>Target Table</CardTitle>
            {activeTable ? (
              <div className="active-table-info">
                <code>{activeTable}</code>
                <span className="text-muted">in {activeWorkspace?.workspace_name}</span>
              </div>
            ) : (
              <p className="text-muted">
                No table selected. Go to <a href="/tables">Tables</a> and select one.
              </p>
            )}

            {tables.length > 0 && (
              <div className="table-quick-list">
                <span className="text-muted">Available:</span>
                {tables.map((t) => (
                  <code key={t.tableName} className="table-tag">{t.tableName}</code>
                ))}
              </div>
            )}
          </CardBody>
        </Card>

        <Card className="json-editor-card">
          <CardBody>
            <div className="editor-header">
              <CardTitle>JSON Data</CardTitle>
              <div className="editor-actions">
                <Button variant="outline" size="sm" onClick={handleFormat}>
                  Format
                </Button>
                <Button variant="primary" loading={loading} onClick={handleSubmit}>
                  Insert Data
                </Button>
              </div>
            </div>
            <textarea
              className="json-editor"
              value={jsonText}
              onChange={(e) => setJsonText(e.target.value)}
              spellCheck={false}
              rows={18}
            />
            <p className="editor-hint">
              Provide a single object or an array of objects matching your table schema.
            </p>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
