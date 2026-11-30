# CPSC-349-Project-Pokedex

A custom, web-based Pokédex built for CPSC 349 (Web Front-End Engineering). Pick a Pokémon, and the site shows you its key stats, types, abilities, and artwork, all pulled live from a free public Pokémon database.

---

## Table of Contents

1. [What Is This Project?](#what-is-this-project)
2. [Why We Chose This Project](#why-we-chose-this-project)
3. [Why It's Worth Building](#why-its-worth-building)
4. [How It Works](#how-it-works)
5. [How We Plan to Build It](#how-we-plan-to-build-it)
6. [Tech Stack](#tech-stack)
7. [Getting Started](#getting-started)
8. [Project Structure](#project-structure)
9. [Team](#team)
10. [Acknowledgements](#acknowledgements)

---

## What Is This Project?

A **Pokédex** is a fictional encyclopedia from the Pokémon franchise. It's a reference tool that lists every Pokémon along with details like its type (Fire, Water, Grass, etc.), its abilities, and its base stats (HP, Attack, Defense, and so on).

This project is our own version of that encyclopedia as a website. A visitor chooses a Pokémon, and the page fills in with that Pokémon's information. You don't need to know anything about Pokémon to understand the code or the goal: this is a project about **fetching data from an outside source, cleaning it up, and presenting it clearly in a browser.**

**Our goal:** build a custom website Pokédex that uses free Pokémon data from [PokéAPI](https://pokeapi.co/api/v2/pokemon/). We use Python's `requests` library to pull and parse only the information we need, then populate a front end based on the user's choice of Pokémon.

---

## Why We Chose This Project

- **Real data, no setup cost.** PokéAPI is free, open, and requires no API key. We could start working with real data on day one instead of inventing fake data or building a database.
- **Well-documented and beginner-friendly.** The API returns predictable JSON, which makes it a great way to practice reading API documentation and handling real-world responses.
- **It covers the core of front-end engineering.** Even a simple Pokédex touches on the fundamentals: requesting data, handling loading and error states, rendering dynamic content, responsive layout, and user interaction.
- **It's fun.** A project people actually enjoy using is a project a team is motivated to finish and polish.
- **Easy to scale.** We can ship a minimal version (pick a Pokémon, see its info) and then add features (search, type filters, comparisons) as time allows.

---

## Why It's Worth Building

- **It teaches transferable skills.** Nearly every modern web app consumes an API. Learning to request, parse, and display third-party data here applies directly to future internships and jobs.
- **It forces good front-end habits.** Dealing with real data means handling missing fields, slow responses, and bad input, and designing a UI that stays clear when the data changes.
- **It demonstrates a full pipeline.** Data goes from an external source, through a Python processing step, to a finished user-facing page, a small-scale version of how real applications are structured.
- **It's a strong portfolio piece.** It's visual, interactive, and easy for anyone (including non-programmers) to understand in seconds.

---

## How It Works

At a high level, the project has three steps:

```
  PokéAPI  ->  Python (requests)  ->  Front end (browser)
 (raw data)     (pull + trim data)       (what the user sees)
```

1. **Get the data.** A Python script uses the `requests` library to call `https://pokeapi.co/api/v2/pokemon/<name-or-id>`.
2. **Pick out what we need.** PokéAPI returns a very large response for every Pokémon. Our script parses it and keeps only the fields we want to show: name, ID number, types, abilities, base stats, height, weight, and sprite image.
3. **Show it to the user.** The front end takes the user's chosen Pokémon and displays that trimmed-down information in a clean, readable layout.

---

## How We Plan to Build It

We're building in small stages so there's always a working version.

**Phase 1: Data**
- Explore the PokéAPI response for a single Pokémon and decide which fields matter.
- Write a Python script with `requests` that fetches a Pokémon and returns only those fields.
- Handle errors (misspelled names, network failures, unknown Pokémon).

**Phase 2: Front-end foundation**
- Build the basic page structure: header, Pokémon selector, and a display area for the results.
- Connect the selector to the data so that choosing a Pokémon fills in the display.

**Phase 3: Design and polish**
- Style the Pokémon card: artwork, type badges, and stat bars.
- Make the layout responsive so it works on phones and desktops.
- Add loading and error messages so the user is never left staring at a blank screen.

**Phase 4: Stretch goals** (if time allows)
- Search by name or number.
- Filter by type.
- Compare two Pokémon side by side.
- Cache results so repeat lookups are instant.

---

## Tech Stack

| Layer | Tool |
|-------|------|
| Data source | [PokéAPI](https://pokeapi.co/) (free, no API key) |
| Data fetching / parsing | Python 3 with the `requests` library |
| Front end | HTML, CSS, JavaScript |
| Version control | Git and GitHub |

> Update this table as the team finalizes framework and tooling choices.

---

## Getting Started

### Prerequisites

- Python 3.9 or newer
- `pip` (comes with Python)
- A modern web browser

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/braddeboer/CPSC-349-Project-Pokedex
cd CPSC-349-Project-Pokedex

# 2. Install Python dependencies
pip install requests
```

### Running the project

```bash
# Run the data script (adjust the filename to match the repo)
python fetch_pokemon.py

# Then open the front end in your browser
# (e.g., open index.html, or use a local server)
```

> Replace the placeholder file names above with the actual ones as the project takes shape.

---

## Project Structure

```
CPSC-349-Project-Pokedex/
├── README.md          # You are here
├── fetch_pokemon.py   # Python script: pulls and trims data from PokéAPI
├── index.html         # Main page
├── styles.css         # Styling
└── script.js          # Front-end logic
```

> This is the planned layout and may change as we build.

---

## Team

| Name | GitHub | Role |
|------|--------|------|
| Alexander Sanchez | [@Alexander-Sanchez2](https://github.com/Alexander-Sanchez2) | README / documentation |
| _Add teammates_ | | |

---

## Acknowledgements

- [PokéAPI](https://pokeapi.co/) for providing free Pokémon data.
- Pokémon and all related names and imagery are trademarks of Nintendo, Game Freak, and The Pokémon Company. This is a non-commercial student project for educational purposes and is not affiliated with or endorsed by them.
- Built for **CPSC 349: Web Front-End Engineering**.