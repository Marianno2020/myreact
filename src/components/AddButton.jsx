import { Plus } from "lucide-react";

function AddButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label="Ajouter un événement"
      className="
        fixed bottom-6 right-9 z-40
        flex items-center gap-2
        px-5 py-3 rounded-full
        bg-blue-600 text-white
        shadow-lg
        hover:bg-green-600 hover:scale-125
        active:scale-95
        transition
        focus:outline-none focus:ring-4 focus:ring-blue-300
      "
    >
      <Plus size={16} />
    </button>
  );
}

export default AddButton;
