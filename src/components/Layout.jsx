import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'

export default function Layout() {
  const location = useLocation()

  // Map routes to sidebar tab names
  const getActiveTab = () => {
    const path = location.pathname
    if (path.includes('/patients')) return 'patients'
    if (path.includes('/doctors')) return 'doctors'
    if (path.includes('/appointments')) return 'appointments'
    if (path.includes('/billing')) return 'billing'
    return 'patients'
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar activeTab={getActiveTab()} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
