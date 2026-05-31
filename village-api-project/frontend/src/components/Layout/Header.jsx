export default function Header({ user, onLogout }) {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">
            Welcome, {user?.businessName || user?.email || 'User'}
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <span className={`badge ${
            user?.planType === 'UNLIMITED' ? 'badge-success' : 
            user?.planType === 'PRO' ? 'badge-warning' : ''
          }`}>
            {user?.planType || 'FREE'} Plan
          </span>
          <button onClick={onLogout} className="btn-secondary">
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}