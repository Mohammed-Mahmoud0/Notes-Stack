function Note({ note, onDelete }) {
  const formattedDate = new Date(note.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-100">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-semibold text-gray-800 flex-1 pr-2">
          {note.title}
        </h3>
        <button
          onClick={() => onDelete(note.id)}
          className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition duration-150 ease-in-out"
          aria-label="Delete note"
        >
          <i className="fas fa-trash-alt text-lg"></i>
        </button>
      </div>
      <p className="text-gray-600 mb-4 leading-relaxed whitespace-pre-wrap">
        {note.content}
      </p>
      <div className="flex items-center text-sm text-gray-400">
        <i className="far fa-calendar-alt mr-2"></i>
        {formattedDate}
      </div>
    </div>
  );
}

export default Note;
