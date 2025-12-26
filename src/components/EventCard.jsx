function EventCard({ date, time, title, description, bgColor, buttonDark }) {
  return (
    <div className="flex items-center justify-between bg-white rounded-xl shadow-sm p-4 mb-4">
      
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

      {/* Button */}
      <button
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm
        ${buttonDark 
          ? "bg-black text-white" 
          : "text-gray-600 hover:bg-gray-100"}`}
      >
        +
        Add to calendar
      </button>
    </div>
  );
}

export default EventCard;
