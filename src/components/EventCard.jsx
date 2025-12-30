import { useState } from "react";
import { Edit2, Trash2, DownloadCloud } from "lucide-react";

function EventCard({
  datetime,
  title,
  description,
  iscompleted,
  onEdit,
  onDelete,
  onDownload,
}) {
  const [isHover, setIsHover] = useState(false);
  const bgColor = (iscompleted ===1) ?"bg-pink-100":"bg-blue-100"

    // 🔹 Format date & heure
  const dateObj = new Date(datetime);

  const day = dateObj.getDate();
  const month = dateObj.toLocaleString("fr-FR", { month: "short" });
  const year = dateObj.getFullYear();
  const time = dateObj.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
   });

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
        <p className="text-2xl font-bold text-gray-900">{day}</p>
        <p className="text-xs uppercase font-semibold text-gray-600">
          {month} {year}
        </p>
        <p className="text-xs text-gray-500 mt-1">{time}</p>
      </div>

      {/* Content */}
      <div className="flex-1 px-5">
        <h3 className={`text-lg font-semibold ${iscompleted}`}>
          {title}
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          {description}
        </p>
      </div>

      {/* Actions */}
      {isHover && (
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-lg text-blue-600 hover:bg-blue-100" onClick={onEdit} title="Éditer">
            <Edit2 size={20} />
          </button>
          <button className="p-2 rounded-lg text-red-600 hover:bg-red-100" onClick={onDelete} title="Supprimer">
            <Trash2 size={20} />
          </button>
          <button className="p-2 rounded-lg text-green-600 hover:bg-green-100" onClick={onDownload} title="Télécharger">
            <DownloadCloud size={20} />
          </button>
        </div>
      )}
    </div>
  );
}

export default EventCard;
