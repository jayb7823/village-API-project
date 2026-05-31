import { useState } from 'react';
import DataTable from '../Common/DataTable';

export default function UserManagement({ users, onUpdateStatus }) {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const columns = [
    { header: 'Business Name', accessor: 'businessName' },
    { header: 'Email', accessor: 'email' },
    { 
      header: 'Plan', 
      accessor: 'planType',
      render: (row) => (
        <span className={`badge ${
          row.planType === 'UNLIMITED' ? 'badge-success' :
          row.planType === 'PRO' ? 'badge-warning' : ''
        }`}>
          {row.planType}
        </span>
      )
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (row) => (
        <span className={`badge ${
          row.status === 'ACTIVE' ? 'badge-success' :
          row.status === 'PENDING_APPROVAL' ? 'badge-warning' : 'badge-danger'
        }`}>
          {row.status}
        </span>
      )
    },
    { header: 'Requests Today', accessor: 'dailyRequests' },
    {
      header: 'Actions',
      accessor: 'id',
      render: (row) => (
        <div className="flex gap-2">
          {row.status === 'PENDING_APPROVAL' && (
            <>
              <button 
                onClick={() => onUpdateStatus(row.id, 'ACTIVE')}
                className="text-green-600 hover:text-green-800"
              >
                Approve
              </button>
              <button 
                onClick={() => onUpdateStatus(row.id, 'REJECTED')}
                className="text-red-600 hover:text-red-800"
              >
                Reject
              </button>
            </>
          )}
          {row.status === 'ACTIVE' && (
            <button 
              onClick={() => onUpdateStatus(row.id, 'SUSPENDED')}
              className="text-yellow-600 hover:text-yellow-800"
            >
              Suspend
            </button>
          )}
        </div>
      )
    },
  ];

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">User Management</h2>
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Search users..."
            className="input-field w-64"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select 
            className="input-field w-48"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="PENDING_APPROVAL">Pending</option>
            <option value="ACTIVE">Active</option>
            <option value="SUSPENDED">Suspended</option>
          </select>
        </div>
      </div>
      <DataTable columns={columns} data={users} />
    </div>
  );
}