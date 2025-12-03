import { Link } from 'react-router-dom'

export default function Sidebar({ activeTab }) {
  const tabs = [
    { id: 'patients', label: 'Patients', icon: '👥', path: '/patients' },
    { id: 'doctors', label: 'Doctors', icon: '👨‍⚕️', path: '/doctors' },
    { id: 'appointments', label: 'Appointments', icon: '📅', path: '/appointments' },
  ]

  return (
    <aside className="w-64 bg-gray-900 text-white p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">HMS</h1>
        <p className="text-gray-400 text-sm">Hospital Management</p>
      </div>

      <nav className="space-y-2">
        {tabs.map((tab) => (
          <Link
            key={tab.id}
            to={tab.path}
            className={`block px-4 py-3 rounded flex items-center space-x-3 transition ${
              activeTab === tab.id
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-800'
            }`}
          >
            <span className="text-xl">{tab.icon}</span>
            <span>{tab.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  )
}
