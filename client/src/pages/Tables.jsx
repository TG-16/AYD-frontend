import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useWorkspace } from '../context/WorkspaceContext';
import { getTables } from '../api/app';
import { createTable, addColumns } from '../api/crud';
import { DATA_TYPES } from '../utils/helpers';
import Card, { CardBody, CardTitle } from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Alert from '../components/ui/Alert';
import * as Icons from '../components/ui/Icons';
import '../styles/tables.css';

const emptyColumn = () => ({
  name: '',
  dataType: 'text',
  notNull: false,
  unique: false,
});

export default function Tables() {
  const { token } = useAuth();
  const { activeWorkspace, activeTable, setActiveTable, tables, setTables } = useWorkspace();
  const [tableName, setTableName] = useState('');
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [applying, setApplying] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [newColumns, setNewColumns] = useState([emptyColumn()]);
  const [existingSchema, setExistingSchema] = useState([]);

  const workspaceId = activeWorkspace?.workspace_id;

  useEffect(() => {
    if (!workspaceId) return;
    setLoading(true);
    getTables(workspaceId, token)
      .then((res) => setTables(res.data || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [workspaceId, token, setTables]);

  useEffect(() => {
    const selected = tables.find((t) => t.tableName === activeTable);
    setExistingSchema(selected?.schema || []);
    setNewColumns([emptyColumn()]);
  }, [activeTable, tables]);

  const handleCreateTable = async (e) => {
    e.preventDefault();
    if (!tableName.trim()) return;
    setCreating(true);
    setError('');
    try {
      await createTable(workspaceId, tableName.trim(), token);
      setSuccess(`Table "${tableName}" created`);
      setTableName('');
      const res = await getTables(workspaceId, token);
      setTables(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setCreating(false);
    }
  };

  const handleSelectTable = (name) => {
    setActiveTable(name);
  };

  const updateColumn = (index, field, value) => {
    setNewColumns((cols) =>
      cols.map((c, i) => (i === index ? { ...c, [field]: value } : c))
    );
  };

  const addColumnRow = () => {
    setNewColumns((cols) => [...cols, emptyColumn()]);
  };

  const removeColumnRow = (index) => {
    setNewColumns((cols) => cols.filter((_, i) => i !== index));
  };

  const handleApplySchema = async () => {
    const validCols = newColumns.filter((c) => c.name.trim());
    if (validCols.length === 0) {
      setError('Add at least one column with a name.');
      return;
    }

    setApplying(true);
    setError('');
    try {
      const columns = validCols.map((c) => ({
        name: c.name.trim(),
        dataType: c.dataType,
        constraints: { notNull: c.notNull, unique: c.unique },
        ...(c.dataType === 'id' && c.refTable
          ? {
              foreignKey: {
                referenceTable: c.refTable,
                referenceColumn: 'id',
              },
            }
          : {}),
      }));

      await addColumns(activeTable, workspaceId, columns, token);
      setSuccess('Columns added successfully');
      setNewColumns([emptyColumn()]);
      const res = await getTables(workspaceId, token);
      setTables(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setApplying(false);
    }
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
        <h1>Tables</h1>
        <p>Manage schemas in {activeWorkspace?.workspace_name}</p>
        {activeTable && (
          <span className="active-table-badge">Active: {activeTable}</span>
        )}
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

      <div className="tables-layout">
        <div className="tables-left">
          <Card>
            <CardBody>
              <CardTitle><Icons.Plus size={16} /> Create Table</CardTitle>
              <form onSubmit={handleCreateTable} className="create-form inline-form">
                <Input
                  label="Table name"
                  value={tableName}
                  onChange={(e) => setTableName(e.target.value)}
                  placeholder="products"
                  hint="Must start with letter or underscore"
                />
                <Button type="submit" variant="primary" loading={creating}>
                  Create
                </Button>
              </form>
            </CardBody>
          </Card>

          <Card className="tables-list-card">
            <CardBody>
              <CardTitle><Icons.Tables size={16} /> Tables ({tables.length})</CardTitle>
              {tables.length === 0 ? (
                <p className="text-muted">No tables yet. Create one above.</p>
              ) : (
                <ul className="tables-list">
                  {tables.map((t) => (
                    <li key={t.tableName}>
                      <button
                        className={`table-item ${activeTable === t.tableName ? 'active' : ''}`}
                        onClick={() => handleSelectTable(t.tableName)}
                      >
                        <span className="table-name">{t.tableName}</span>
                        <span className="table-cols">{t.schema?.length || 0} cols</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </CardBody>
          </Card>
        </div>

        <div className="tables-right">
          {activeTable ? (
            <Card>
              <CardBody>
                <CardTitle><Icons.Tables size={16} /> Schema: {activeTable}</CardTitle>

                {existingSchema.length > 0 && (
                  <div className="existing-schema">
                    <h4>Existing columns</h4>
                    <table className="schema-table">
                      <thead>
                        <tr>
                          <th>Column</th>
                          <th>Type</th>
                        </tr>
                      </thead>
                      <tbody>
                        {existingSchema.map((col) => (
                          <tr key={col.columnName}>
                            <td><code>{col.columnName}</code></td>
                            <td>{col.dataType}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                <h4 className="add-columns-title">Add new columns</h4>
                <div className="columns-editor">
                  {newColumns.map((col, i) => (
                    <div key={i} className="column-row">
                      <input
                        className="form-input"
                        placeholder="column_name"
                        value={col.name}
                        onChange={(e) => updateColumn(i, 'name', e.target.value)}
                      />
                      <select
                        className="form-input"
                        value={col.dataType}
                        onChange={(e) => updateColumn(i, 'dataType', e.target.value)}
                      >
                        {DATA_TYPES.map((dt) => (
                          <option key={dt.value} value={dt.value}>{dt.label}</option>
                        ))}
                      </select>
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={col.notNull}
                          onChange={(e) => updateColumn(i, 'notNull', e.target.checked)}
                        />
                        NOT NULL
                      </label>
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={col.unique}
                          onChange={(e) => updateColumn(i, 'unique', e.target.checked)}
                        />
                        UNIQUE
                      </label>
                      {newColumns.length > 1 && (
                        <button
                          type="button"
                          className="remove-col-btn"
                          onClick={() => removeColumnRow(i)}
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <div className="schema-actions">
                  <Button variant="outline" size="sm" onClick={addColumnRow}>
                    <Icons.Plus size={14} /> Add Column
                  </Button>
                  <Button variant="primary" loading={applying} onClick={handleApplySchema}>
                    Apply Schema
                  </Button>
                </div>
              </CardBody>
            </Card>
          ) : (
            <Card>
              <CardBody>
                <p className="text-muted">Select a table to view and edit its schema.</p>
              </CardBody>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
