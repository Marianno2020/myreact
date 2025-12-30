import { useEffect, useState } from "react";
import EventCard from "../components/EventCard";
// import { Data } from "../data/datas.js";

function Events() {
  const [downEvents, setDownEvents] = useState([]);

  const handleDownload = (id) => {
    console.log("id:", id);

    setDownEvents((p) =>
      p.map((event) =>
        event.id === id
          ? {
              ...event,
              iscompleted: 1,
            }
          : event
      )
    );
  };


useEffect(() => {
    fetch("http://localhost:3000/api/todos")
    .then(response=>response.json())
    .then(data => {
setDownEvents(data)
    }).catch(err => {
console.log(err)
    })
  }, [])
  

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-2xl font-bold mb-6">Events</h1>

      {downEvents.map((d) => (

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
    </div>
  );
}

export default Events;
