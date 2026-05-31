export default function AnalyticsCards({ stats }) {
  const cards = [
    {
      title: 'Total Villages',
      value: stats?.totalVillages?.toLocaleString() || '0',
      change: stats?.villageChange || '+0%',
      icon: '🏘️',
      color: 'bg-blue-500',
    },
    {
      title: 'Active Users',
      value: stats?.activeUsers || '0',
      change: stats?.userChange || '+0%',
      icon: '👥',
      color: 'bg-green-500',
    },
    {
      title: "Today's API Requests",
      value: stats?.todayRequests?.toLocaleString() || '0',
      change: `${stats?.requestChange || 0}% vs yesterday`,
      icon: '📡',
      color: 'bg-purple-500',
    },
    {
      title: 'Avg Response Time',
      value: `${stats?.avgResponseTime || 0}ms`,
      change: stats?.slaStatus || 'Within SLA',
      icon: '⚡',
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {cards.map((card, idx) => (
        <div key={idx} className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">{card.title}</p>
              <p className="text-2xl font-bold mt-1">{card.value}</p>
              <p className="text-sm text-green-600 mt-1">{card.change}</p>
            </div>
            <div className={`${card.color} text-white p-3 rounded-lg text-2xl`}>
              {card.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}