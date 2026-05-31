import { useState } from 'react';
import DataTable from '../Common/DataTable';

export default function ApiLogsViewer({ logs }) {
  const [dateRange, setDateRange] = useState('today');
  const [statusFilter, setStatusFilter] = useState('all');

  const columns = [
    { 
      header: 'Timestamp', 
      accessor: 'createdAt',
      render: (row) => new Date(row.createdAt).toLocaleString()
    },
    { 
      header: 'API Key', 
      accessor: 'apiKey',
      render: (row) => row.apiKey?.substring(0, 8) + '****'
    },
    { header: 'User', accessor: 'user.businessName' },
    { header: 'Endpoint', accessor: 'endpoint' },
    { 
      header: 'Response Time', 
      accessor: 'responseTime',
      render: (row) => `${row.responseTime}ms`
    },
    { 
      header: 'Status', 
      accessor: 'statusCode',
      render: (row) => (
        <span className={`badge ${
          row.statusCode < 300 ? 'badge-success' :
          row.statusCode < 400 ? 'badge-warning' : 'badge-danger'
        }`}>
          {row.statusCode}
        </span>
      )
    },
    { header: 'IP', accessor: 'ipAddress' },
  ];

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">API Logs</h2>
        <div className="flex gap-4">
          <select 
            className="input-field w-48"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option value="today">Today</option>
            <option value="week">Last 7 Days</option>
            <option value="month">Last 30 Days</option>
          </select>
          <select 
            className="input-field w-48"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="2xx">2xx Success</option>
            <option value="4xx">4xx Client Error</option>
            <option value="5xx">5xx Server Error</option>
          </select>
          <button className="btn-secondary">Export CSV</button>
        </div>
      </div>
      <DataTable columns={columns} data={logs} />
    </div>
  );
}