import { useState, useEffect } from 'react'
import { getAllPatients, createPatient, updatePatient, deletePatient } from '../../utils/database'
import PatientForm from './PatientForm'
import PatientTable from './PatientTable'

export default function PatientList() {
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingPatient, setEditingPatient] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    loadPatients()
  }, [])

  const loadPatients = async () => {
    setLoading(true)
    try {
      const data = await getAllPatients()
      setPatients(data)
    } catch (err) {
      console.error('Error loading patients:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddPatient = async (patientData) => {
    try {
      await createPatient(patientData)
      await loadPatients()
      setShowForm(false)
    } catch (err) {
      console.error('Error adding patient:', err)
    }
  }

  const handleEditPatient = (patient) => {
    setEditingPatient(patient)
    setShowForm(true)
  }

  const handleUpdatePatient = async (patientData) => {
    try {
      await updatePatient(editingPatient.id, patientData)
      await loadPatients()
      setShowForm(false)
      setEditingPatient(null)
    } catch (err) {
      console.error('Error updating patient:', err)
    }
  }

  const handleDeletePatient = async (id) => {
    if (confirm('Are you sure you want to delete this patient?')) {
      try {
        await deletePatient(id)
        await loadPatients()
      } catch (err) {
        console.error('Error deleting patient:', err)
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Patient Management</h1>
        <button
          onClick={() => {
            setEditingPatient(null)
            setShowForm(true)
          }}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          + Add Patient
        </button>
      </div>

      {showForm && (
        <PatientForm
          patient={editingPatient}
          onSubmit={editingPatient ? handleUpdatePatient : handleAddPatient}
          onCancel={() => {
            setShowForm(false)
            setEditingPatient(null)
          }}
        />
      )}

      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b">
          <input
            type="text"
            placeholder="Search patients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 border rounded"
          />
        </div>
        {loading ? (
          <div className="p-8 text-center text-gray-500">Loading...</div>
        ) : (
          <PatientTable
            patients={patients.filter(p =>
              p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              p.email.toLowerCase().includes(searchQuery.toLowerCase())
            )}
            onEdit={handleEditPatient}
            onDelete={handleDeletePatient}
          />
        )}
      </div>
    </div>
  )
}
