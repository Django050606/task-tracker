import { useUIStore } from '../../store/uiStore';
import { useCreateTicket } from '../../hooks/useTickets';
import { TicketForm } from './TicketForm';
import type { TicketFormValues } from '../../lib/validators';

export const CreateTicketModal = () => {
  const { isCreateModalOpen, closeCreateModal } = useUIStore();
  const { mutate: createTicket, isPending } = useCreateTicket();

  const handleSubmit = (values: TicketFormValues) => {
    createTicket(values, { onSuccess: closeCreateModal });
  };

  if (!isCreateModalOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-lg font-semibold text-gray-900">Create New Ticket</h2>
          <button
            onClick={closeCreateModal}
            className="text-gray-400 hover:text-gray-600 text-xl font-bold"
          >
            ×
          </button>
        </div>
        <div className="p-6">
          <TicketForm onSubmit={handleSubmit} isLoading={isPending} />
        </div>
      </div>
    </div>
  );
};
