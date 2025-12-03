import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import PatientList from '../components/patients/PatientList'
import DoctorList from '../components/doctors/DoctorList'
import AppointmentList from '../components/appointments/AppointmentList'
import BillingList from '../components/billing/BillingList'

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('patients')
  const navigate = useNavigate()

  const renderContent = () => {
    switch (activeTab) {
      case 'patients':
        return <PatientList />
      case 'doctors':
        return <DoctorList />
      case 'appointments':
        return <AppointmentList />
      case 'billing':
        return <BillingList />
      default:
        return <PatientList />
    }
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  )
}
