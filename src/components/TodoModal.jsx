import { useEffect, useState } from "react";

function TodoModal({ isOpen, onClose, onSave, todo, mode }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    datetime: "",
  });

  // Pré-remplir en mode EDIT
  useEffect(() => {
    if (mode === "edit" && todo) {
      setForm({
        title: todo.title,
        description: todo.description,
        datetime: todo.datetime.slice(0, 16),
      });
    }
  }, [todo, mode]);

  if (!isOpen) return null;

  const handleSubmit = () => {
    onSave(form);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">
          {mode === "add" ? "Ajouter un événement" : "Modifier l’événement"}
        </h2>

        <input
          type="datetime-local"
          className="w-full mb-4 p-2 border rounded"
          value={form.datetime}
          onChange={(e) => setForm({ ...form, datetime: e.target.value })}
        />

        <input
          className="w-full mb-3 p-2 border rounded"
          placeholder="Titre"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <textarea
          className="w-full mb-3 p-2 border rounded"
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2">
            Annuler
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            {mode === "add" ? "Ajouter" : "Modifier"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoModal;
