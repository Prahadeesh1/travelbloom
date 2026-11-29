const resultsEl = document.getElementById("results");
const inputEl = document.getElementById("searchInput");

function show(items) {
  resultsEl.innerHTML = "";
  if (items.length === 0) {
    resultsEl.innerHTML = '<p class="msg">No matches. Try "beach", "temple" or "country".</p>';
    return;
  }
  items.forEach(function (p) {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = '<img src="' + p.imageUrl + '" alt="' + p.name + '"><div><h3>' +
      p.name + "</h3><p>" + p.description + "</p></div>";
    resultsEl.appendChild(card);
  });
}

function search() {
  const keyword = inputEl.value.trim().toLowerCase();
  if (!keyword) return;
  fetch("travel_recommendation_api.json")
    .then(function (res) { return res.json(); })
    .then(function (data) {
      console.log(data);
      let items = [];
      if (keyword.startsWith("beach")) {
        items = data.beaches;
      } else if (keyword.startsWith("temple")) {
        items = data.temples;
      } else if (keyword.startsWith("countr")) {
        data.countries.forEach(function (c) { items = items.concat(c.cities); });
      } else {
        const match = data.countries.find(function (c) {
          return c.name.toLowerCase() === keyword;
        });
        if (match) items = match.cities;
      }
      show(items);
    })
    .catch(function (err) {
      console.error(err);
      resultsEl.innerHTML = '<p class="msg">Could not load recommendations.</p>';
    });
}

function clearResults() {
  resultsEl.innerHTML = "";
  inputEl.value = "";
}

document.getElementById("searchBtn").addEventListener("click", search);
document.getElementById("clearBtn").addEventListener("click", clearResults);
