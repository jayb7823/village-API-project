import { Link, useLocation } from 'react-router-dom';

const menuItems = {
  admin: [
    { name: 'Dashboard', path: '/admin', icon: '📊' },
    { name: 'User Management', path: '/admin/users', icon: '👥' },
    { name: 'Village Browser', path: '/admin/villages', icon: '🏘️' },
    { name: 'API Logs', path: '/admin/logs', icon: '📋' },
  ],
  b2b: [
    { name: 'Dashboard', path: '/b2b', icon: '📊' },
    { name: 'API Keys', path: '/b2b/keys', icon: '🔑' },
    { name: 'Documentation', path: '/b2b/docs', icon: '📚' },
  ],
};

export default function Sidebar({ type = 'b2b' }) {
  const location = useLocation();
  const items = menuItems[type] || menuItems.b2b;

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen fixed left-0 top-0">
      <div className="p-6">
        <h2 className="text-2xl font-bold text-primary-600">
          {type === 'admin' ? 'Admin Panel' : 'VillageAPI'}
        </h2>
      </div>
      <nav className="mt-6">
        {items.map((item, idx) => (
          <Link
            key={idx}
            to={item.path}
            className={`flex items-center px-6 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 ${
              location.pathname === item.path ? 'bg-primary-50 text-primary-600 border-r-4 border-primary-600' : ''
            }`}
          >
            <span className="mr-3">{item.icon}</span>
            {item.name}
          </Link>
        ))}
      </nav>
    </div>
  );
}S