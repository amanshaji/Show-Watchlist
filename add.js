let movies = JSON.parse(sessionStorage.getItem("watchlist")) || [];

const form = document.getElementById("movieForm");
const editId = new URLSearchParams(window.location.search).get("id");

if (editId) {
  const movie = movies.find(m => m.id === Number(editId));
  if (movie) {
    document.getElementById("formTitle").textContent = "Edit Entry";
    document.getElementById("name").value = movie.name;
    document.getElementById("language").value = movie.language;
    document.getElementById("status").value = movie.status;
  }
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const data = {
    name: document.getElementById("name").value.trim(),
    language: document.getElementById("language").value.trim(),
    status: document.getElementById("status").value
  };

  if (editId) {
    const index = movies.findIndex(m => m.id === Number(editId));
    movies[index] = { ...movies[index], ...data };
  } else {
    movies.push({ id: Date.now(), ...data });
  }

  sessionStorage.setItem("watchlist", JSON.stringify(movies));
  window.location.href = "index.html";
});