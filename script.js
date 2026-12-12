const navbar = document.getElementById("navbar");
const filterButtons = document.querySelectorAll(".filter-btn");
const catalogContainer = document.getElementById("catalog");

const searchInput = document.getElementById("search-input");
let activeCategory = "All";

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 30);
});

const catalogItems = [
  {
    title: "Harry Potter and the Sorcerer's Stone",
    category: "Movies",
    year: 2001,
    description: "An orphaned boy discovers on his eleventh birthday that he is a wizard and begins his first year at Hogwarts.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/films/harry-potter-and-the-philosophers-stone"
      }
    ]
  },
  {
    title: "Harry Potter and the Chamber of Secrets",
    category: "Movies",
    year: 2002,
    description: "Harry returns to Hogwarts for his second year, where a series of mysterious attacks on students leads him to uncover the secrets of the Chamber of Secrets.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/films/harry-potter-and-the-chamber-of-secrets"
      }
    ]
  },
  {
    title: "Harry Potter and the prisoner of Azkaban",
    category: "Movies",
    year: 2004,
    description: "Harry returns to Hogwarts for his third year, where he learns that a dangerous criminal has escaped from Azkaban and is after him.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/films/harry-potter-and-the-prisoner-of-azkaban"
      }
    ]
  },
  {     
    title: "Harry Potter and the Goblet of fire",
    year: 2005,
    category: "Movies",
    description: "Harry is unexpectedly entered into the Triwizard Tournament, a dangerous competition between three wizarding schools, and must face deadly challenges.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/films/harry-potter-and-the-goblet-of-fire"
      } 
    ]
  },
  { 
    title: "Harry Potter and the Order of the Phoenix",
    year: 2007,
    category: "Movies",
    description: "Harry returns to hogwarts for his fifth year, where he faces challenges from the Ministry of Magic and the return of the dark wizard Voldemort.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/films/harry-potter-and-the-order-of-the-phoenix"
      }
    ]
  },
  {
    title: "Harry Potter and the Half-Blood Prince",
    year: 2009,
    category: "Movies",
    description: "Harry returns to Hogwarts for his sixth year, where he learns more about Voldemort's past and the dark magic that surrounds him.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/films/harry-potter-and-the-half-blood-prince"
      }
    ]
  },
  {
    title: "Harry Potter and the Deathly Hallows: Part 1",
    year: 2010,
    category: "Movies",
    description: "Harry, Ron, and Hermione set out on a dangerous mission to destroy Voldemort's Horcruxes and end his reign of terror.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/films/harry-potter-and-the-deathly-hallows-part-1"
      }
    ]
  },
  {
    title: "Harry Potter and the Deathly Hallows: Part 2",
    year: 2011,
    category: "Movies",
    description: "Harry, Ron, and Hermione continue their quest to destroy Voldemort's Horcruxes and ultimately face the dark wizard in a final battle.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/films/harry-potter-and-the-deathly-hallows-part-2"
      }
    ] 
  },
  {
    title: "Hogwarts Legacy",
    year: 2023,
    category: "Games",
    description: "An open-world action RPG set in the 1800s wizarding world, where players can attend Hogwarts and explore the magical world.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/games/hogwarts-legacy"
      }
    ]
  },
  {
    title: "Harry Potter: Magic Awakened",
    year: 2023,
    category: "Games",
    description: "A mobile card game that allows players to attend Hogwarts and learn magic, while battling other players in duels.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/games/harry-potter-magic-awakened"
      }
    ]
  },
  {
    title: "Harry Potter: Hogwarts Mystery",
    year: 2018,
    category: "Games",
    description: "A mobile game that allows players to attend Hogwarts and experience life as a student, while uncovering the mysteries of the wizarding world.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/games/harry-potter-hogwarts-mystery"
      }
    ]
  },
  {
    title: "Quidditch Champions",
    year: 2024,
    category: "Games",
    description: "A sports video game that allows players to compete in the Quidditch World Cup, featuring teams from around the wizarding world.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/games/quidditch-champions"
      }
    ]
  },
  {
    title: "Harry Potter: Puzzle & Spells",
    year: 2020,
    category: "Games",
    description: "A puzzle and strategy game where players can cast spells and solve puzzles to progress through the wizarding world.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/games/harry-potter-puzzle-and-spells"
      }
    ]
  },
  {
    title: "Harry Potter and the Cursed Child",
    year: 2016,
    category: "Plays",
    description: "A play based on the story of Harry Potter and his friends, exploring the themes of friendship, loyalty, and the power of love.",
    link: [
      {
        url: "https://www.harrypottertheplay.com/"
      }
    ]
  },
  {
    title: "Harry Potter (HBO Original Series)",
    year: 2027,
    category: "TV Shows",
    description: "An HBO original series that follows the adventures of Harry Potter and his friends in the wizarding world.",
    link: [
      {
        url: "https://www.harrypotter.com/series"
      }
    ]
  },
  {
    title: "Harry Potter 20th Anniversary: Return to Hogwarts",
    year: 2022,
    category: "TV Shows", 
    description: "A documentary special that celebrates the 20th anniversary of the Harry Potter film series, featuring interviews with the cast and crew.",
    link: [
      {
        url: "https://www.warnerbros.com/movies/harry-potter-20th-anniversary-return-hogwarts"
      }
    ]
  },
  {
    title: "Harry Potter and the Philosopher's Stone",
    year: 1997,
    category: "Books",
    description: "The first book in the Harry Potter series, introducing readers to the magical world and the adventures of Harry Potter.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/books/harry-potter-and-the-philosophers-stone"
      }
    ]
  },
  {
    title: "Harry Potter and the Chamber of Secrets",
    year: 1998,
    category: "Books",
    description: "The second book in the Harry Potter series, where Harry returns to Hogwarts and uncovers the secrets of the Chamber of Secrets.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/books/harry-potter-and-the-chamber-of-secrets"
      }
    ]
  },
  {
    title: "Harry Potter and the Prisoner of Azkaban",
    year: 1999,
    category: "Books",
    description: "The third book in the Harry Potter series, where Harry learns about the truth behind Sirius Black and his connection to the wizarding world.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/books/harry-potter-and-the-prisoner-of-azkaban"
      }
    ]
  },
  {
    title: "Harry Potter and the Goblet of Fire",
    year: 2000,
    category: "Books",
    description: "The fourth book in the Harry Potter series, where Harry competes in the dangerous Triwizard Tournament and faces new challenges.",
    link: [ 
      {
        url: "https://www.harrypotter.com/discover/books/harry-potter-and-the-goblet-of-fire"
      }
    ]
  },
  {
    title: "Harry Potter and the Order of the Phoenix",
    year: 2003,
    category: "Books",
    description: "The fifth book in the Harry Potter series, where Harry and his friends form a secret group to fight against the dark forces.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/books/harry-potter-and-the-order-of-the-phoenix"
      }
    ]
  },
  {
    title: "Harry Potter and the Half-Blood Prince",
    year: 2005,
    category: "Books",
    description: "The sixth book in the Harry Potter series, where Harry learns more about Voldemort's past and the dark magic that surrounds him.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/books/harry-potter-and-the-half-blood-prince"
      }
    ]
  },
  {
    title: "Harry Potter and the Deathly Hallows",
    year: 2007,
    category: "Books",
    description: "The seventh and final book in the Harry Potter series, where Harry and his friends embark on a dangerous quest to destroy the Horcruxes.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/books/harry-potter-and-the-deathly-hallows"
      }
    ]
  }

];

function renderCatalog(items) {
  catalogContainer.innerHTML = "";
  const categories = ["Movies", "TV Shows", "Games", "Books", "Plays"];

  categories.forEach((category) => {
    const group = items.filter((item) => item.category === category);
    if (group.length === 0) return;

    const section = document.createElement("section");
    section.className = "catalog-row";

    const heading = document.createElement("h2");
    heading.textContent = category;

    const track = document.createElement("div");
    track.className = "row-track";

    group.forEach((item) => {
      const card = document.createElement("article");
      card.className = "card";
      const url = item.link?.[0]?.url;
      if (url) {
        card.style.cursor = "pointer";
        card.addEventListener("click", () => {
          window.open(url, "_blank", "noopener,noreferrer");
        });
      }
      card.innerHTML = `
        <div class="card-poster">
          <img src="${item.poster}" alt="${item.title}" onerror="this.style.display='none'" />
        </div>
        <div class="card-body">
          <h3 class="card-title">${item.title}</h3>
          <p class="card-meta">${item.category} • ${item.year}</p>
        </div>
      `;
      track.appendChild(card);
    });

    section.appendChild(heading);
    section.appendChild(track);
    catalogContainer.appendChild(section);
  });
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = catalogItems.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      String(item.year).includes(query);

    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    catalogContainer.innerHTML = `<p class="empty-state">No Wizarding World titles matched "${searchInput.value}".</p>`;
    return;
  }

  renderCatalog(filtered);
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    applyFilters();
  });
});

searchInput.addEventListener("input", applyFilters);

renderCatalog(catalogItems);