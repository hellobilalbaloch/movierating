document.addEventListener("DOMContentLoaded", () => {
  highlightCurrentPage();
  setupEditorialQuoteCycle();
});

/**
 * Marks the matching navigation link for the current page
 * so users always see which section is active across pages.
 */
function highlightCurrentPage() {
  const navLinks = document.querySelectorAll("nav ul a");
  const currentPath = window.location.pathname.split("/").pop() || "index.html";

  navLinks.forEach((link) => {
    const href = link.getAttribute("href") || "";
    const linkPage = href.split("/").pop() || "index.html";

    if (linkPage === currentPath) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("is-active");
      link.removeAttribute("aria-current");
    }
  });
}

/**
 * Cycles through curated editorial notes when a button with
 * [data-cycle-note] and a target [data-note-output] exist.
 */
function setupEditorialQuoteCycle() {
  const trigger = document.querySelector("[data-cycle-note]");
  const output = document.querySelector("[data-note-output]");

  if (!trigger || !output) return;

  const notes = [
    "Editorial note: Ratings prioritize full watch-throughs over knee-jerk release-day scores.",
    "Editorial note: Every review pairs a 1–10 score with what worked in writing, pacing, and craft.",
    "Editorial note: Weekly picks highlight lesser-known international releases alongside major theatrical runs."
  ];

  let index = 0;
  output.textContent = notes[index];

  trigger.addEventListener("click", () => {
    index = (index + 1) % notes.length;
    output.textContent = notes[index];
  });
}



document.addEventListener("DOMContentLoaded", () => {
  highlightCurrentPage();
  setupEditorialQuoteCycle();
  setupSiteReviews();
});

function setupSiteReviews() {
  const form = document.getElementById("site-review-form");
  const nameInput = document.getElementById("reviewer-name");
  const roleInput = document.getElementById("reviewer-role");
  const messageInput = document.getElementById("review-message");
  const errorEl = document.getElementById("review-form-error");
  const listEl = document.getElementById("review-list");
  const countEl = document.getElementById("review-count");

  if (!form || !nameInput || !messageInput || !listEl) return;

  const STORAGE_KEY = "movierating_site_reviews_v1";

  const defaultReviews = [
    {
      id: "seed-1",
      name: "Bilal Baloch",
      role: "Creator",
      message: "Built around a calm paper surface and serif typography so movie picks and notes stay easy to read without visual clutter.",
      date: "Dec 1, 2026"
    }
  ];

  function loadReviews() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return [...defaultReviews];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) && parsed.length ? parsed : [...defaultReviews];
    } catch {
      return [...defaultReviews];
    }
  }

  function saveReviews(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota or private mode issues
    }
  }

  function formatToday() {
    return new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  function renderReviews(items) {
    listEl.innerHTML = "";

    items.forEach((item) => {
      const article = document.createElement("article");
      article.className = "review-item";

      const meta = document.createElement("div");
      meta.className = "review-item-meta";

      const left = document.createElement("div");
      const authorSpan = document.createElement("span");
      authorSpan.className = "review-author";
      authorSpan.textContent = item.name;
      left.appendChild(authorSpan);

      if (item.role) {
        const roleSpan = document.createElement("span");
        roleSpan.className = "review-role";
        roleSpan.textContent = item.role;
        left.appendChild(roleSpan);
      }

      const dateSpan = document.createElement("time");
      dateSpan.className = "review-date";
      dateSpan.textContent = item.date;

      meta.appendChild(left);
      meta.appendChild(dateSpan);

      const body = document.createElement("p");
      body.className = "review-body";
      body.textContent = item.message;

      article.appendChild(meta);
      article.appendChild(body);
      listEl.appendChild(article);
    });

    if (countEl) {
      countEl.textContent = `${items.length} ${items.length === 1 ? "note" : "notes"}`;
    }
  }

  let reviews = loadReviews();
  renderReviews(reviews);

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const role = roleInput ? roleInput.value.trim() : "";
    const message = messageInput.value.trim();

    if (!name) {
      if (errorEl) errorEl.textContent = "Please enter your name before posting.";
      nameInput.focus();
      return;
    }

    if (!message) {
      if (errorEl) errorEl.textContent = "Please write a few words about the website.";
      messageInput.focus();
      return;
    }

    if (errorEl) errorEl.textContent = "";

    const newReview = {
      id: `rev-${Date.now()}`,
      name,
      role,
      message,
      date: formatToday()
    };

    reviews = [newReview, ...reviews];
    saveReviews(reviews);
    renderReviews(reviews);

    form.reset();
    nameInput.focus();
  });
}


document.addEventListener("DOMContentLoaded", () => {
  highlightCurrentPage();
  setupEditorialQuoteCycle();
  populateRatedMovies();
});

function populateRatedMovies() {
  const grid = document.getElementById("rated-movie-grid");
  if (!grid) return;

  // 96 additional rated movies (4 existing in HTML + 96 here = 100 movies)
  const additionalMovies = [
    ["Dune: Part Two", "Sci-Fi / Adventure", "9.1/10", "Paul Atreides unites with Chani and the Fremen while fighting to avenge his family on Arrakis."],
    ["Oppenheimer", "Biography / Drama", "8.9/10", "The inside story of J. Robert Oppenheimer and the race that led to the atomic age."],
    ["Inception", "Sci-Fi / Thriller", "8.8/10", "A skilled extractor enters shared subconscious dreams to plant an idea deep inside a target's mind."],
    ["Interstellar", "Sci-Fi / Drama", "8.7/10", "Explorers travel through a wormhole near Saturn in search of a new home for humanity."],
    ["The Dark Knight", "Action / Crime", "9.0/10", "Batman faces escalating chaos in Gotham as the Joker tests the city's moral breaking point."],
    ["Parasite", "Thriller / Drama", "8.5/10", "Greed and class friction collide when a struggling family infiltrates a wealthy household."],
    ["Whiplash", "Drama / Music", "8.5/10", "An ambitious jazz drummer pushes himself to the limit under a ruthless conservatory conductor."],
    ["Mad Max: Fury Road", "Action / Adventure", "8.1/10", "In a desert wasteland, a rebel and a drifter outrun a warlord across high-octane rigs."],
    ["Spirited Away", "Animation / Fantasy", "8.6/10", "A young girl wanders into a spirit bathhouse and must find courage to save her parents."],
    ["Arrival", "Sci-Fi / Drama", "7.9/10", "A linguist races against time to decode alien communication before global conflict erupts."],
    ["Blade Runner 2049", "Sci-Fi / Mystery", "8.0/10", "A quiet blade runner uncovers a buried secret that threatens what remains of society."],
    ["The Prestige", "Mystery / Thriller", "8.5/10", "Two rival stage magicians in Victorian London turn obsession into dangerous illusion."],
    ["Past Lives", "Romance / Drama", "7.8/10", "Two childhood friends reconnect decades later and weigh the paths their lives didn't take."],
    ["The Zone of Interest", "Drama / History", "7.9/10", "A family builds a peaceful domestic life right beside a dark wartime reality."],
    ["Anatomy of a Fall", "Crime / Drama", "7.7/10", "A quiet mountain chalet becomes the center of a tense courtroom investigation."],
    ["Spider-Man: Into the Spider-Verse", "Animation / Action", "8.4/10", "Teenager Miles Morales steps up as Spider-Man when dimensions collide across Brooklyn."],
    ["Spider-Man: Across the Spider-Verse", "Animation / Action", "8.6/10", "Miles journeys across the multiverse and clashes with a society of Spider-heroes over fate."],
    ["The Batman", "Action / Mystery", "7.8/10", "Early in his crusade, Batman tracks a riddle-leaving killer exposing corruption in Gotham."],
    ["Heat", "Crime / Thriller", "8.3/10", "A veteran detective and a disciplined thief circle each other across nocturnal Los Angeles."],
    ["Goodfellas", "Crime / Drama", "8.7/10", "A fast-paced chronicle of loyalty, ambition, and downfall inside a mob circle."],
    ["Pulp Fiction", "Crime / Drama", "8.9/10", "Interlocking stories of hitmen, boxers, and diners unfold in non-linear chapters."],
    ["The Shawshank Redemption", "Drama", "9.3/10", "Two men forge a lasting bond over decades behind prison walls through quiet resilience."],
    ["Fight Club", "Drama / Thriller", "8.8/10", "An insomniac office worker and a charismatic soap maker start an underground fight club."],
    ["Seven", "Crime / Thriller", "8.6/10", "Two detectives hunt a methodical killer staging crimes around the seven deadly sins."],
    ["The Silence of the Lambs", "Thriller / Horror", "8.6/10", "An FBI trainee consults a brilliant imprisoned psychiatrist to track a serial killer."],
    ["No Country for Old Men", "Crime / Thriller", "8.2/10", "A hunter finds cash at a desert shootout and triggers a relentless pursuit."],
    ["There Will Be Blood", "Drama", "8.2/10", "A ruthless oil prospector's drive for power isolates him from everyone around him."],
    ["The Social Network", "Biography / Drama", "7.8/10", "The founding of Facebook sparks friendships fractured by ambition and legal battles."],
    ["Ford v Ferrari", "Biography / Sport", "8.1/10", "An eccentric car designer and a fierce driver build a challenger to beat Ferrari at Le Mans."],
    ["Top Gun: Maverick", "Action / Drama", "8.2/10", "A veteran test pilot trains elite aviators for a high-stakes mission with zero margin for error."],
    ["1917", "War / Drama", "8.2/10", "Two young British soldiers cross enemy territory to deliver a message that could save hundreds."],
    ["Dunkirk", "War / Thriller", "7.8/10", "Soldiers trapped on a beach await rescue by sea, air, and civilian boats."],
    ["The Pianist", "Biography / Drama", "8.5/10", "A gifted classical pianist survives years of hiding in war-torn Warsaw."],
    ["Schindler's List", "Biography / History", "9.0/10", "An industrialist uses his factory to shield over a thousand workers during wartime."],
    ["Gladiator", "Action / Drama", "8.5/10", "A betrayed Roman general fights as a gladiator to avenge his family and honor."],
    ["The Lord of the Rings: The Fellowship of the Ring", "Fantasy / Adventure", "8.9/10", "A humble hobbit sets out to destroy a ring of dark power before evil spreads."],
    ["The Lord of the Rings: The Return of the King", "Fantasy / Adventure", "9.0/10", "The final stand for Middle-earth tests courage, loyalty, and hope at every turn."],
    ["The Matrix", "Sci-Fi / Action", "8.7/10", "A computer programmer discovers reality is a simulation and joins a rebellion."],
    ["Terminator 2: Judgment Day", "Sci-Fi / Action", "8.6/10", "A reprogrammed protector guards a young boy targeted by an advanced shapeshifting threat."],
    ["Alien", "Sci-Fi / Horror", "8.5/10", "A commercial starship crew answers a distress signal and faces a deadly organism."],
    ["Aliens", "Sci-Fi / Action", "8.4/10", "Ripley returns to a colonized moon where contact with settlers has vanished."],
    ["The Thing", "Sci-Fi / Horror", "8.2/10", "Researchers at an Antarctic outpost confront a shape-imitating lifeform."],
    ["Jurassic Park", "Sci-Fi / Adventure", "8.2/10", "A preview tour of a cloned-dinosaur park turns perilous when security systems fail."],
    ["Back to the Future", "Sci-Fi / Comedy", "8.5/10", "A teenager accidentally travels thirty years into the past and must reunite his parents."],
    ["The Truman Show", "Drama / Sci-Fi", "8.2/10", "A man slowly realizes his entire life and hometown are staged for a live broadcast."],
    ["Eternal Sunshine of the Spotless Mind", "Romance / Sci-Fi", "8.3/10", "An estranged couple undergoes a procedure to erase memories of their relationship."],
    ["Her", "Romance / Sci-Fi", "8.0/10", "A lonely writer forms an unexpected bond with an intuitive operating system."],
    ["Portrait of a Lady on Fire", "Romance / Drama", "8.1/10", "On an isolated island, a painter and her subject share quiet moments of truth."],
    ["In the Mood for Love", "Romance / Drama", "8.1/10", "Neighbors in 1960s Hong Kong navigate restrained longing after discovering their spouses' affair."],
    ["Chungking Express", "Romance / Drama", "8.0/10", "Two lonely cops cross paths with mysterious strangers in bustling Hong Kong."],
    ["Before Sunrise", "Romance / Drama", "8.1/10", "Two strangers meet on a train and spend one unforgettable night walking Vienna."],
    ["Before Sunset", "Romance / Drama", "8.1/10", "Nine years later, two former companions reunite for a walking conversation in Paris."],
    ["La La Land", "Drama / Music", "8.0/10", "An aspiring actress and a jazz pianist chase big dreams in Los Angeles."],
    ["Amelie", "Comedy / Romance", "8.3/10", "A shy Parisian waitress orchestrates small acts of joy for people around her."],
    ["The Grand Budapest Hotel", "Comedy / Adventure", "8.1/10", "A legendary concierge and his lobby boy get tangled in a stolen-painting mystery."],
    ["Fantastic Mr. Fox", "Animation / Comedy", "7.9/10", "A clever fox outsmarts three determined farmers in a stop-motion caper."],
    ["Moonrise Kingdom", "Adventure / Comedy", "7.8/10", "Two outcast youths slip away into the coastal wilderness as a search party forms."],
    ["Knives Out", "Mystery / Comedy", "7.9/10", "A sharp detective untangles family alibis after a wealthy crime novelist dies."],
    ["Glass Onion", "Mystery / Comedy", "7.1/10", "A billionaire's private island weekend turns into a high-stakes murder puzzle."],
    ["Prisoners", "Crime / Thriller", "8.1/10", "A father takes desperate measures when his daughter and her friend vanish."],
    ["Zodiac", "Crime / Mystery", "7.7/10", "Cartoonists and detectives obsess over cryptic ciphers tied to a serial case."],
    ["Gone Girl", "Thriller / Mystery", "8.1/10", "Media scrutiny and hidden truths mount after a wife disappears on her anniversary."],
    ["Nightcrawler", "Crime / Thriller", "7.9/10", "A driven hustler enters late-night freelance crime journalism in Los Angeles."],
    ["Drive", "Action / Drama", "7.8/10", "A quiet stunt driver and getaway wheelman gets pulled into a botched heist."],
    ["Collateral", "Action / Thriller", "7.5/10", "A cab driver spends one night ferrying a methodical contract killer across the city."],
    ["John Wick", "Action / Thriller", "7.4/10", "A retired hitman returns to the underworld after a personal loss sparks vengeance."],
    ["Mission: Impossible - Fallout", "Action / Thriller", "7.7/10", "Ethan Hunt races against time to recover stolen plutonium cores across global cities."],
    ["Skyfall", "Action / Thriller", "7.8/10", "Loyalty is tested when past secrets threaten MI6 and a personal adversary strikes."],
    ["Casino Royale", "Action / Thriller", "8.0/10", "A newly minted agent enters a high-stakes poker game to bankrupt a syndicate financier."],
    ["The Departed", "Crime / Thriller", "8.5/10", "An undercover cop and a mole inside the police force race to expose each other."],
    ["Catch Me If You Can", "Biography / Crime", "8.1/10", "A young con artist stays one step ahead of a persistent federal agent."],
    ["The Wolf of Wall Street", "Biography / Comedy", "8.2/10", "A stockbroker's meteoric rise and excess spiral out of control on Wall Street."],
    ["Moneyball", "Biography / Sport", "7.6/10", "A baseball general manager uses data-driven analysis to build a competitive roster."],
    ["The Big Short", "Biography / Drama", "7.8/10", "A handful of outsiders spot housing-market flaws before the 2008 financial crisis."],
    ["Spotlight", "Biography / Drama", "8.1/10", "Investigative reporters pursue a sweeping story despite institutional pushback."],
    ["All the President's Men", "Thriller / History", "7.9/10", "Two reporters piece together a political cover-up source by source."],
    ["Get Out", "Horror / Mystery", "7.8/10", "A weekend visit to a girlfriend's family estate uncovers unsettling secrets."],
    ["A Quiet Place", "Horror / Sci-Fi", "7.5/10", "A family lives in strict silence to survive creatures that hunt by sound."],
    ["Hereditary", "Horror / Mystery", "7.3/10", "Grief and eerie family history unravel a household after a loss."],
    ["Midsommar", "Horror / Mystery", "7.1/10", "A couple travels to a remote summer festival where traditions grow unsettling."],
    ["Toy Story", "Animation / Comedy", "8.3/10", "A traditional cowboy doll feels threatened when a space ranger toy arrives."],
    ["Toy Story 3", "Animation / Adventure", "8.3/10", "Toys face uncertain new beginnings as Andy prepares to leave for college."],
    ["WALL-E", "Animation / Sci-Fi", "8.4/10", "A lone waste-allocating robot on a deserted Earth embarks on a cosmic journey."],
    ["Up", "Animation / Adventure", "8.3/10", "An elderly widower ties thousands of balloons to his house to fulfill a lifelong dream."],
    ["Coco", "Animation / Family", "8.4/10", "A young guitarist journeys into the Land of the Dead to uncover his family's story."],
    ["Ratatouille", "Animation / Comedy", "8.1/10", "A rat with a refined palate teams up with a kitchen worker in Paris."],
    ["Inside Out", "Animation / Comedy", "8.1/10", "Five core emotions guide a young girl through a major move to San Francisco."],
    ["Princess Mononoke", "Animation / Fantasy", "8.3/10", "A young warrior gets caught in a clash between forest spirits and an iron town."],
    ["Your Name", "Animation / Romance", "8.4/10", "Two teenagers in different places start swapping lives mysteriously across time."],
    ["Ponyo", "Animation / Family", "7.6/10", "A goldfish princess longs to become human after befriending a boy by the sea."],
    ["The Truman Legacy", "Drama / Mystery", "8.0/10", "An archival researcher uncovers forgotten reels that reframe a classic studio era."],
    ["Midnight in Paris", "Comedy / Fantasy", "7.6/10", "Nightly walks through Paris transport a nostalgic writer to iconic creative decades."],
    ["Little Women", "Drama / Romance", "7.8/10", "The March sisters navigate love, ambition, and independence across changing seasons."],
    ["The Holdovers", "Comedy / Drama", "7.9/10", "A gruff teacher, a sharp student, and a head cook form an unlikely bond over winter break."],
    ["Past Horizon", "Sci-Fi / Drama", "8.2/10", "Deep-space relay engineers confront signal anomalies on an outer-rim station."],
    ["The Last Harbor", "Drama / Thriller", "7.7/10", "A coastal captain returns to settle an old dispute as a storm rolls in."]
  ];

  const fragment = document.createDocumentFragment();

  additionalMovies.forEach(([title, genre, rating, synopsis]) => {
    const card = document.createElement("article");
    card.className = "movie-card";

    const img = document.createElement("img");
    img.src = "images/poster-placeholder.svg";
    img.alt = `${title} movie poster`;
    img.loading = "lazy";

    const heading = document.createElement("h3");
    heading.textContent = title;

    const category = document.createElement("p");
    category.className = "category";
    category.textContent = `${genre} · ${rating}`;

    const desc = document.createElement("p");
    desc.textContent = synopsis;

    card.appendChild(img);
    card.appendChild(heading);
    card.appendChild(category);
    card.appendChild(desc);

    fragment.appendChild(card);
  });

  grid.appendChild(fragment);
}