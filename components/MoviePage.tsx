import MovieCard from "@/components/MovieCard";
import { movies } from "@/data/movies";

const MoviePage = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1>Movie List</h1>
      {movies.map((movie) => (
        <MovieCard
          key={movie.title}
          title={movie.title}
          actors={movie.actors}
          year={movie.year}
        />
      ))}
    </main>
  );
};

export default MoviePage;
