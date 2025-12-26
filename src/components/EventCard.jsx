import { Edit2, Trash2, DownloadCloud } from "lucide-react";

function EventCard({ date, time, title, description, bgColor }) {
  return (
    <div className="group flex items-center justify-between 
                 bg-white rounded-xl shadow-sm p-4 mb-4
                 hover:shadow-md transition">
      
      <div className={`w-24 text-center rounded-lg p-3 ${bgColor}`}>
        <p className="text-xs font-semibold uppercase text-gray-600">
          {date}
        </p>
        <p className="text-xl font-bold text-gray-900 mt-1">
          {time}
        </p>
      </div>

      <div className="flex-1 px-5">
        <h3 className="text-lg font-semibold text-gray-900">
          {title}
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          {description}
        </p>
      </div>

      <div className="flex items-center gap-3
                   opacity-0 group-hover:opacity-100
                   transition-opacity duration-200">
        <button className="p-2 rounded-lg text-blue-600 hover:bg-blue-100" title="Éditer">
          <Edit2 size={20} />
        </button>
        <button className="p-2 rounded-lg text-red-600 hover:bg-red-100" title="Supprimer">
          <Trash2 size={20} />
        </button>
        <button className="p-2 rounded-lg text-green-600 hover:bg-green-100" title="Télécharger">
          <DownloadCloud size={20} />
        </button>
      </div>

    </div>
  );
}

export default EventCard;
