import { useUIStore } from '../../store/uiStore';
import { useUpdateTicket } from '../../hooks/useTickets';
import { TicketForm } from './TicketForm';
import type { TicketFormValues } from '../../lib/validators';
export const EditTicketModal = () => {
  const { editingTicket, closeEditModal } = useUIStore();
  const { mutate: updateTicket, isPending } = useUpdateTicket();

  const handleSubmit = (values: TicketFormValues) => {
    if (!editingTicket) return;
    updateTicket({ id: editingTicket.id, payload: values }, { onSuccess: closeEditModal });
  };

  if (!editingTicket) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-lg font-semibold text-gray-900">Edit Ticket</h2>
          <button
            onClick={closeEditModal}
            className="text-gray-400 hover:text-gray-600 text-xl font-bold"
          >
            ×
          </button>
        </div>
        <div className="p-6">
          <TicketForm onSubmit={handleSubmit} defaultValues={editingTicket} isLoading={isPending} />
        </div>
      </div>
    </div>
  );
};
