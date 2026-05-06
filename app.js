const menuToggle = document.querySelector("[data-menu-toggle]");
const mobileNav = document.querySelector("[data-mobile-nav]");

if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", () => {
    mobileNav.classList.toggle("is-open");
  });
}

const filterButtons = document.querySelectorAll("[data-filter]");
const filterCards = document.querySelectorAll("[data-card]");

if (filterButtons.length && filterCards.length) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.filter;
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      filterCards.forEach((card) => {
        const matches = target === "all" || card.dataset.card === target;
        card.style.display = matches ? "flex" : "none";
      });
    });
  });
}

const searchInput = document.querySelector("[data-search]");

if (searchInput && filterCards.length) {
  searchInput.addEventListener("input", (event) => {
    const query = event.target.value.trim().toLowerCase();
    filterCards.forEach((card) => {
      const title = card.querySelector("[data-title]");
      const text = title ? title.textContent.toLowerCase() : "";
      card.style.display = text.includes(query) ? "flex" : "none";
    });
  });
}

const cards = document.querySelectorAll("[data-detail-card]");
const drawer = document.querySelector("[data-drawer]");
const drawerClose = document.querySelector("[data-drawer-close]");

if (cards.length && drawer) {
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      drawer.classList.add("is-open");
    });
  });
}

if (drawerClose && drawer) {
  drawerClose.addEventListener("click", () => {
    drawer.classList.remove("is-open");
  });
}

const warframeGrid = document.querySelector("[data-warframe-grid]");
const warframes = window.WF_DATA ? window.WF_DATA.warframes : [];

if (warframeGrid && warframes.length) {
  warframeGrid.innerHTML = warframes
    .map((frame) => {
      const imageSrc = frame.image || "";
      return `
        <article class="card warframe-card" data-card="${frame.role}" data-detail-card>
          <img
            src="${imageSrc}"
            alt="${frame.name}"
            onerror="this.classList.add('img-fallback')"
          />
          <div class="card-body">
            <div class="card-title" data-title>${frame.name}</div>
            <p>${frame.description}</p>
            <div class="pill-row">
              <span class="pill">${frame.role}</span>
              <span class="pill">MR ${frame.masteryReq}</span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

const drawerTitle = document.querySelector("[data-drawer-title]");
const drawerDesc = document.querySelector("[data-drawer-desc]");
const drawerStats = document.querySelector("[data-drawer-stats]");
const drawerAbilities = document.querySelector("[data-drawer-abilities]");

if (warframeGrid && drawer) {
  warframeGrid.querySelectorAll("[data-detail-card]").forEach((card, index) => {
    card.addEventListener("click", () => {
      const frame = warframes[index];
      if (!frame) return;
      if (drawerTitle) drawerTitle.textContent = frame.name;
      if (drawerDesc) drawerDesc.textContent = frame.passiveDescription;
      if (drawerStats) {
        drawerStats.innerHTML = `
          <div>Health: ${frame.health}</div>
          <div>Shield: ${frame.shield}</div>
          <div>Armor: ${frame.armor}</div>
          <div>Sprint: ${frame.sprintSpeed}</div>
        `;
      }
      if (drawerAbilities) {
        drawerAbilities.innerHTML = frame.abilities
          .map(
            (ability) => `
            <div class="panel" style="padding: 0.9rem;">
              <strong>${ability.name}</strong>
              <p style="color: var(--muted); font-size: 0.85rem;">
                ${ability.description}
              </p>
            </div>
          `
          )
          .join("");
      }
      drawer.classList.add("is-open");
    });
  });
}

const marketTabs = document.querySelectorAll("[data-market-tab]");
const marketPanels = document.querySelectorAll("[data-market-panel]");

if (marketTabs.length && marketPanels.length) {
  marketTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.marketTab;
      marketTabs.forEach((btn) => btn.classList.remove("active"));
      tab.classList.add("active");
      marketPanels.forEach((panel) => {
        panel.style.display = panel.dataset.marketPanel === target ? "grid" : "none";
      });
    });
  });
}

const arcanePanel = document.querySelector("[data-market-panel='arcanes']");
const weaponPanel = document.querySelector("[data-market-panel='weapons']");
const arcanes = window.WF_DATA ? window.WF_DATA.arcanes : [];
const weapons = window.WF_DATA ? window.WF_DATA.weapons : [];

if (arcanePanel && arcanes.length) {
  arcanePanel.innerHTML = arcanes
    .map(
      (arcane) => `
      <article class="card">
        <img class="square" src="${arcane.image}" alt="${arcane.name}" onerror="this.classList.add('img-fallback')" />
        <div class="card-body">
          <div class="card-title">${arcane.name}</div>
          <p>${arcane.effect}</p>
        </div>
        <div class="card-footer">
          <span>${arcane.rarity}</span>
          <a href="${arcane.info}" target="_blank" rel="noopener">Wiki</a>
        </div>
      </article>
    `
    )
    .join("");
}

if (weaponPanel && weapons.length) {
  weaponPanel.innerHTML = weapons
    .map(
      (weapon) => `
      <article class="card">
        <img class="square" src="${weapon.image}" alt="${weapon.name}" />
        <div class="card-body">
          <div class="card-title">${weapon.name}</div>
          <p>${weapon.description}</p>
        </div>
        <div class="card-footer">
          <span>${weapon.category}</span>
          <span>MR ${weapon.masteryReq}</span>
        </div>
      </article>
    `
    )
    .join("");
}
