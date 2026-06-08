import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useWorkspace } from '../context/WorkspaceContext';
import { getTables } from '../api/app';
import { globalSearch } from '../api/search';
import { isNumericType, isDateType } from '../utils/helpers';
import Card, { CardBody, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';
import Alert from '../components/ui/Alert';
import * as Icons from '../components/ui/Icons';
import '../styles/search.css';

const TEXT_OPS = [
  { value: 'contains', label: 'Contains' },
  { value: 'eq', label: 'Equals' },
  { value: 'startsWith', label: 'Starts With' },
  { value: 'endsWith', label: 'Ends With' },
];

const NUM_OPS = [
  { value: 'eq', label: 'Equals' },
  { value: 'gt', label: 'Greater Than' },
  { value: 'gte', label: 'Greater or Equal' },
  { value: 'lt', label: 'Less Than' },
  { value: 'lte', label: 'Less or Equal' },
  { value: 'between', label: 'Between' },
];

export default function GlobalSearch() {
  const { token } = useAuth();
  const { activeWorkspace, setTables } = useWorkspace();
  const [query, setQuery] = useState('');
  const [textFilter, setTextFilter] = useState({ field: '', operator: 'contains', value: '' });
  const [advancedFilters, setAdvancedFilters] = useState([]);
  const [results, setResults] = useState([]);
  const [resultsCount, setResultsCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');

  const workspaceId = activeWorkspace?.workspace_id;

  useEffect(() => {
    if (!workspaceId) return;
    getTables(workspaceId, token)
      .then((res) => {
        const tableData = res.data || [];
        setTables(tableData);

        const filters = [];
        tableData.forEach((table) => {
          (table.schema || []).forEach((col) => {
            if (isNumericType(col.dataType) || isDateType(col.dataType)) {
              filters.push({
                key: `${table.tableName}.${col.columnName}`,
                tableName: table.tableName,
                columnName: col.columnName,
                dataType: col.dataType,
                operator: isDateType(col.dataType) ? 'gte' : 'gte',
                value: '',
                value2: '',
              });
            }
          });
        });
        setAdvancedFilters(filters);
      })
      .catch(() => {});
  }, [workspaceId, token, setTables]);

  const buildFilters = () => {
    const filters = {};

    if (textFilter.field && textFilter.value) {
      filters[textFilter.field] = {
        [textFilter.operator]: textFilter.value,
      };
    }

    advancedFilters.forEach((f) => {
      if (!f.value && !f.value2) return;
      const key = f.columnName;
      if (f.operator === 'between' && f.value && f.value2) {
        filters[key] = { between: [f.value, f.value2] };
      } else if (f.value) {
        filters[key] = { [f.operator]: f.value };
      }
    });

    return Object.keys(filters).length > 0 ? filters : undefined;
  };

  const handleSearch = async () => {
    if (!query.trim()) {
      setError('Enter a search query.');
      return;
    }

    setLoading(true);
    setError('');
    setSearched(true);

    try {
      const payload = {
        query: query.trim(),
        workspaceId,
        limit: 20,
      };
      const filters = buildFilters();
      if (filters) payload.filters = filters;

      const res = await globalSearch(payload, token);
      setResults(res.data || []);
      setResultsCount(res.resultsCount || 0);
    } catch (err) {
      setError(err.message);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  const updateAdvanced = (key, field, value) => {
    setAdvancedFilters((fs) =>
      fs.map((f) => (f.key === key ? { ...f, [field]: value } : f))
    );
  };

  const scoreColor = (score) => {
    if (score >= 0.8) return 'score-high';
    if (score >= 0.5) return 'score-mid';
    return 'score-low';
  };

  return (
    <div className="page-content search-page">
      <div className="page-header search-header">
        <h1>Global Search</h1>
        <p>Hybrid search across all tables — ranked by relevance</p>
      </div>

      <div className="search-hero">
        <div className="search-input-wrapper">
          <input
            className="search-input"
            type="text"
            placeholder="Search everything in your workspace..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <Button variant="primary" loading={loading} onClick={handleSearch}>
            Search
          </Button>
        </div>
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}

      <div className="search-filters">
        <Card>
          <CardBody>
            <CardTitle><Icons.Search size={16} /> Text Filter</CardTitle>
            <div className="filter-row">
              <input
                className="form-input"
                placeholder="Field name (optional)"
                value={textFilter.field}
                onChange={(e) => setTextFilter({ ...textFilter, field: e.target.value })}
              />
              <select
                className="form-input"
                value={textFilter.operator}
                onChange={(e) => setTextFilter({ ...textFilter, operator: e.target.value })}
              >
                {TEXT_OPS.map((op) => (
                  <option key={op.value} value={op.value}>{op.label}</option>
                ))}
              </select>
              <input
                className="form-input"
                placeholder="Value"
                value={textFilter.value}
                onChange={(e) => setTextFilter({ ...textFilter, value: e.target.value })}
              />
            </div>
          </CardBody>
        </Card>

        {advancedFilters.length > 0 && (
          <Card>
            <CardBody>
              <CardTitle><Icons.Tables size={16} /> Numeric & Date Filters</CardTitle>
              <div className="advanced-filters-grid">
                {advancedFilters.map((f) => (
                  <div key={f.key} className="advanced-filter-item">
                    <span className="filter-label">
                      {f.tableName}.{f.columnName}
                      <span className="filter-type">{f.dataType}</span>
                    </span>
                    <select
                      className="form-input"
                      value={f.operator}
                      onChange={(e) => updateAdvanced(f.key, 'operator', e.target.value)}
                    >
                      {(isDateType(f.dataType) ? NUM_OPS : NUM_OPS).map((op) => (
                        <option key={op.value} value={op.value}>{op.label}</option>
                      ))}
                    </select>
                    <input
                      className="form-input"
                      placeholder="Value"
                      value={f.value}
                      onChange={(e) => updateAdvanced(f.key, 'value', e.target.value)}
                    />
                    {f.operator === 'between' && (
                      <input
                        className="form-input"
                        placeholder="To"
                        value={f.value2}
                        onChange={(e) => updateAdvanced(f.key, 'value2', e.target.value)}
                      />
                    )}
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        )}
      </div>

      {loading && (
        <div className="search-loading">
          <LoadingSpinner size="lg" label="Searching across all tables..." />
          <div className="skeleton-list">
            {[1, 2, 3].map((i) => (
              <div key={i} className="skeleton-card" />
            ))}
          </div>
        </div>
      )}

      {!loading && searched && results.length === 0 && (
        <EmptyState
          icon={<Icons.Search />}
          title="No results found"
          description="Try different keywords or adjust your filters."
          actionLabel="Clear and retry"
          onAction={() => { setQuery(''); setSearched(false); }}
        />
      )}

      {!loading && results.length > 0 && (
        <div className="search-results">
          <p className="results-count">{resultsCount} results — ranked by relevance</p>
          {results.map((item, i) => (
            <Card key={`${item.source_row_id}-${i}`} className="result-card" glow>
              <CardBody>
                <div className="result-header">
                  <span className={`result-score ${scoreColor(item.score)}`}>
                    Score: {(item.score * 100).toFixed(1)}
                  </span>
                  <span className="result-source">
                    {item.source_table} · {item.source_row_id}
                  </span>
                </div>
                <div className="result-metadata">
                  <h4>Record Data</h4>
                  <pre>{JSON.stringify(item.metadata, null, 2)}</pre>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
