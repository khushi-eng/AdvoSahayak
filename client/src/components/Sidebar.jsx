import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/research', label: 'Research', icon: '🔍' },
    { path: '/drafting', label: 'Drafting', icon: '📝' },
    { path: '/hearing-document', label: 'Hearing Docs', icon: '⚖️' },
  ];

  return (
    <div className="w-64 bg-blue-900 text-white">
      <div className="p-6">
        <h1 className="text-2xl font-bold">AdvoSahayak</h1>
        <p className="text-blue-200 text-sm">AI Legal Assistant</p>
      </div>
      <nav className="mt-6">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center px-6 py-3 text-sm font-medium transition-colors duration-200 ${
              location.pathname === item.path
                ? 'bg-blue-800 text-white'
                : 'text-blue-200 hover:bg-blue-800 hover:text-white'
            }`}
          >
            <span className="mr-3">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;