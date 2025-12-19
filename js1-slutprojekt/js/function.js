import { getImage } from "./api.js";

export function showError(message) {
  document.getElementById("error").textContent = message;
}

export function clearError() {
  document.getElementById("error").textContent = "";
}

export function renderMovies(movies) {
  const container = document.getElementById("movies");
  container.innerHTML = ""; 

  movies.forEach(movie => {
   
    const card = document.createElement("div");
    card.className = "card";

    
    const img = document.createElement("img");
    img.src = getImage(movie.poster_path);
    img.alt = movie.title; 

    
    const h3 = document.createElement("h3");
    h3.textContent = movie.title;

    
    const pRelease = document.createElement("p");
    pRelease.textContent = `Release: ${movie.release_date || "N/A"}`;

    
    // const pOverview = document.createElement("p");
    // pOverview.textContent = movie.overview || "";

    
    card.appendChild(img);
    card.appendChild(h3);
    card.appendChild(pRelease);
    // card.appendChild(pOverview);

    
    container.appendChild(card);
  });
}

//2


export function renderMoviesWithOverview(movies) {
  const container = document.getElementById("movies");
  container.innerHTML = ""; 

  movies.forEach(movie => {
   
    const card = document.createElement("div");
    card.className = "card";

    
    const img = document.createElement("img");
    img.src = getImage(movie.poster_path);
    img.alt = movie.title; 

    
    const h3 = document.createElement("h3");
    h3.textContent = movie.title;

    
    const pRelease = document.createElement("p");
    pRelease.textContent = `Release: ${movie.release_date || "N/A"}`;

    
    const pOverview = document.createElement("p");
    pOverview.textContent = movie.overview || "";

    
    card.appendChild(img);
    card.appendChild(h3);
    card.appendChild(pRelease);
   card.appendChild(pOverview);

    
    container.appendChild(card);
  });
}




export function renderPeople(people) {
  const container = document.getElementById("movies");
  container.innerHTML = "";

  people.forEach(person => {
    
    const card = document.createElement("div");
    card.className = "card";

    
    const img = document.createElement("img");
    img.src = getImage(person.profile_path);
    img.alt = person.name;

    
    const h3 = document.createElement("h3");
    h3.textContent = person.name;

    
    const pKnownFor = document.createElement("p");

    
    const items = person.known_for.slice(0, 3);
    
    items.forEach((item, index) => {
      //  "MEDIA: Title"
      const text = `${item.media_type.toUpperCase()}: ${item.title || item.name}`;
      pKnownFor.appendChild(document.createTextNode(text));

      // Add a <br> element if it is NOT the last item
      if (index < items.length - 1) {
        pKnownFor.appendChild(document.createElement("br"));
      }
    });

    
    card.appendChild(img);
    card.appendChild(h3);
    card.appendChild(pKnownFor);

    
    container.appendChild(card);
  });
}





