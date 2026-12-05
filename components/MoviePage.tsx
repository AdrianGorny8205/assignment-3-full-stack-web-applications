"use client";

import { useEffect, useState } from "react";
import MovieCard from "@/components/MovieCard";
import { supabase } from "@/lib/supabase";
import useAuth from "@/lib/useAuth";
import { validateMovie, type MovieErrors } from "@/lib/validateMovie";

export interface Movie {
    id: string; 
    title: string;
    actors: string; 
    year: number;
}

const emptyForm = { title: "", actors: "", year: "" };

const fetchMovies = () => supabase!.from("movies").select("*").order("created_at");

const MoviePage = () => {
    const isAdmin = useAuth();
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState(emptyForm);
    const [errors, setErrors] = useState<MovieErrors>({});
    const [message, setMessage] = useState<string | null>(null);
    const [editingIndex, setEditingIndex] = useState<number | null>(null);

    const showMovies = ({ data, error }: { data: Movie[] | null; error: { message: string } | null }) => {
        setMessage(error ? `Could not load movies: ${error.message}` : null);
        setMovies(data ?? []);
        setLoading(false);
    };

    useEffect(() => {
        if (supabase) fetchMovies().then(showMovies);
    }, []);

    const save = async (request: PromiseLike<{ error: { message: string } | null }>) => {
        const { error } = await request;
        if (error) {
            setMessage(`Could not save: ${error.message}`);
            return false;
        }
        showMovies(await fetchMovies());
        return true;
    };

    const resetForm = () => {
        setForm(emptyForm);
        setErrors({});
        setEditingIndex(null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const result = validateMovie(form);
        setErrors(result.errors);
        if (!result.isValid) return;
        const formData = result.values;

        if (editingIndex === null) {
            if (await save(supabase!.from("movies").insert(formData))) resetForm();
        } else {
            const movieId = movies[editingIndex].id;
            if (await save(supabase!.from("movies").update(formData).eq("id", movieId))) resetForm();
        }
    };

    const startEdit = (index: number) => {
        const m = movies[index];
        setForm({ title: m.title, actors: m.actors, year: String(m.year) });
        setErrors({});
        setEditingIndex(index);
    };

    const remove = async (index: number) => {
        const movie = movies[index];
        if (!window.confirm(`Remove "${movie.title}"?`)) return;

        if (await save(supabase!.from("movies").delete().eq("id", movie.id))) resetForm();
    };


    if (!supabase) {
        return (
            <main className="flex flex-col items-center p-8">
                <p className="rounded-md bg-yellow-100 p-4 text-yellow-900">
                    Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local.
                </p>
            </main>
        );
    }

    const inputClass = "w-full rounded-md border border-gray-300 px-3 py-2 text-sm";
    const errorClass = "text-sm text-red-600";

    return (
        <main className="flex min-h-screen flex-col items-center gap-6 p-8 sm:p-16">
            <h1 className="text-3xl font-bold text-gray-900">Movie List</h1>

            {isAdmin && (
                <form onSubmit={handleSubmit} noValidate className="w-full max-w-xl space-y-3 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-semibold text-gray-900">{editingIndex === null ? "Add a movie" : "Edit movie"}</h2>
                    <input
                        className={inputClass}
                        placeholder="Title"
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                    />
                    {errors.title && <p className={errorClass}>{errors.title}</p>}
                    <input
                        className={inputClass}
                        placeholder="Actors (comma separated)"
                        value={form.actors}
                        onChange={(e) => setForm({ ...form, actors: e.target.value })}
                    />
                    {errors.actors && <p className={errorClass}>{errors.actors}</p>}
                    <input
                        className={inputClass}
                        placeholder="Year"
                        inputMode="numeric"
                        value={form.year}
                        onChange={(e) => setForm({ ...form, year: e.target.value })}
                    />
                    {errors.year && <p className={errorClass}>{errors.year}</p>}
                    <div className="flex gap-2">
                        <button type="submit" className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
                            {editingIndex === null ? "Add" : "Save"}
                        </button>
                        {editingIndex !== null && (
                            <button type="button" onClick={resetForm} className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-100">
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            )}

            {message && <p className={errorClass}>{message}</p>}
            {loading && <p className="text-gray-500">Loading movies...</p>}
            {!loading && movies.length === 0 && <p className="text-gray-500">No movies yet.</p>}
            {movies.map((movie, i) => (
                <MovieCard
                    key={movie.id}
                    title={movie.title}
                    actors={movie.actors}
                    year={movie.year}
                    isAdmin={isAdmin}
                    onEdit={() => startEdit(i)}
                    onRemove={() => remove(i)}
                />
            ))}
        </main>
    );
};

export default MoviePage;
