import { TMDB } from "tmdb-ts";

// Hardcoding token to bypass .env issues debug
const TMDB_ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlNmQ1ZDE1NjdhNjA4ZjY5NWVkNTRjMjJhNzg3MmIyYiIsIm5iZiI6MTc2MjI3MjY2Ny4zNDMwMDAyLCJzdWIiOiI2OTBhMjU5YjZhM2Y3ODE2ODQ0MTM4ZTYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.FD9Pp_DfdWJtH-GPHEmD3skWNbrbRm58ao6p5yljtvg";

console.log("TMDB Token loaded:", TMDB_ACCESS_TOKEN ? "Yes (Length: " + TMDB_ACCESS_TOKEN.length + ")" : "No");

export const tmdb = new TMDB(TMDB_ACCESS_TOKEN);

console.log("TMDB Service Initialized");
