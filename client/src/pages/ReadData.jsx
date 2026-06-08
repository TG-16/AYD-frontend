import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useWorkspace } from '../context/WorkspaceContext';
import { readData, deleteSingleData } from '../api/crud';
import { FILTER_OPERATORS } from '../utils/helpers';
import Card, { CardBody, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Alert from '../components/ui/Alert';
import * as Icons from '../components/ui/Icons';
import '../styles/data.css';

const emptyFilter = () => ({ field: '', operator: 'eq', value: '' });

export default function ReadData() {
  const { token } = useAuth();
  const { activeWorkspace, activeTable } = useWorkspace();
  const [filters, setFilters] = useState([emptyFilter()]);
  const [limit, setLimit] = useState(20);
  const [page, setPage] = useState(1);
  const [results, setResults] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const workspaceId = activeWorkspace?.workspace_id;

  const buildFiltersObject = () => {
    const obj = {};
    filters.forEach(({ field, operator, value }) => {
      if (!field.trim() || value === '') return;
      if (operator === 'between') {
        const parts = value.split(',').map((v) => v.trim());
        if (parts.length === 2) obj[field] = { between: parts };
      } else if (operator === 'in' || operator === 'notIn') {
        obj[field] = { [operator]: value.split(',').map((v) => v.trim()) };
      } else if (operator === 'eq') {
        obj[field] = value;
      } else {
        obj[field] = { [operator]: value };
      }
    });
    return obj;
  };

  const handleFetch = async () => {
    if (!activeTable) {
      setError('Select a table first from the Tables page.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const filterObj = buildFiltersObject();
      const payload = {
        workspaceId,
        tableName: activeTable,
        limit: Number(limit),
        page: Number(page),
      };
      if (Object.keys(filterObj).length > 0) payload.filters = filterObj;

      const res = await readData(payload, token);
      setResults(res.results || []);
      setMeta(res.meta || null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this record?')) return;
    try {
      await deleteSingleData({ workspaceId, tableName: activeTable, ids: [id] }, token);
      handleFetch();
    } catch (err) {
      setError(err.message);
    }
  };

  const updateFilter = (index, field, value) => {
    setFilters((f) => f.map((item, i) => (i === index ? { ...item, [field]: value } : item)));
  };

  const columns = results.length > 0 ? Object.keys(results[0]) : [];

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Read Data</h1>
        <p>Query and filter records from {activeTable || 'your table'}</p>
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}

      <Card className="filter-card">
        <CardBody>
          <CardTitle><Icons.Search size={16} /> Filter Builder</CardTitle>
          {filters.map((f, i) => (
            <div key={i} className="filter-row">
              <input
                className="form-input"
                placeholder="column"
                value={f.field}
                onChange={(e) => updateFilter(i, 'field', e.target.value)}
              />
              <select
                className="form-input"
                value={f.operator}
                onChange={(e) => updateFilter(i, 'operator', e.target.value)}
              >
                {FILTER_OPERATORS.map((op) => (
                  <option key={op.value} value={op.value}>{op.label}</option>
                ))}
              </select>
              <input
                className="form-input"
                placeholder="value (use a,b for between/in)"
                value={f.value}
                onChange={(e) => updateFilter(i, 'value', e.target.value)}
              />
              {filters.length > 1 && (
                <button
                  className="remove-col-btn"
                  onClick={() => setFilters((fs) => fs.filter((_, j) => j !== i))}
                >
                  ×
                </button>
              )}
            </div>
          ))}
          <div className="filter-controls">
            <Button variant="outline" size="sm" onClick={() => setFilters((f) => [...f, emptyFilter()])}>
              <Icons.Plus size={14} /> Add Filter
            </Button>
            <Input
              label="Limit"
              type="number"
              value={limit}
              onChange={(e) => setLimit(e.target.value)}
              className="limit-input"
            />
            <Input
              label="Page"
              type="number"
              value={page}
              onChange={(e) => setPage(e.target.value)}
              className="limit-input"
            />
            <Button variant="primary" loading={loading} onClick={handleFetch}>
              Fetch Data
            </Button>
          </div>
        </CardBody>
      </Card>

      {loading && (
        <div className="page-loading">
          <LoadingSpinner label="Fetching records..." />
        </div>
      )}

      {!loading && results.length > 0 && (
        <Card>
          <CardBody>
            <div className="results-header">
              <CardTitle><Icons.Tables size={16} /> Results {meta && `(${meta.count} total)`}</CardTitle>
            </div>
            <div className="results-table-wrapper">
              <table className="results-table">
                <thead>
                  <tr>
                    {columns.map((col) => (
                      <th key={col}>{col}</th>
                    ))}
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((row, i) => (
                    <tr key={row.id || i}>
                      {columns.map((col) => (
                        <td key={col}>
                          {typeof row[col] === 'object'
                            ? JSON.stringify(row[col])
                            : String(row[col] ?? '')}
                        </td>
                      ))}
                      <td>
                        {row.id && (
                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(row.id)}
                          >
                            Delete
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>
      )}

      {!loading && meta && results.length === 0 && (
        <p className="text-muted text-center">No records found matching your filters.</p>
      )}
    </div>
  );
}
