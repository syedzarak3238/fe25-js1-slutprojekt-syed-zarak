import { fetchData } from "./api.js";
import { renderMovies, renderPeople, showError, clearError, renderMoviesWithOverview, } from "./function.js";

const topRatedForm = document.getElementById("topRatedForm");
const movieSearchForm = document.getElementById("movieSearchForm");
const personSearchForm = document.getElementById("personSearchForm");

const searchInput = document.getElementById("searchInput");
const personInput = document.getElementById("personInput");

function checkInternet() {
  if (!navigator.onLine) {
    showError("Internet is not connected");
    return false;
  }
  return true;
}


// Top Rated Movies 
topRatedForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!checkInternet()) return;

  clearError();

  try {
    const data = await fetchData("/movie/top_rated?");
    renderMovies(data.results.slice(0, 10));
  } catch {
    showError("Something went wrong");
  }
});


// Top Popular Movies 

popularForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!checkInternet()) return;

  clearError();

  try {
    const data = await fetchData("/movie/popular?");
    renderMovies(data.results.slice(0, 10));
  } catch {
    showError("Something went wrong");
  }
});


// Search Movie
movieSearchForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!checkInternet()) return;

  if (!searchInput.value.trim()) {
    showError("Please enter a movie name");
    return;
  }

  clearError();

  try {
    const data = await fetchData(`/search/movie?query=${searchInput.value}`);
    renderMovies(data.results);
  } catch {
    showError("Search failed");
  }
});


// Search Person
personSearchForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Check internet first
  if (!navigator.onLine) {
    showError("Internet is not connected");
    return;
  }

  // Validate input
  if (!personInput.value.trim()) {
    showError("Please enter a person name");
    return;
  }

  clearError();

  try {
    const data = await fetchData(`/search/person?query=${personInput.value}`);

    if (data.results.length === 0) {
      showError("No persons found");
      return;
    }

    renderPeople(data.results);

  } catch {
    showError("Person search failed");
  }
});

