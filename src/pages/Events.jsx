import { useEffect, useState } from "react";
import EventCard from "../components/EventCard";
import Pagination from "../components/Pagination";
import TodoModal from "../components/TodoModal";
import AddButton from "../components/AddButton";
import { TodoService } from "../services/TodoService";

function Events() {
  const [events, setEvents] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState(null);
  const [mode, setMode] = useState("add");


  const limit = 3;

  // 🔹 Simulation "download" (local)
  const handleDownload = (id) => {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === id ? { ...event, iscompleted: 1 } : event
      )
    );
  };

  // 🔹 Fetch paginé
  const fetchEvents = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `http://localhost:3000/api/todos?page=${page}&limit=${limit}&search=${search}`
      );
      const data = await res.json();

      setEvents(data.data);           // 👈 données
      setTotalPages(data.totalPages); // 👈 pagination
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [page, search]);


  const handleAddTodo = async (todo) => {
    await TodoService.createTodo(todo);
    setIsModalOpen(false);
    fetchEvents(); // refresh liste
  };


  const handleEdit = (todo) => {
    setSelectedTodo(todo);
    setMode("edit");
    setIsModalOpen(true);
  };


  const handleSaveTodo = async (data) => {
    if (mode === "add") {
      await TodoService.createTodo(data);
    } else {
      await TodoService.updateTodo(selectedTodo.id, data);
    }

    setIsModalOpen(false);
    setSelectedTodo(null);
    fetchEvents();
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Voulez-vous vraiment supprimer cette Todo ?"
    );

    if (!confirmDelete) return;

    await TodoService.deleteTodo(id);
    fetchEvents(); // refresh liste
  };



  return (
  <div className="min-h-screen bg-gray-100 p-10">

    {/* HEADER */}
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-2xl font-bold">Events</h1>

        <AddButton onClick={() => setIsModalOpen(true)} />
      </div>

      {/* SEARCH */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Rechercher..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="w-full p-2 rounded border border-gray-300"
        />
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-center text-gray-500">Chargement Bro ...</p>
      )}

      {/* Events */}
      {!loading && events.length === 0 && (
        <p className="text-center text-gray-500">Aucun événement</p>
      )}

      {events.map((d) => (
        <EventCard
          key={d.id}
          datetime={d.datetime}
          title={d.title}
          description={d.description}
          iscompleted={d.iscompleted}
          onEdit={() => {
            console.log("edit", d.id)
            handleEdit(d)
          }}
          onDelete={() => {
            console.log("delete", d.id)
            handleDelete(d.id)
          }}
          onDownload={() => handleDownload(d.id)}
        />
      ))}

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          onPrev={() => setPage((p) => p - 1)}
          onNext={() => setPage((p) => p + 1)}
        />
      )}

        <TodoModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleAddTodo}
        />


      <TodoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTodo}
        todo={selectedTodo}
        mode={mode}
      />


    </div>
  );
}

export default Events;
