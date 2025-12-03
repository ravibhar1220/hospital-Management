export default function PatientTable({ patients, onEdit, onDelete }) {
  if (patients.length === 0) {
    return (
      <div className="p-8 text-center text-gray-500">
        No patients found
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Name</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Email</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Phone</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Gender</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Address</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {patients.map(patient => (
            <tr key={patient.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-sm text-gray-900">{patient.name}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{patient.email}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{patient.phone}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{patient.gender}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{patient.address}</td>
              <td className="px-6 py-4 text-sm space-x-2">
                <button
                  onClick={() => onEdit(patient)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(patient.id)}
                  className="text-red-600 hover:text-red-800"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
