export interface MovieForm {
    title: string;
    actors: string;
    year: string;
}

export type MovieErrors = Partial<Record<keyof MovieForm, string>>;

const MIN_YEAR = 1888; // year of the first film ever made

export const validateMovie = (form: MovieForm) => {
    const errors: MovieErrors = {};
    const title = form.title.trim();
    const actorNames = form.actors.split(",").map((name) => name.trim());
    const yearText = form.year.trim();
    const year = Number(yearText);
    const maxYear = new Date().getFullYear() + 5;

    // Title: required, max 100 characters
    if (!title) errors.title = "Title is required.";
    else if (title.length > 100) errors.title = "Title must be 100 characters or fewer.";

    // Actors: at least one, no blank names (e.g. "A,,B")
    if (actorNames.every((name) => name === "")) errors.actors = "Enter at least one actor.";
    else if (actorNames.includes("")) errors.actors = "Actor names cannot be empty (check for extra commas).";

    // Year: 4 digits, within a sensible range
    if (!yearText) errors.year = "Year is required.";
    else if (!/^\d{4}$/.test(yearText)) errors.year = "Year must be a 4-digit number.";
    else if (year < MIN_YEAR || year > maxYear) errors.year = `Year must be between ${MIN_YEAR} and ${maxYear}.`;

    return {
        errors,
        isValid: Object.keys(errors).length === 0,
        values: { title, actors: actorNames.join(", "), year },
    };
};
