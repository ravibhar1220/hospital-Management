export default function DoctorTable({ doctors, onEdit, onDelete }) {
  if (doctors.length === 0) {
    return (
      <div className="p-8 text-center text-gray-500">
        No doctors found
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
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Department</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Qualification</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Experience</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {doctors.map(doctor => (
            <tr key={doctor.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-sm text-gray-900">{doctor.name}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{doctor.email}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{doctor.phone}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{doctor.department}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{doctor.qualification}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{doctor.experience} years</td>
              <td className="px-6 py-4 text-sm space-x-2">
                <button
                  onClick={() => onEdit(doctor)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(doctor.id)}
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
