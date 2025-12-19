const API_KEY = "0886d01aa81a7fb7a3ee75ac0ba3d1d7";
const BASE_URL = "https://api.themoviedb.org/3";

export async function fetchData(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}&api_key=${API_KEY}`);
  if (!response.ok) {
    throw new Error("API error");
  }
  return response.json();
}

export function getImage(path) {
  if (!path) return "";
  return `https://image.tmdb.org/t/p/w500${path}`;
}
