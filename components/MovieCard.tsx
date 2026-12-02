interface MovieCardProps {
  title: string;
  actors: string[];
  year: number;
}

export default function MovieCard({ title, actors, year }: MovieCardProps) {
  let actorListItems = "";
  for (let actor of actors) {
    actorListItems += `
      <li>
        <p>
          {actor}
        </p>
      </li>
      `;
  }

  return (
    <div>
      <h2>{title}</h2>
      <p>Starring:</p>
      <ul>{actorListItems}</ul>
      <p>Released {year}</p>
    </div>
  );
}
