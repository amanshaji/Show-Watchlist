let movies = JSON.parse(sessionStorage.getItem("watchlist")) || [];
let currentFilter = "all";

const grid = document.getElementById("movieGrid");
const emptyMsg = document.getElementById("emptyMsg");

function render() {
  let visible = [];
  for (const movie of movies) {
    if (currentFilter == "all" || movie.status == currentFilter) {
      visible.push(movie);
    }
  }

  let html = "";
  for (const movie of visible) {
    let statusText = movie.status;
    let borderColor='';   
    let badgeColor='';    

    if (movie.status == "Plan to watch") {
      borderColor = "border-danger";
      badgeColor = "bg-danger";
    } else if (movie.status == "Watching") {
      borderColor = "border-warning";
      badgeColor = "bg-warning text-dark";
    } else if (movie.status == "Done") {
      statusText = "Already watched";
      borderColor = "border-success";
      badgeColor = "bg-success";
    }

    html += `
      <div class="col-12 col-sm-6 col-lg-4">
        <div class="card h-100 shadow-sm border-start border-4 ${borderColor}">
          <div class="card-body">
            <h5 class="card-title">${movie.name}</h5>
            <p class="mb-2 text-muted">${movie.language}</p>
            <span class="badge ${badgeColor}">${statusText}</span>
          </div>
          <div class="card-footer bg-white border-0 pb-3">
            <a class="btn btn-sm btn-outline-dark" href="add.html?id=${movie.id}">Edit</a>
            <button class="btn btn-sm btn-outline-danger" data-delete="${movie.id}">Delete</button>
          </div>
        </div>
      </div>
    `;
  }

  grid.innerHTML = html;

  if (visible.length == 0) {
    emptyMsg.classList.remove("d-none");
  } else {
    emptyMsg.classList.add("d-none");
  }
}

grid.addEventListener("click", function (e) {
  const btn = e.target.closest("[data-delete]");
  if (!btn) return;
  if (!confirm("Delete this movie?")) return;
  const idToDelete = Number(btn.dataset.delete);
  movies = movies.filter(movie => movie.id != idToDelete);
  sessionStorage.setItem("watchlist", JSON.stringify(movies));
  render();
});

document.getElementById("filters").addEventListener("click", function (e) {
  const btn = e.target.closest("button");
  if (!btn) return;
  currentFilter = btn.dataset.filter;
  document.querySelectorAll("#filters button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  render();
});

render();