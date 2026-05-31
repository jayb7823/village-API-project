import Sidebar from './Sidebar';
import Header from './Header';

export default function DashboardLayout({ children, type, user, onLogout }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar type={type} />
      <div className="ml-64">
        <Header user={user} onLogout={onLogout} />
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
