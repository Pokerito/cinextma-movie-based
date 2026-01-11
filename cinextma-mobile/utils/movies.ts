import { Movie, MovieDetails, TV, TvShowDetails } from "tmdb-ts";

/**
 * Constructs a URL for an image from the TMDB API based on the given path and type.
 */
export const getImageUrl = (
    path?: string,
    type: "poster" | "backdrop" | "title" | "avatar" = "poster",
    fullSize?: boolean,
): string => {
    const size = fullSize ? "original" : "w500";
    const fallback =
        type === "poster"
            ? "https://dancyflix.com/placeholder.png"
            : type === "backdrop"
                ? "https://wallpapercave.com/wp/wp1945939.jpg"
                : "";
    return path ? `https://image.tmdb.org/t/p/${size}/${path}` : fallback;
};

/**
 * Returns the title of a movie in the given language.
 */
export const mutateMovieTitle = (movie?: MovieDetails | Movie, language: string = "id"): string => {
    if (!movie) return "N/A";
    return movie.original_language === language ? movie.original_title : movie.title;
};

/**
 * Returns the title of a TV show in the given language.
 */
export const mutateTvShowTitle = (tv?: TvShowDetails | TV, language: string = "id"): string => {
    if (!tv) return "N/A";
    return tv.original_language === language ? tv.original_name : tv.name;
};
