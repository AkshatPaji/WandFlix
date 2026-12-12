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
    poster: "https://contentful.harrypotter.com/usf1vwtuqyxm/oA0EWx6oOc71tXXMf1GUO/f0b9d9df44cbf238ec1e8a28a2691aa8/Group_1099.png",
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
    poster: "https://contentful.harrypotter.com/usf1vwtuqyxm/4u9jH4UqdaWzWBVFEcHtRJ/568c2190aa8e33223537fb6e32a72c96/hp2-poster.png",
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
    poster: "https://contentful.harrypotter.com/usf1vwtuqyxm/231TsijamyKCGe6VvOYW9I/f796a168726a189209f28928d77b7daa/hp3-poster.png",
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
    poster: "https://contentful.harrypotter.com/usf1vwtuqyxm/600bJMHJpBT6QdHF29sKvp/243f8920e0e372bbf43fd176b21e057b/hp4-poster.png",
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
    poster: "https://contentful.harrypotter.com/usf1vwtuqyxm/6Tl1jqky9PZvDStEJ156HX/8f1b10b409a71c6ef537d5f36c2839b0/hp5-poster.png",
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
    poster: "https://contentful.harrypotter.com/usf1vwtuqyxm/2aXcRaGMOI4O1qEoj1JlR5/c1d6eb5ccd75df65001bc1a2f7787a39/hp6-poster.png",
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
    poster: "https://contentful.harrypotter.com/usf1vwtuqyxm/2bgFa1qVAalbxgEhVhthon/a1cda92470a76d44266040b8d891c9d0/hp7-poster.png",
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
    poster: "https://contentful.harrypotter.com/usf1vwtuqyxm/4Hmi2PKjtlhsEy2vgwarm8/f6156fbb05f86c90db209641e885b9b3/hp8-poster.png",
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
    poster: "https://www.harrypotter.com/_next/image?url=https%3A%2F%2Fcontentful.harrypotter.com%2Fusf1vwtuqyxm%2F3p3LaszHAj5pyj4wB3xeug%2Faa8e1ab0f77e1dfe7984e5490b2c3485%2Fle2.png%3Fw%3D640&w=1320&q=75",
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
    poster: "https://www.harrypotter.com/_next/image?url=https%3A%2F%2Fcontentful.harrypotter.com%2Fusf1vwtuqyxm%2F3R28RCgQS7kxofjP3hVx3X%2Fe1886101160a2192280b17cd0e6dd11e%2Fmagic-awakened__1_.webp%3Fw%3D640&w=1320&q=75",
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
    poster: "https://www.harrypotter.com/_next/image?url=https%3A%2F%2Fcontentful.harrypotter.com%2Fusf1vwtuqyxm%2FXAKrjBPzQMxCPwQ3aMoGp%2Fc9a01c6c1d1f71a432925b598f335180%2Fhogwarts-mystery.webp%3Fw%3D640&w=1320&q=75",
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
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3cQVhyRot-dRmMbD2L6IKgIoKvKkq2ZB4J7s_EvhWkw&s=10",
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
    poster: "https://www.harrypotter.com/_next/image?url=https%3A%2F%2Fcontentful.harrypotter.com%2Fusf1vwtuqyxm%2F66MPQgsBr9hoWFRzx57k9c%2Fae49d6752566aceac27f86879b84856a%2Fpuzzles-spells.webp%3Fw%3D640&w=1320&q=75",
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
    poster: "https://res.cloudinary.com/hgz4udyx9/image/upload/c_fit,f_auto,h_480,w_480/v1/media/HPCC-Tom_Felton_Window_Card.jpg?_a=BACCg+GT",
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
    poster: "https://contentful.harrypotter.com/usf1vwtuqyxm/4GgXxn5y2MABbAQukLr1mC/00ef8630326ac18ba64e655c76ae1ec0/hp-b1-hbo-book-cover-v2.jpg",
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
    poster: "https://preview.redd.it/the-first-official-poster-im-so-excited-to-see-the-series-v0-n3qkwcp5n3681.jpg?auto=webp&s=3b2c0bcdf41e8fb17a921a9c80b549328e2d9e64",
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
    poster: "https://www.harrypotter.com/_next/image?url=%2Fimages%2Fproducts%2Fbooks%2FUK%2Frectangle-1.jpg&w=1320&q=75",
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
    poster: "https://www.harrypotter.com/_next/image?url=%2Fimages%2Fproducts%2Fbooks%2FUK%2Frectangle-2.jpg&w=1320&q=75",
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
    poster: "https://www.harrypotter.com/_next/image?url=%2Fimages%2Fproducts%2Fbooks%2FUK%2Frectangle-3.jpg&w=1320&q=75",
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
    poster: "https://www.harrypotter.com/_next/image?url=%2Fimages%2Fproducts%2Fbooks%2FUK%2Frectangle-4.jpg&w=1320&q=75",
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
    poster: "https://www.harrypotter.com/_next/image?url=%2Fimages%2Fproducts%2Fbooks%2FUK%2Frectangle-5.jpg&w=1320&q=75",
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
    poster: "https://www.harrypotter.com/_next/image?url=%2Fimages%2Fproducts%2Fbooks%2FUK%2Frectangle-6.jpg&w=1320&q=75",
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
    poster: "https://www.harrypotter.com/_next/image?url=%2Fimages%2Fproducts%2Fbooks%2FUK%2Frectangle-7.jpg&w=1320&q=75",
    description: "The seventh and final book in the Harry Potter series, where Harry and his friends embark on a dangerous quest to destroy the Horcruxes.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/books/harry-potter-and-the-deathly-hallows"
      }
    ]
  },
  {
    title: "Harry Potter and the Cursed Child",
    year: 2016,
    category: "Books",
    poster: "https://www.harrypotter.com/_next/image?url=%2Fimages%2Fproducts%2Fbooks%2FUK%2Frectangle-8.jpg&w=1320&q=75",
    description: "A play based on the story of Harry Potter and his friends, exploring the themes of friendship, loyalty, and the power of love.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/books/harry-potter-and-the-cursed-child"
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

const fbGrid = document.getElementById("fb-grid");
const fbSpecialSection = document.getElementById("fb-special");

const fantasticBeastsItems = [
  {
    title: "Fantastic Beasts and Where to Find Them",
    era: "1926 • New York",
    year: 2016,
    category: "Fantastic Beasts",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4-Q98iSQb7Ib0uzrv125ztzAHscIqWo-Mm-fJvP1gEA&s=10",
    description: "Magizoologist Newt Scamander arrives in 1926 New York with a suitcase full of magical creatures just as a mysterious force wreaks havoc on the city.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/films/fantastic-beasts-and-where-to-find-them"
      }
    ]
  },
  {
    title: "Fantastic Beasts: The Crimes of Grindelwald",
    era: "1927 • Paris",
    year: 2018,
    category: "Fantastic Beasts",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSf_tITzAB0cdgILKxFa3OpVCSsK1ZWkMu9meRasjwJzw&s=10",
    description: "Gellert Grindelwald escapes custody and gathers followers in Paris, prompting Albus Dumbledore to enlist his former student Newt Scamander.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/films/fantastic-beasts-the-crimes-of-grindelwald"
      }
    ]
  },
  {
    title: "Fantastic Beasts: The Secrets of Dumbledore",
    era: "1932 • Bhutan",
    year: 2022,
    category: "Fantastic Beasts",
    poster: "https://contentful.harrypotter.com/usf1vwtuqyxm/6XMNq3m3zwqu0Rrs7Z9lv3/d54150ef875a7c458c8baa8532d1a717/fb3-poster.png",
    description: "Bound by a blood pact, Dumbledore tasks Newt and a small team of wizards and witches with stopping Grindelwald from seizing control of the wizarding world.",
    link: [
      {
        url: "https://www.harrypotter.com/discover/films/fantastic-beasts-the-secrets-of-dumbledore"
      }
    ]
  }
];

function renderFantasticBeasts() {
  if (!fbGrid) return;
  fbGrid.innerHTML = "";

  fantasticBeastsItems.forEach((item) => {
    const card = document.createElement("article");
    card.className = "fb-card";
    card.addEventListener("click", () => {
      const url = item.link?.[0]?.url;
      if (url) window.open(url, "_blank", "noopener,noreferrer");
    });

    card.innerHTML = `
      <div class="fb-card-banner">
        <span class="fb-era-pill">${item.era}</span>
        <span class="card-poster-title">${item.title}</span>
        ${
          item.poster
            ? `<img src="${item.poster}" alt="${item.title}" onload="this.previousElementSibling.style.display='none'" onerror="this.remove();" />`
            : ""
        }
      </div>
      <div class="fb-card-body">
        <h3 class="fb-card-title">${item.title}</h3>
        <p class="fb-card-desc">${item.description}</p>
      </div>
    `;

    fbGrid.appendChild(card);
  });
}

renderFantasticBeasts();