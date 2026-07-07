function DeleteModal({ isOpen, onClose, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

      <div className="bg-white rounded-2xl shadow-2xl p-8 w-96">

        <h2 className="text-2xl font-bold text-red-600 mb-4">
          Delete Job
        </h2>

        <p className="text-gray-600 mb-8">
          Are you sure you want to delete this job?
          This action cannot be undone.
        </p>

        <div className="flex justify-end gap-4">

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white"
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}

export default DeleteModal;