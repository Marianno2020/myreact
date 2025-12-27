import { useEffect, useState } from "react";
import { Edit2, Trash2, DownloadCloud } from "lucide-react";

function EventCard({
  date,
  time,
  title,
  description,
  onEdit,
  onDelete,
}) {
  const [isHover, setIsHover] = useState(false);
  const [bgColor, setBgColor] = useState("bg-blue-100");

  return (
    <div
      className="flex items-center justify-between 
                 bg-white rounded-xl shadow-sm p-4 mb-4
                 hover:shadow-md transition"
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      {/* Date */}
      <div className={`w-24 text-center rounded-lg p-3 ${bgColor}`}>
        <p className="text-xs font-semibold uppercase text-gray-600">
          {date}
        </p>
        <p className="text-xl font-bold text-gray-900 mt-1">
          {time}
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 px-5">
        <h3 className="text-lg font-semibold text-gray-900">
          {title}
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          {description}
        </p>
      </div>

      {/* Actions (condition JS) */}
      {isHover && (
        <div className="flex items-center gap-3">
          <button
            onClick={onEdit}
            className="p-2 rounded-lg text-blue-600 hover:bg-blue-100"
            title="Éditer"
          >
            <Edit2 size={20} />
          </button>

          <button
            onClick={onDelete}
            className="p-2 rounded-lg text-red-600 hover:bg-red-100"
            title="Supprimer"
          >
            <Trash2 size={20} />
          </button>

          <button
            onClick={ ()=> {
              console.log("test down")
              setBgColor("bg-pink-100")}
            }
            className="p-2 rounded-lg text-green-600 hover:bg-green-100"
            title="Télécharger"
          >
            <DownloadCloud size={20} />
          </button>
        </div>
      )}
    </div>
  );
}

export default EventCard;
