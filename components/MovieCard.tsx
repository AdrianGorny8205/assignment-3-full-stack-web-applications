interface MovieCardProps {
    title: string;
    actors: string;
    year: number;
    isAdmin: boolean;
    onEdit: () => void;
    onRemove: () => void;
}

const MovieCard = ({ title, actors, year, isAdmin, onEdit, onRemove }: MovieCardProps) => {
    const actorList = actors.split(",").map((actor) => actor.trim());

    return (
        <div className="w-full max-w-xl rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4">
                <h2 className="text-xl font-bold text-gray-900">{title}</h2>
                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">{year}</span>
            </div>
            <p className="mt-4 text-xs font-semibold uppercase text-gray-500">Starring</p>
            <ul className="mt-2 flex flex-wrap gap-2">
                {actorList.map((actor, i) => (
                    <li key={i} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                        {actor}
                    </li>
                ))}
            </ul>

            {/* Admin-only buttons */}
            {isAdmin && (
                <div className="mt-6 flex flex-wrap gap-2 border-t border-gray-100 pt-4">
                    <button onClick={onEdit} className="rounded-md border border-gray-300 px-3 py-1 text-sm font-medium hover:bg-gray-100">
                        Edit
                    </button>
                    <button onClick={onRemove} className="ml-auto rounded-md border border-red-300 px-3 py-1 text-sm font-medium text-red-600 hover:bg-red-50">
                        Remove
                    </button>
                </div>
            )}
        </div>
    );
};

export default MovieCard;
