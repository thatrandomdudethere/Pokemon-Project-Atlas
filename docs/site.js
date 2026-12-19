const regions = {
  overview: ["World map", "Find your location and explore all six regions."],
  hoenn: ["Hoenn", "Your journey begins in Littleroot Town."],
  kanto: ["Kanto", "Cross the sea and start a new regional team."],
  johto: ["Johto", "A new Pokédex joins your collection."],
  sinnoh: ["Sinnoh", "Explore another chapter of your adventure."],
  kalos: ["Kalos", "Discover new towns and search for Mega Stones."],
  unova: ["Unova", "Uncover the Project Atlas storyline."]
};

const tabs = [...document.querySelectorAll('[role="tab"]')];

function selectRegion(tab, focus = false) {
  tabs.forEach(other => {
    const active = other === tab;
    other.setAttribute("aria-selected", String(active));
    other.tabIndex = active ? 0 : -1;
  });

  const key = tab.dataset.region;
  const [name, caption] = regions[key];
  const image = document.querySelector("#region-map");
  image.src = `${image.dataset.mapRoot}${key}.png`;
  image.alt = `${name} in Pokémon Project Atlas`;
  document.querySelector("#region-name").textContent = name;
  document.querySelector("#region-caption").textContent = caption;
  document.querySelector("#region-panel").setAttribute("aria-labelledby", tab.id);
  if (focus) tab.focus();
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectRegion(tab));
  tab.addEventListener("keydown", event => {
    let next;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") next = (index + tabs.length - 1) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      selectRegion(tabs[next], true);
    }
  });
});
