"use client";

import { useState } from "react";
import MovieCard from "@/components/MovieCard";
import { supabase } from "@/lib/supabase";

interface Movie {
  id: string;
  title: string;
  actors: string[];
  year: number;
}

let initialMovies: Movie[] = [];

try {
  const { data, error } = await supabase.from("movies").select();
  if (error) {
    window.alert("Couldn't fetch movies from database. " + error.message);
  } else {
    for (let i of data) {
      let newMovie = {
        title: data[i].title,
        year: data[i].year,
        actors: data[i].actors.split(","),
        id: data[i].id,
      };
      initialMovies.push(newMovie);
    }
  }
} catch {}

const emptyForm = { title: "", actors: "", year: "" };

const MoviePage = () => {
  const [movies, setMovies] = useState<Movie[]>(initialMovies);
  const [form, setForm] = useState(emptyForm);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingIndex(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const title = form.title.trim();
    const year = Number(form.year);
    if (!title || !Number.isInteger(year)) return;
    const movie: Movie = {
      id: "",
      title,
      year,
      actors: form.actors
        .split(",")
        .map((a) => a.trim())
        .filter(Boolean),
    };
    if (editingIndex === null) {
      try {
        const { error: insertError } = await supabase.from("movies").insert({
          title: movie.title,
          actors: form.actors,
          year: movie.year,
        });
        if (insertError) {
          window.alert("Database insert failed. " + insertError.message);
        }
      } catch {
        return;
      }

      setMovies([...movies, movie]);
    } else {
      try {
        const { error: updateError } = await supabase
          .from("movies")
          .update({
            title: movie.title,
            actors: form.actors,
            year: movie.year,
          })
          .eq("id", movies[editingIndex].id);
        if (updateError) {
          window.alert("Database update failed. " + updateError.message);
        }
      } catch {
        return;
      }

      setMovies(movies.map((m, i) => (i === editingIndex ? movie : m)));
    }
    resetForm();
  };

  const startEdit = (index: number) => {
    const m = movies[index];
    setForm({
      title: m.title,
      actors: m.actors.join(", "),
      year: String(m.year),
    });
    setEditingIndex(index);
  };

  const remove = (index: number) => {
    setMovies(movies.filter((_, i) => i !== index));
    if (editingIndex === index) resetForm();
    else if (editingIndex !== null && index < editingIndex)
      setEditingIndex(editingIndex - 1);
  };

  const move = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= movies.length) return;
    const next = [...movies];
    [next[index], next[target]] = [next[target], next[index]];
    setMovies(next);
    if (editingIndex === index) setEditingIndex(target);
    else if (editingIndex === target) setEditingIndex(index);
  };

  return (
    <main className="flex min-h-screen flex-col items-center gap-6 p-8 sm:p-16">
      <h1 className="text-3xl font-bold text-gray-900">Movie List</h1>
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl space-y-3 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-lg font-semibold text-gray-900">
          {editingIndex === null ? "Add a movie" : "Edit movie"}
        </h2>
        <input
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <input
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          placeholder="Actors (comma separated)"
          value={form.actors}
          onChange={(e) => setForm({ ...form, actors: e.target.value })}
        />
        <input
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          placeholder="Year"
          type="number"
          value={form.year}
          onChange={(e) => setForm({ ...form, year: e.target.value })}
          required
        />
        <div className="flex gap-2">
          <button
            type="submit"
            className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            {editingIndex === null ? "Add" : "Save"}
          </button>
          {editingIndex !== null && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-100"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
      {movies.length === 0 && (
        <p className="text-gray-500">No movies yet. Add one above.</p>
      )}
      {movies.map((movie, i) => (
        <MovieCard
          key={movie.title}
          title={movie.title}
          actors={movie.actors}
          year={movie.year}
          isFirst={i === 0}
          isLast={i === movies.length - 1}
          onEdit={() => startEdit(i)}
          onRemove={() => remove(i)}
          onMoveUp={() => move(i, -1)}
          onMoveDown={() => move(i, 1)}
        />
      ))}
    </main>
  );
};

export default MoviePage;
