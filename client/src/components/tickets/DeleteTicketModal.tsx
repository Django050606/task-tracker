import { useUIStore } from '../../store/uiStore';
import { useDeleteTicket } from '../../hooks/useTickets';

export const DeleteTicketModal = () => {
  const { deletingTicketId, closeDeleteModal } = useUIStore();
  const { mutate: deleteTicket, isPending } = useDeleteTicket();

  const handleConfirm = () => {
    if (!deletingTicketId) return;
    deleteTicket(deletingTicketId, { onSuccess: closeDeleteModal });
  };

  if (!deletingTicketId) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-sm">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Delete Ticket</h2>
          <p className="text-sm text-gray-500 mb-6">
            Are you sure you want to delete this ticket? This action cannot be undone.
          </p>
          <div className="flex gap-3">
            <button
              onClick={closeDeleteModal}
              className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              disabled={isPending}
              className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white py-2 rounded-lg text-sm font-medium transition-colors"
            >
              {isPending ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
