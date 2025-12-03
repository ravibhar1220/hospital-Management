export default function AppointmentTable({ appointments, onEdit, onDelete }) {
  if (appointments.length === 0) {
    return (
      <div className="p-8 text-center text-gray-500">
        No appointments found
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Patient Name</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Doctor Name</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Date</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Time</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Reason</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Status</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {appointments.map(appointment => (
            <tr key={appointment.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-sm text-gray-900">{appointment.patientName}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{appointment.doctorName}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{appointment.date}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{appointment.time}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{appointment.reason}</td>
              <td className="px-6 py-4 text-sm">
                <span className={`px-3 py-1 rounded text-white ${
                  appointment.status === 'Scheduled' ? 'bg-yellow-600' :
                  appointment.status === 'Completed' ? 'bg-green-600' :
                  'bg-red-600'
                }`}>
                  {appointment.status}
                </span>
              </td>
              <td className="px-6 py-4 text-sm space-x-2">
                <button
                  onClick={() => onEdit(appointment)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(appointment.id)}
                  className="text-red-600 hover:text-red-800"
                >
                  Cancel
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
