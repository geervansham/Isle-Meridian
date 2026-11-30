const stays = [
  {
    id: 0,
    name: "Le Morne Teak Pavilion",
    island: "Mauritius",
    style: "Reclaimed Teak & Coral Stone",
    season: "May – November",
    rate: 240,
    summary: "Open-air timber sanctuary tucked beneath Le Morne Brabant with direct lagoon access and shaded verandas.",
    img: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 1,
    name: "Anse Mourouk Cliff House",
    island: "Rodrigues",
    style: "Limestone & Driftwood",
    season: "April – October",
    rate: 165,
    summary: "Minimalist coastal residence overlooking the turquoise outer reef of Rodrigues, built for slow trade-wind mornings.",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Cirque de Salazie Basalt Lodge",
    island: "Réunion",
    style: "Volcanic Basalt & Cedar",
    season: "May – October",
    rate: 210,
    summary: "Highland architectural cabin framed by misty waterfalls, cedar-lined interiors, and panoramic mountain ridges.",
    img: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "La Digue Granite Sanctuary",
    island: "Seychelles",
    style: "Granite Boulder & Bamboo",
    season: "April – May & October",
    rate: 310,
    summary: "Sculpted directly around ancient coastal granite boulders with wide louver shutters and private forest paths.",
    img: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Mahébourg Creole Manor",
    island: "Mauritius",
    style: "Restored 19th-Century Timber",
    season: "Year-Round",
    rate: 185,
    summary: "A thoughtfully restored waterfront heritage home featuring wrap-around verandas, botanical gardens, and historic woodwork.",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 5,
    name: "Grand Anse Coastal Villa",
    island: "Rodrigues",
    style: "Whitewashed Stone & Thatch",
    season: "June – November",
    rate: 150,
    summary: "Quiet barefoot retreat set back from a secluded cove, designed around natural cross-breezes and handcrafted furniture.",
    img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=800&auto=format&fit=crop"
  }
];

let currentCategory = "all";
let selectedStayRate = 0;

function displayStays(list) {
  const results = document.getElementById("results");
  if (!results) return;

  results.innerHTML = "";

  if (list.length === 0) {
    results.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #5c5c5c; font-style: italic;">No stays matched your search. Try searching 'Mauritius', 'timber', 'stone', or click Reset.</p>`;
    return;
  }

  for (let i = 0; i < list.length; i++) {
    const stay = list[i];
    const card = document.createElement("div");
    card.className = "card";
    card.onclick = function() {
      openModal(stay.id);
    };

    card.innerHTML = `
      <img src="${stay.img}" alt="${stay.name}">
      <div class="card-content">
        <span class="card-tag">${stay.island} — ${stay.style}</span>
        <h3>${stay.name}</h3>
        <p>${stay.summary}</p>
        <div class="card-footer">
          <span class="card-price">$${stay.rate} / night</span>
          <span class="card-link">View Details</span>
        </div>
      </div>
    `;
    results.appendChild(card);
  }
}

function filterStays() {
  const input = document.getElementById("searchInput");
  const query = input ? input.value.toLowerCase().trim() : "";

  const filtered = stays.filter(function(stay) {
    const matchesCategory = currentCategory === "all" || stay.island === currentCategory;
    const matchesText =
      stay.name.toLowerCase().includes(query) ||
      stay.island.toLowerCase().includes(query) ||
      stay.style.toLowerCase().includes(query) ||
      stay.summary.toLowerCase().includes(query);

    return matchesCategory && matchesText;
  });

  displayStays(filtered);
}

function setCategory(category, clickedButton) {
  currentCategory = category;

  const allPills = document.querySelectorAll(".pill");
  for (let i = 0; i < allPills.length; i++) {
    allPills[i].classList.remove("active-pill");
  }
  clickedButton.classList.add("active-pill");

  filterStays();
}

function resetFilters() {
  const input = document.getElementById("searchInput");
  if (input) input.value = "";
  currentCategory = "all";

  const allPills = document.querySelectorAll(".pill");
  for (let i = 0; i < allPills.length; i++) {
    allPills[i].classList.remove("active-pill");
  }
  if (allPills[0]) allPills[0].classList.add("active-pill");

  displayStays(stays);
}

function openModal(id) {
  const stay = stays[id];
  if (!stay) return;

  selectedStayRate = stay.rate;

  document.getElementById("modalImg").src = stay.img;
  document.getElementById("modalLocation").textContent = stay.island;
  document.getElementById("modalTitle").textContent = stay.name;
  document.getElementById("modalDesc").textContent = stay.summary;
  document.getElementById("modalStyle").textContent = stay.style;
  document.getElementById("modalSeason").textContent = stay.season;
  document.getElementById("modalRateDisplay").textContent = "$" + stay.rate + " / night";

  document.getElementById("nightsInput").value = 3;
  calculateStayTotal();

  document.getElementById("stayModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("stayModal").style.display = "none";
}

function closeModalOnBg(event) {
  if (event.target.id === "stayModal") {
    closeModal();
  }
}

function calculateStayTotal() {
  const nights = parseInt(document.getElementById("nightsInput").value) || 1;
  const total = nights * selectedStayRate;
  document.getElementById("totalCostOutput").textContent = "Total: $" + total;
}

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thank you for your inquiry. Our curation desk will respond within 24 hours.");
    contactForm.reset();
  });
}

displayStays(stays);