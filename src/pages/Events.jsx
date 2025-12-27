import { useState } from "react";
import EventCard from "../components/EventCard";
import {Data} from "../data/datas.js";

function Events() {
  const[isDownClic, setDownClic] =useState();

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-2xl font-bold mb-6">Events</h1>

      {
        Data.map((d)=>(

        <EventCard
          key={d.id}
          date={d.date}
          time={d.time}
          title={d.title}
          description={d.description}
          onEdit={() => console.log("edit")}
          onDelete={() => console.log("delete")}
        />
        ))
      }
    </div>
  );
}

export default Events;
