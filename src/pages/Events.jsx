import { useEffect, useState } from "react";
import EventCard from "../components/EventCard";
import Pagination from "../components/Pagination";

function Events() {
  const [events, setEvents] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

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

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-2xl font-bold mb-6">Events</h1>

            {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Rechercher..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }} // reset page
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
          onEdit={() => console.log("edit", d.id)}
          onDelete={() => console.log("delete", d.id)}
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
    </div>
  );
}

export default Events;
