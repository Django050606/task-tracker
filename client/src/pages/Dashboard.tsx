import { useUIStore } from '../store/uiStore';
import { useTickets } from '../hooks/useTickets';
import { FilterBar } from '../components/tickets/FilterBar';
import { TicketTable } from '../components/tickets/TicketTable';
import { CreateTicketModal } from '../components/tickets/CreateTicketModal';
import { EditTicketModal } from '../components/tickets/EditTicketModal';
import { DeleteTicketModal } from '../components/tickets/DeleteTicketModal';

export const Dashboard = () => {
  const { filters, openCreateModal } = useUIStore();
  const { data: tickets, isLoading, isError } = useTickets(filters);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Task Tracker</h1>
            <p className="text-xs text-gray-400 mt-0.5">Manage bugs and features</p>
          </div>
          <button
            onClick={openCreateModal}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            + New Ticket
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-6 py-6 flex flex-col gap-5">
        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Total', value: tickets?.length ?? 0, color: 'text-gray-900' },
            {
              label: 'Open',
              value: tickets?.filter(t => t.status === 'Open').length ?? 0,
              color: 'text-blue-600',
            },
            {
              label: 'In Progress',
              value: tickets?.filter(t => t.status === 'In Progress').length ?? 0,
              color: 'text-yellow-600',
            },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-xl border border-gray-200 px-5 py-4">
              <p className="text-xs text-gray-400 uppercase tracking-wide">{stat.label}</p>
              <p className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <FilterBar />

        {/* Table */}
        {isLoading ? (
          <div className="text-center py-20 text-gray-400">Loading tickets...</div>
        ) : isError ? (
          <div className="text-center py-20 text-red-400">
            Failed to load tickets. Is the server running?
          </div>
        ) : (
          <TicketTable tickets={tickets ?? []} />
        )}
      </main>

      {/* Modals */}
      <CreateTicketModal />
      <EditTicketModal />
      <DeleteTicketModal />
    </div>
  );
};
