interface MovieCardProps {
    title: string;
    actors: string[];
    year: number;
    isFirst: boolean;
    isLast: boolean;
    onEdit: () => void;
    onRemove: () => void;
    onMoveUp: () => void;
    onMoveDown: () => void;
}

const MovieCard = ({ title, actors, year, isFirst, isLast, onEdit, onRemove, onMoveUp, onMoveDown }: MovieCardProps) => {
    return (
        <div className="w-full max-w-xl rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4">
                <h2 className="text-xl font-bold text-gray-900">{title}</h2>
                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">{year}</span>
            </div>
            <p className="mt-4 text-xs font-semibold uppercase text-gray-500">Starring</p>
            <ul className="mt-2 flex flex-wrap gap-2">
                {actors.map((actor) => (
                    <li key={actor} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                        {actor}
                    </li>
                ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2 border-t border-gray-100 pt-4">
                <button onClick={onMoveUp} disabled={isFirst} className="rounded-md border border-gray-300 px-3 py-1 text-sm font-medium hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-transparent">
                    ↑ Move up
                </button>
                <button onClick={onMoveDown} disabled={isLast} className="rounded-md border border-gray-300 px-3 py-1 text-sm font-medium hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-transparent">
                    ↓ Move down
                </button>
                <button onClick={onEdit} className="rounded-md border border-gray-300 px-3 py-1 text-sm font-medium hover:bg-gray-100">
                    Edit
                </button>
                <button onClick={onRemove} className="ml-auto rounded-md border border-red-300 px-3 py-1 text-sm font-medium text-red-600 hover:bg-red-50">
                    Remove
                </button>
            </div>
        </div>
    );
};

export default MovieCard;
