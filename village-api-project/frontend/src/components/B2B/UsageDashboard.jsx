export default function UsageDashboard({ usage }) {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="card">
          <p className="text-sm text-gray-600">Today's Requests</p>
          <p className="text-3xl font-bold text-primary-600">
            {usage?.todayRequests?.toLocaleString() || 0}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            / {usage?.dailyLimit?.toLocaleString() || 5000} limit
          </p>
        </div>
        
        <div className="card">
          <p className="text-sm text-gray-600">This Month</p>
          <p className="text-3xl font-bold">{usage?.monthlyRequests?.toLocaleString() || 0}</p>
        </div>
        
        <div className="card">
          <p className="text-sm text-gray-600">Avg Response Time</p>
          <p className="text-3xl font-bold">{usage?.avgResponseTime || 0}ms</p>
        </div>
        
        <div className="card">
          <p className="text-sm text-gray-600">Success Rate</p>
          <p className="text-3xl font-bold text-green-600">{usage?.successRate || 100}%</p>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Usage Progress</h3>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className="bg-primary-600 h-4 rounded-full transition-all"
            style={{ width: `${Math.min(((usage?.todayRequests || 0) / (usage?.dailyLimit || 5000)) * 100, 100)}%` }}
          ></div>
        </div>
        <p className="text-sm text-gray-600 mt-2">
          {usage?.todayRequests || 0} / {usage?.dailyLimit || 5000} requests used today
        </p>
      </div>
    </div>
  );
}