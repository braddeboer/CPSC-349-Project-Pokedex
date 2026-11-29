/*
 * api.js — the data layer.
 *
 * Everything that talks to PokéAPI lives in this file. The rest of the app
 * (app.js) never calls fetch() itself; it just asks PokeAPI.getPokemon() for a
 * clean, ready-to-render object. If you ever swap PokéAPI for your own server,
 * this is the only file that needs to change.
 */
const PokeAPI = (() => {
  const BASE = "https://pokeapi.co/api/v2";
  const cache = new Map(); // url -> promise, so repeat searches are instant

  class PokeAPIError extends Error {
    // code: "not_found" | "network" | "server"
    constructor(code, message) {
      super(message);
      this.code = code;
    }
  }

  async function request(url) {
    if (cache.has(url)) return cache.get(url);

    const promise = (async () => {
      let res;
      try {
        res = await fetch(url);
      } catch {
        throw new PokeAPIError("network", "Could not reach PokéAPI");
      }
      if (res.status === 404) throw new PokeAPIError("not_found", "Not found");
      if (!res.ok) throw new PokeAPIError("server", "PokéAPI error " + res.status);
      return res.json();
    })();

    cache.set(url, promise);
    promise.catch(() => cache.delete(url)); // don't cache failures
    return promise;
  }

  // Pokédex text arrives with hard line breaks and soft hyphens baked in.
  function cleanText(text) {
    return text
      .replace(/\u00ad\n?/g, "")
      .replace(/[\n\f\r]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function prettyVersion(slug) {
    return slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  }

  // Many games share identical entry text, so group by text and label the
  // group with the game names (e.g. "Red / Blue").
  function buildEntries(species) {
    const english = (species?.flavor_text_entries ?? []).filter(
      (e) => e.language.name === "en"
    );
    const grouped = new Map();
    for (const e of english) {
      const text = cleanText(e.flavor_text);
      if (!grouped.has(text)) grouped.set(text, []);
      grouped.get(text).push(prettyVersion(e.version.name));
    }
    return [...grouped].map(([text, versions]) => ({
      text,
      label:
        versions.length > 2
          ? versions.slice(0, 2).join(" / ") + " +" + (versions.length - 2)
          : versions.join(" / "),
    }));
  }

  function normalize(p, species) {
    const sprites = p.sprites;
    return {
      id: p.id,
      name: p.name.replace(/-/g, " "),
      sprite:
        sprites.other?.showdown?.front_default ||
        sprites.front_default ||
        sprites.other?.["official-artwork"]?.front_default ||
        "",
      cry: p.cries?.latest || null,
      types: p.types.map((t) => t.type.name),
      // PokéAPI: height in decimetres, weight in hectograms
      height: p.height / 10, // metres
      weight: p.weight / 10, // kg
      abilities: p.abilities.map((a) => ({
        name: a.ability.name.replace(/-/g, " "),
        hidden: a.is_hidden,
      })),
      stats: p.stats.map((s) => ({ name: s.stat.name, value: s.base_stat })),
      moves: p.moves.map((m) => m.move.name.replace(/-/g, " ")),
      genus:
        species?.genera?.find((g) => g.language.name === "en")?.genus ?? "",
      entries: buildEntries(species),
    };
  }

  /**
   * Look up a Pokémon by name or number.
   * Resolves to a plain object (see normalize) or throws PokeAPIError.
   */
  async function getPokemon(query) {
    const q = String(query).trim().toLowerCase();
    if (!q) throw new PokeAPIError("not_found", "Empty search");

    const pokemon = await request(BASE + "/pokemon/" + encodeURIComponent(q));

    // The story text lives on a second endpoint. If it fails, still show the
    // rest of the entry rather than failing the whole search.
    let species = null;
    try {
      species = await request(pokemon.species.url);
    } catch {
      /* entry text will just be empty */
    }

    return normalize(pokemon, species);
  }

  return { getPokemon, PokeAPIError };
})();
