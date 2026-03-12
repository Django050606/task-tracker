import { useUIStore } from '../../store/uiStore';
import type { TicketStatus, TicketPriority } from '../../types/ticket';

export const FilterBar = () => {
  const { filters, setFilters, resetFilters } = useUIStore();

  const hasActiveFilters = filters.search || filters.status || filters.priority;

  return (
    <div className="flex flex-wrap gap-3 items-center">
      {/* Search */}
      <input
        type="text"
        value={filters.search ?? ''}
        onChange={e => setFilters({ search: e.target.value })}
        placeholder="Search by title..."
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-56"
      />

      {/* Status filter */}
      <select
        value={filters.status ?? ''}
        onChange={e => setFilters({ status: e.target.value as TicketStatus | '' })}
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Statuses</option>
        <option value="Open">Open</option>
        <option value="In Progress">In Progress</option>
        <option value="Done">Done</option>
      </select>

      {/* Priority filter */}
      <select
        value={filters.priority ?? ''}
        onChange={e => setFilters({ priority: e.target.value as TicketPriority | '' })}
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Priorities</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      {/* Reset */}
      {hasActiveFilters && (
        <button
          onClick={resetFilters}
          className="text-sm text-gray-500 hover:text-gray-700 underline"
        >
          Reset filters
        </button>
      )}
    </div>
  );
};
