/*
 * app.js — the front end.
 * Handles the welcome screen, the search form and drawing the results.
 * All data comes from PokeAPI (api.js), loaded before this file.
 */
(() => {
  const $ = (id) => document.getElementById(id);

  const STAT_LABELS = {
    hp: "HP",
    attack: "Attack",
    defense: "Defense",
    "special-attack": "Sp. Atk",
    "special-defense": "Sp. Def",
    speed: "Speed",
  };
  const MAX_STAT = 255;

  let cryUrl = null;
  let currentEntries = [];

  /* ---------- Welcome screen: open and close the Pokédex ---------- */

  const reduceMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // The cover sits on top of the real Pokédex. Opening swings the cover up
  // to reveal it; closing swings it back down.
  $("open").addEventListener("click", () => {
    $("dex").inert = false;
    $("stage").classList.add("open");
    setTimeout(() => {
      $("open").hidden = true;
      if (window.matchMedia("(pointer: fine)").matches) $("name").focus();
    }, reduceMotion() ? 0 : 900);
  });

  $("close").addEventListener("click", () => {
    const stage = $("stage");
    $("open").hidden = false;
    // Start with the cover open, then let it swing shut.
    stage.classList.add("open");
    void stage.offsetWidth; // force a reflow so the transition runs
    stage.classList.remove("open");
    $("dex").inert = true;
    $("open").focus();
  });

  /* ---------- Search ---------- */

  $("search").addEventListener("submit", async (e) => {
    e.preventDefault();
    const query = $("name").value.trim();
    if (!query) return;

    $("go").disabled = true;
    showMessage("Searching…");

    try {
      render(await PokeAPI.getPokemon(query));
    } catch (err) {
      if (err.code === "not_found") {
        showMessage(
          "No Pokémon found for “" + query + "”. Check the spelling or try its number.",
          true
        );
      } else {
        showMessage("Couldn’t reach PokéAPI. Check your connection and try again.", true);
      }
    } finally {
      $("go").disabled = false;
    }
  });

  $("cry").addEventListener("click", () => {
    if (cryUrl) new Audio(cryUrl).play().catch(() => {});
  });

  $("version").addEventListener("change", (e) => {
    $("entry-text").textContent = currentEntries[e.target.value].text;
  });

  /* ---------- Rendering ---------- */

  function showMessage(text, isError = false) {
    $("card").classList.add("hidden");
    const msg = $("msg");
    msg.textContent = text;
    msg.className = "msg" + (isError ? " error" : "");
    msg.classList.remove("hidden");
  }

  function chip(text, className) {
    const span = document.createElement("span");
    span.className = className;
    span.textContent = text;
    return span;
  }

  function render(d) {
    // Left screen
    $("sprite").src = d.sprite;
    $("sprite").alt = d.name;
    $("sprite").classList.toggle("hidden", !d.sprite);
    $("pname").textContent = d.name;
    $("pnum").textContent = "#" + String(d.id).padStart(4, "0");
    $("types").replaceChildren(...d.types.map((t) => chip(t, "chip")));

    // Quick facts
    $("s-num").textContent = d.id;
    $("s-height").textContent = d.height.toFixed(1) + " m";
    $("s-weight").textContent = d.weight.toFixed(1) + " kg";

    // Pokédex entry
    $("genus").textContent = d.genus || "Pokédex entry";
    renderEntries(d.entries);

    // Base stats
    $("bars").replaceChildren(...d.stats.map(statBar));

    // Abilities
    $("abilities").replaceChildren(
      ...d.abilities.map((a) =>
        chip(a.hidden ? a.name + " (hidden)" : a.name, "ability")
      )
    );

    // Moves (collapsed by default)
    $("move-count").textContent = "(" + d.moves.length + ")";
    $("moves").replaceChildren(
      ...d.moves.map((m) => {
        const li = document.createElement("li");
        li.textContent = m;
        return li;
      })
    );

    // Cry
    cryUrl = d.cry;
    $("cry").classList.toggle("hidden", !cryUrl);

    $("msg").classList.add("hidden");
    $("card").classList.remove("hidden");
    if (cryUrl) new Audio(cryUrl).play().catch(() => {});
  }

  function renderEntries(entries) {
    const select = $("version");
    currentEntries = entries;
    select.replaceChildren();

    if (!entries.length) {
      select.hidden = true;
      $("entry-text").textContent = "No Pokédex entry is available for this Pokémon.";
      return;
    }

    entries.forEach((entry, i) => {
      const option = document.createElement("option");
      option.value = i;
      option.textContent = entry.label;
      select.append(option);
    });

    // Default to the most recent game's entry
    const latest = entries.length - 1;
    select.value = String(latest);
    select.hidden = entries.length < 2;
    $("entry-text").textContent = entries[latest].text;
  }

  function statBar(stat) {
    const row = document.createElement("div");
    row.className = "bar";

    const label = document.createElement("span");
    label.textContent = STAT_LABELS[stat.name] || stat.name;

    const track = document.createElement("div");
    track.className = "track";
    const fill = document.createElement("div");
    fill.className = "fill";
    fill.style.width = Math.min(100, (stat.value / MAX_STAT) * 100) + "%";
    track.append(fill);

    const value = document.createElement("b");
    value.textContent = stat.value;

    row.append(label, track, value);
    return row;
  }
})();
