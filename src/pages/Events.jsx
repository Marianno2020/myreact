import EventCard from "../components/EventCard";

function Events() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-2xl font-bold mb-6">Events</h1>

      <EventCard
        date="Today"
        time="17:00"
        title="Bergen International Film Festival"
        description="Films from all over the world gather all film enthusiasts."
        bgColor="bg-blue-100"
        onEdit={() => console.log("edit")}
        onDelete={() => console.log("delete")}
        onDownload={() => console.log("download")}
      />

      <EventCard
        date="22 - 31 Oct"
        time="10:00"
        title="Wool week"
        description="ULLVEKA 2021 will be held for the eighth time."
        bgColor="bg-blue-100"
        onEdit={() => console.log("edit")}
        onDelete={() => console.log("delete")}
        onDownload={() => console.log("download")}
      />

      <EventCard
        date="22 - 31 Oct"
        time="19:00"
        title="Light park at Bergenhus Fortress"
        description="LUMAGICA - a magical experience for young and old."
        bgColor="bg-blue-100"
        onEdit={() => console.log("edit")}
        onDelete={() => console.log("delete")}
        onDownload={() => console.log("download")}
      />

      <EventCard
        date="13 - 31 Dec"
        time="10:00"
        title="Gingerbread City 2021"
        description="The world's largest Gingerbread Town."
        bgColor="bg-blue-100"
        onEdit={() => console.log("edit")}
        onDelete={() => console.log("delete")}
        onDownload={() => console.log("download")}
      />

    </div>
  );
}

export default Events;
