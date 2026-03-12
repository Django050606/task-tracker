import type { Ticket } from '../../types/ticket';
import { useUIStore } from '../../store/uiStore';

interface TicketTableProps {
  tickets: Ticket[];
}

const statusColors: Record<string, string> = {
  Open: 'bg-blue-100 text-blue-700',
  'In Progress': 'bg-yellow-100 text-yellow-700',
  Done: 'bg-green-100 text-green-700',
};

const priorityColors: Record<string, string> = {
  Low: 'bg-gray-100 text-gray-600',
  Medium: 'bg-orange-100 text-orange-600',
  High: 'bg-red-100 text-red-600',
};

export const TicketTable = ({ tickets }: TicketTableProps) => {
  const { openEditModal, openDeleteModal } = useUIStore();

  if (tickets.length === 0) {
    return (
      <div className="text-center py-20 text-gray-400">
        <p className="text-lg">No tickets found</p>
        <p className="text-sm mt-1">Create your first ticket or adjust your filters</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
          <tr>
            <th className="px-4 py-3 text-left">#</th>
            <th className="px-4 py-3 text-left">Title</th>
            <th className="px-4 py-3 text-left">Status</th>
            <th className="px-4 py-3 text-left">Priority</th>
            <th className="px-4 py-3 text-left">Created</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {tickets.map(ticket => (
            <tr key={ticket.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3 text-gray-400">{ticket.id}</td>
              <td className="px-4 py-3">
                <div className="font-medium text-gray-900">{ticket.title}</div>
                {ticket.description && (
                  <div className="text-gray-400 text-xs mt-0.5 truncate max-w-xs">
                    {ticket.description}
                  </div>
                )}
              </td>
              <td className="px-4 py-3">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[ticket.status]}`}
                >
                  {ticket.status}
                </span>
              </td>
              <td className="px-4 py-3">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColors[ticket.priority]}`}
                >
                  {ticket.priority}
                </span>
              </td>
              <td className="px-4 py-3 text-gray-400">
                {new Date(ticket.created_at).toLocaleDateString()}
              </td>
              <td className="px-4 py-3 text-right">
                <div className="flex gap-2 justify-end">
                  <button
                    onClick={() => openEditModal(ticket)}
                    className="text-blue-600 hover:text-blue-800 text-xs font-medium px-2 py-1 rounded hover:bg-blue-50 transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => openDeleteModal(ticket.id)}
                    className="text-red-600 hover:text-red-800 text-xs font-medium px-2 py-1 rounded hover:bg-red-50 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
