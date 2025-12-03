// Simulating a database using localStorage
// In production, this would call a real API that reads/writes to db.json

const DB_KEY = 'hospital_db'

// Initialize localStorage with default data if empty
export const initializeDB = () => {
  if (!localStorage.getItem(DB_KEY)) {
    const defaultDB = {
      patients: [
        {
          id: 1,
          name: "John Doe",
          email: "john@example.com",
          phone: "555-0101",
          dob: "1990-01-15",
          gender: "M",
          address: "123 Main St, Anytown"
        },
        {
          id: 2,
          name: "Jane Smith",
          email: "jane@example.com",
          phone: "555-0102",
          dob: "1985-05-20",
          gender: "F",
          address: "456 Oak Ave, Somewhere"
        },
        {
          id: 3,
          name: "Michael Johnson",
          email: "michael@example.com",
          phone: "555-0103",
          dob: "1992-08-10",
          gender: "M",
          address: "789 Pine Rd, Elsewhere"
        }
      ],
      doctors: [
        {
          id: 1,
          name: "Dr. Sarah Williams",
          email: "sarah@hospital.com",
          phone: "555-0201",
          department: "Cardiology",
          qualification: "MD",
          experience: 10
        },
        {
          id: 2,
          name: "Dr. Michael Chen",
          email: "michael.chen@hospital.com",
          phone: "555-0202",
          department: "Pediatrics",
          qualification: "MD",
          experience: 8
        },
        {
          id: 3,
          name: "Dr. Emily Davis",
          email: "emily@hospital.com",
          phone: "555-0203",
          department: "Neurology",
          qualification: "MD, PhD",
          experience: 12
        },
        {
          id: 4,
          name: "Dr. James Wilson",
          email: "james@hospital.com",
          phone: "555-0204",
          department: "Orthopedics",
          qualification: "MD",
          experience: 7
        }
      ],
      appointments: [
        {
          id: 1,
          patientName: "John Doe",
          doctorName: "Dr. Sarah Williams",
          date: "2025-12-05",
          time: "10:00",
          reason: "Regular checkup",
          status: "Scheduled"
        },
        {
          id: 2,
          patientName: "Jane Smith",
          doctorName: "Dr. Michael Chen",
          date: "2025-12-06",
          time: "14:30",
          reason: "Follow-up consultation",
          status: "Scheduled"
        },
        {
          id: 3,
          patientName: "Michael Johnson",
          doctorName: "Dr. Emily Davis",
          date: "2025-12-07",
          time: "09:00",
          reason: "Headache treatment",
          status: "Completed"
        },
        {
          id: 4,
          patientName: "Jane Smith",
          doctorName: "Dr. James Wilson",
          date: "2025-12-04",
          time: "15:00",
          reason: "Knee pain assessment",
          status: "Cancelled"
        }
      ],
      billing: [
        {
          id: 1,
          patientName: "John Doe",
          amount: 5000,
          date: "2025-11-25",
          status: "Paid",
          invoiceNo: "INV-001",
          description: "Consultation + EKG"
        },
        {
          id: 2,
          patientName: "Jane Smith",
          amount: 3500,
          date: "2025-12-01",
          status: "Pending",
          invoiceNo: "INV-002",
          description: "Pediatric consultation"
        },
        {
          id: 3,
          patientName: "Michael Johnson",
          amount: 2000,
          date: "2025-12-03",
          status: "Paid",
          invoiceNo: "INV-003",
          description: "Neurology assessment"
        },
        {
          id: 4,
          patientName: "Jane Smith",
          amount: 1500,
          date: "2025-12-02",
          status: "Pending",
          invoiceNo: "INV-004",
          description: "Orthopedic consultation"
        }
      ]
    }
    localStorage.setItem(DB_KEY, JSON.stringify(defaultDB))
  }
}

// Get entire database
export const getDatabase = () => {
  const db = localStorage.getItem(DB_KEY)
  return db ? JSON.parse(db) : null
}

// Save entire database
const saveDatabase = (db) => {
  localStorage.setItem(DB_KEY, JSON.stringify(db))
}

// Get next ID for an entity
const getNextId = (entity) => {
  const db = getDatabase()
  const items = db[entity] || []
  return items.length > 0 ? Math.max(...items.map(item => item.id)) + 1 : 1
}

// ===== PATIENT OPERATIONS =====
export const getAllPatients = () => {
  const db = getDatabase()
  return Promise.resolve(db?.patients || [])
}

export const getPatientById = (id) => {
  const db = getDatabase()
  const patient = db?.patients?.find(p => p.id === id)
  return Promise.resolve(patient)
}

export const createPatient = (patientData) => {
  const db = getDatabase()
  const newPatient = { id: getNextId('patients'), ...patientData }
  db.patients.push(newPatient)
  saveDatabase(db)
  return Promise.resolve(newPatient)
}

export const updatePatient = (id, patientData) => {
  const db = getDatabase()
  const index = db.patients.findIndex(p => p.id === id)
  if (index !== -1) {
    db.patients[index] = { ...db.patients[index], ...patientData }
    saveDatabase(db)
    return Promise.resolve(db.patients[index])
  }
  return Promise.reject(new Error('Patient not found'))
}

export const deletePatient = (id) => {
  const db = getDatabase()
  db.patients = db.patients.filter(p => p.id !== id)
  saveDatabase(db)
  return Promise.resolve()
}

// ===== DOCTOR OPERATIONS =====
export const getAllDoctors = () => {
  const db = getDatabase()
  return Promise.resolve(db?.doctors || [])
}

export const getDoctorById = (id) => {
  const db = getDatabase()
  const doctor = db?.doctors?.find(d => d.id === id)
  return Promise.resolve(doctor)
}

export const createDoctor = (doctorData) => {
  const db = getDatabase()
  const newDoctor = { id: getNextId('doctors'), ...doctorData }
  db.doctors.push(newDoctor)
  saveDatabase(db)
  return Promise.resolve(newDoctor)
}

export const updateDoctor = (id, doctorData) => {
  const db = getDatabase()
  const index = db.doctors.findIndex(d => d.id === id)
  if (index !== -1) {
    db.doctors[index] = { ...db.doctors[index], ...doctorData }
    saveDatabase(db)
    return Promise.resolve(db.doctors[index])
  }
  return Promise.reject(new Error('Doctor not found'))
}

export const deleteDoctor = (id) => {
  const db = getDatabase()
  db.doctors = db.doctors.filter(d => d.id !== id)
  saveDatabase(db)
  return Promise.resolve()
}

// ===== APPOINTMENT OPERATIONS =====
export const getAllAppointments = () => {
  const db = getDatabase()
  return Promise.resolve(db?.appointments || [])
}

export const getAppointmentById = (id) => {
  const db = getDatabase()
  const appointment = db?.appointments?.find(a => a.id === id)
  return Promise.resolve(appointment)
}

export const createAppointment = (appointmentData) => {
  const db = getDatabase()
  const newAppointment = { id: getNextId('appointments'), ...appointmentData }
  db.appointments.push(newAppointment)
  saveDatabase(db)
  return Promise.resolve(newAppointment)
}

export const updateAppointment = (id, appointmentData) => {
  const db = getDatabase()
  const index = db.appointments.findIndex(a => a.id === id)
  if (index !== -1) {
    db.appointments[index] = { ...db.appointments[index], ...appointmentData }
    saveDatabase(db)
    return Promise.resolve(db.appointments[index])
  }
  return Promise.reject(new Error('Appointment not found'))
}

export const deleteAppointment = (id) => {
  const db = getDatabase()
  db.appointments = db.appointments.filter(a => a.id !== id)
  saveDatabase(db)
  return Promise.resolve()
}

// ===== BILLING OPERATIONS =====
export const getAllBilling = () => {
  const db = getDatabase()
  return Promise.resolve(db?.billing || [])
}

export const getBillingById = (id) => {
  const db = getDatabase()
  const billing = db?.billing?.find(b => b.id === id)
  return Promise.resolve(billing)
}

export const createBilling = (billingData) => {
  const db = getDatabase()
  const newBilling = { id: getNextId('billing'), ...billingData }
  db.billing.push(newBilling)
  saveDatabase(db)
  return Promise.resolve(newBilling)
}

export const updateBilling = (id, billingData) => {
  const db = getDatabase()
  const index = db.billing.findIndex(b => b.id === id)
  if (index !== -1) {
    db.billing[index] = { ...db.billing[index], ...billingData }
    saveDatabase(db)
    return Promise.resolve(db.billing[index])
  }
  return Promise.reject(new Error('Billing record not found'))
}

export const deleteBilling = (id) => {
  const db = getDatabase()
  db.billing = db.billing.filter(b => b.id !== id)
  saveDatabase(db)
  return Promise.resolve()
}

// ===== UTILITY =====
export const resetDatabase = () => {
  localStorage.removeItem(DB_KEY)
  initializeDB()
}
