// "use client";
// const ConfirmModal = ({ open, title, message, onConfirm, onCancel, loading }) => {
//   if (!open) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
//       <div className="bg-white rounded-xl shadow-lg w-full max-w-sm p-6">
//         <h2 className="text-lg font-bold mb-2">{title}</h2>
//         <p className="text-sm text-gray-500 mb-6">{message}</p>

//         <div className="flex gap-3">
//           <button
//             onClick={onCancel}
//             disabled={loading}
//             className="flex-1 py-2.5 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-50"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={onConfirm}
//             disabled={loading}
//             className="flex-1 py-2.5 rounded-lg bg-orange-500 text-white hover:bg-orange-600 disabled:opacity-50"
//           >
//             {loading ? "Processing..." : "Confirm"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ConfirmModal;

"use client";

const ConfirmModal = ({
  open,
  title,
  message,
  onConfirm,
  onCancel,
  loading,
  address,
  setAddress,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-sm p-6">
        <h2 className="text-lg font-bold mb-2">{title}</h2>

        <p className="text-sm text-gray-500 mb-4">{message}</p>

        <label className="block text-sm font-medium mb-2">
          Shipping Address
        </label>

        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter your shipping address"
          rows={3}
          className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-orange-500"
        />

        <div className="flex gap-3 mt-5">
          <button
            onClick={onCancel}
            disabled={loading}
            className="flex-1 py-2.5 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            disabled={loading || !address?.trim()}
            className="flex-1 py-2.5 rounded-lg bg-orange-500 text-white hover:bg-orange-600 disabled:opacity-50"
          >
            {loading ? "Processing..." : "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;