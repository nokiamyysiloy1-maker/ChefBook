// Рецепты и ингредиенты на две порции
const recipes = [
  {
    id: 1,
    title: "Паста с томатами и базиликом",
    category: "Паста",
    time: 25,
    level: "Легко",
    desc: "Нежная паста в ароматном томатном соусе со свежим базиликом.",
    img: "images/pasta.jpg",
    ingredients: [
      "Паста — 250 г",
      "Помидоры — 3 шт.",
      "Чеснок — 2 зубчика",
      "Базилик — 1 пучок",
      "Оливковое масло — 2 ст. л.",
    ],
  },
  {
    id: 2,
    title: "Домашняя пицца «Маргарита»",
    category: "Выпечка",
    time: 40,
    level: "Средне",
    desc: "Тонкое тесто, сочные томаты, моцарелла и ароматный орегано.",
    img: "images/pizza.jpg",
    ingredients: [
      "Готовое тесто для пиццы — 300 г",
      "Томатный соус — 100 г",
      "Моцарелла — 150 г",
      "Помидоры — 2 шт.",
      "Орегано — по вкусу",
    ],
  },
  {
    id: 3,
    title: "Крем-суп из тыквы",
    category: "Супы",
    time: 35,
    level: "Легко",
    desc: "Бархатистый согревающий суп с нежными сливками и специями.",
    img: "images/soup.jpg",
    ingredients: [
      "Тыква — 500 г",
      "Морковь — 1 шт.",
      "Лук — 1 шт.",
      "Сливки — 100 мл",
      "Овощной бульон — 500 мл",
    ],
  },
  {
    id: 4,
    title: "Свежий салат с авокадо",
    category: "Салаты",
    time: 15,
    level: "Легко",
    desc: "Лёгкий салат с хрустящей зеленью, авокадо и лимонной заправкой.",
    img: "images/salad.jpg",
    ingredients: [
      "Авокадо — 1 шт.",
      "Огурец — 1 шт.",
      "Листья салата — 100 г",
      "Помидоры черри — 8 шт.",
      "Лимон — ½ шт.",
    ],
  },
  {
    id: 5,
    title: "Шоколадный десерт",
    category: "Десерты",
    time: 30,
    level: "Средне",
    desc: "Насыщенный шоколадный вкус и нежная воздушная текстура.",
    img: "images/dessert.jpg",
    ingredients: [
      "Тёмный шоколад — 150 г",
      "Яйца — 2 шт.",
      "Сахар — 70 г",
      "Сливочное масло — 80 г",
      "Мука — 50 г",
    ],
  },
  {
    id: 6,
    title: "Тонкие домашние блины",
    category: "Завтраки",
    time: 20,
    level: "Легко",
    desc: "Румяные, мягкие блины для уютного семейного завтрака.",
    img: "images/pancakes.jpg",
    ingredients: [
      "Молоко — 400 мл",
      "Мука — 200 г",
      "Яйца — 1 шт.",
      "Сахар — 1 ст. л.",
      "Растительное масло — 2 ст. л.",
    ],
  },
];

// Карточка рецепта в каталоге
function card(r) {
  return /* HTML */ `
    <article class="recipe-card reveal">
      <div class="card-image">
        <img src="${r.img}" alt="${r.title}" loading="lazy" />
        <span class="tag">${r.category}</span>
      </div>
      <div class="card-body">
        <h3>${r.title}</h3>
        <p>${r.desc}</p>
        <div class="meta">
          <span>◷ ${r.time} мин.</span>
          <span>♧ ${r.level}</span>
        </div>
        <div class="card-bottom">
          <strong>Проверенный рецепт</strong>
          <a class="text-link" href="dish.html?id=${r.id}">Смотреть рецепт →</a>
        </div>
      </div>
    </article>
  `;
}
document
  .querySelectorAll("[data-year]")
  .forEach((e) => (e.textContent = new Date().getFullYear()));

// Поиск и фильтрация рецептов
const grid = document.querySelector("#recipeGrid");
if (grid) {
  let active = "Все";
  const search = document.querySelector("#recipeSearch");
  function render() {
    const q = search.value.trim().toLowerCase().replaceAll("ё", "е");
    const found = recipes.filter(
      (r) =>
        (active === "Все" || r.category === active) &&
        (r.title + " " + r.desc + " " + r.category + " " + r.ingredients.join(" "))
          .toLowerCase()
          .replaceAll("ё", "е")
          .includes(q),
    );
    grid.innerHTML = found.map(card).join("");
    document.querySelector("#emptyState").style.display = found.length ? "none" : "block";
  }
  render();
  document.querySelectorAll("[data-filter]").forEach((b) =>
    b.addEventListener("click", () => {
      active = b.dataset.filter;
      document
        .querySelectorAll("[data-filter]")
        .forEach((x) => x.classList.toggle("active", x === b));
      render();
    }),
  );
  search.addEventListener("input", render);
}
const detail = document.querySelector("#dishDetail");

// Мобильное меню
const toggle = document.querySelector(".menu-toggle");
if (toggle)
  toggle.addEventListener("click", () =>
    document.querySelector(".navlinks").classList.toggle("open"),
  );

// Форма для идей (деморежим)
const form = document.querySelector("#contactForm");
if (form)
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    document.querySelector("#formMessage").textContent =
      "Спасибо! Ваше сообщение успешно отправлено (демо-режим).";
    form.reset();
  });

// Шаги приготовления для каждого блюда
const instructions = [
  [
    "Нарежьте помидоры кубиками, измельчите чеснок. Отделите листья базилика.",
    "Разогрейте масло на среднем огне. Прогрейте чеснок 30 секунд, добавьте " +
      "помидоры и тушите 10–12 минут до густоты.",
    "Пока готовится соус, сварите пасту по инструкции на упаковке. Сохраните " +
      "полчашки воды от варки.",
    "Перемешайте пасту с соусом на сковороде. Если он слишком густой, добавьте " +
      "немного воды от варки. Снимите с огня и добавьте базилик.",
  ],
  [
    "Разогрейте духовку до 230 °C. Нарежьте помидоры тонкими кружками, промокните " +
      "лишний сок. Порвите моцареллу на кусочки.",
    "Растяните тесто на противне в тонкий круг с бортиком. На каждые две порции " +
      "сделайте одну пиццу.",
    "Распределите соус, оставив края свободными. Разложите помидоры и сыр, посыпьте орегано.",
    "Выпекайте по одной пицце 12–15 минут до румяных краёв и пропечённого дна. " +
      "Дайте постоять пару минут перед нарезкой.",
  ],
  [
    "Очистите тыкву и уберите семена. Нарежьте мякоть кубиками по 2 см, морковь " +
      "тонкими кружками, лук мелко.",
    "В кастрюле потушите лук и морковь с несколькими ложками бульона 5 минут.",
    "Добавьте тыкву и оставшийся бульон. После закипания варите под крышкой около " +
      "20 минут, пока тыква не станет мягкой.",
    "Снимите с плиты. Измельчите погружным блендером до гладкости. Влейте сливки и " +
      "прогрейте на слабом огне, не доводя до кипения.",
  ],
  [
    "Промойте овощи и зелень. Обсушите листья и порвите их в широкую миску.",
    "Разрежьте черри пополам, огурец нарежьте полукружьями.",
    "Удалите косточку авокадо, ложкой отделите мякоть и нарежьте кубиками. " +
      "Сбрызните лимонным соком.",
    "Соедините всё в миске, добавьте оставшийся сок по вкусу. Аккуратно перемешайте " +
      "и сразу подавайте.",
  ],
  [
    "Разогрейте духовку до 180 °C. Застелите небольшую форму пергаментом.",
    "Растопите кусочки шоколада вместе с маслом на водяной бане. Перемешайте и " +
      "остудите до тёплого состояния.",
    "Взбейте яйца с сахаром до светлой пены. Вмешайте шоколад, затем просеянную муку.",
    "Разлейте тесто слоем около 2 см. Выпекайте 15–20 минут. На шпажке должны " +
      "оставаться влажные крошки без жидкого теста. Остудите перед нарезкой.",
  ],
  [
    "Взбейте яйца с сахаром и половиной молока.",
    "Постепенно вмешайте муку венчиком. Разведите оставшимся молоком, добавьте " +
      "почти всё масло, оставив немного для сковороды.",
    "Смажьте горячую сковороду маслом. Налейте немного теста и наклоните сковороду, " +
      "чтобы оно растеклось тонким слоем.",
    "Когда края подрумянятся, а поверхность схватится, переверните блин. Жарьте ещё " +
      "30 секунд. Повторите с оставшимся тестом.",
  ],
];

// Подбор рецептов по продуктам
const names = (r) => r.ingredients.map((x) => x.split(" — ")[0]);
const products = [...new Set(recipes.flatMap(names))].sort((a, b) =>
  a.localeCompare(b, "ru"),
);
const owned = new Set(
  new URLSearchParams(location.search).getAll("have").filter((x) => products.includes(x)),
);
function dishLink(id) {
  const query = new URLSearchParams({ id });
  owned.forEach((x) => query.append("have", x));
  return "dish.html?" + query;
}
const picker = document.createElement("dialog");
picker.id = "pantry";
picker.setAttribute("aria-labelledby", "pantryTitle");
picker.innerHTML = /* HTML */ `
  <div class="bar">
    <span class="eyebrow">Моя кухня</span>
    <button class="chip close" aria-label="Закрыть">✕</button>
  </div>
  <h2 id="pantryTitle">Что есть дома?</h2>
  <p>Отметьте продукты. Сверим состав без учёта количества.</p>
  <div class="chips"></div>
  <div class="bar">
    <strong id="matches" aria-live="polite"></strong>
    <button class="chip reset">Сбросить</button>
  </div>
  <div class="results"></div>
`;
document.body.append(picker);
function match() {
  picker.querySelector(".chips").innerHTML = products
    .map((x) => `<button class="chip" aria-pressed="${owned.has(x)}">${x}</button>`)
    .join("");
  const ranked = recipes
    .map((r) => ({ r, missing: names(r).filter((x) => !owned.has(x)) }))
    .filter((m) => !owned.size || m.missing.length < m.r.ingredients.length)
    .sort((a, b) => a.missing.length - b.missing.length || a.r.time - b.r.time);
  picker.querySelector("#matches").textContent = owned.size
    ? "Подходит блюд: " + ranked.length
    : "Все блюда";
  picker.querySelector(".results").innerHTML = ranked
    .map(
      ({ r, missing }) => /* HTML */ `
        <a class="result" href="${dishLink(r.id)}">
          <img src="${r.img}" alt="" />
          <div>
            <strong>${r.title}</strong>
            <small>
              ${r.time} мин
              ${owned.size
                ? " · " + (missing.length ? "Купить: " + missing.join(", ") : "Всё есть ✓")
                : ""}
            </small>
          </div>
          →
        </a>
      `,
    )
    .join("");
}
picker.onclick = (e) => {
  const b = e.target;
  if (b.closest(".close")) return picker.close();
  if (b.closest(".reset")) owned.clear();
  else if (b.matches("[aria-pressed]")) {
    const x = b.textContent;
    if (owned.has(x)) owned.delete(x);
    else owned.add(x);
  } else return;
  match();
  if (b.hasAttribute("aria-pressed"))
    [...picker.querySelectorAll("[aria-pressed]")]
      .find((t) => t.textContent === b.textContent)
      .focus({ preventScroll: true });
};
document.querySelectorAll(".find-food").forEach(
  (b) =>
    (b.onclick = () => {
      match();
      picker.showModal();
      picker.scrollTop = 0;
    }),
);

// Страница блюда, порции и список покупок
if (detail) {
  const r =
    recipes.find((x) => x.id === Number(new URLSearchParams(location.search).get("id"))) ||
    recipes[0];
  const steps = instructions[r.id - 1];
  detail.innerHTML = /* HTML */ `
    <div class="info-grid">
      <div class="info-image"><img src="${r.img}" alt="${r.title}" /></div>
      <div class="info-copy">
        <span class="eyebrow">${r.category} · ${r.time} мин · ${r.level}</span>
        <h2>${r.title}</h2>
        <p>${r.desc}</p>
        <div class="ingredient-box">
          <div class="bar">
            <strong>Порции</strong>
            <div>
              <button class="chip minus" aria-label="Уменьшить на одну порцию">−</button>
              <output></output>
              <button class="chip plus" aria-label="Добавить одну порцию">+</button>
            </div>
          </div>
          <small>Отметьте, что уже есть дома</small>
          <div class="ingredients"></div>
          <button class="btn buy"></button>
          <textarea readonly hidden aria-label="Список покупок"></textarea>
        </div>
      </div>
    </div>
    <div class="contact-panel cook">
      <span class="eyebrow">Как приготовить</span>
      <h3></h3>
      <progress></progress>
      <p aria-live="polite"></p>
      <div class="bar">
        <button class="chip prev">Назад</button>
        <button class="btn next"></button>
      </div>
    </div>
  `;
  const el = (s) => detail.querySelector(s);
  let factor = 0.5,
    step = 0,
    items;
  function refresh() {
    items = r.ingredients.map((x) =>
      x.replace(
        /( — )(½|\d+)/,
        (_, space, n) =>
          space + String((n === "½" ? 0.5 : Number(n)) * factor).replace(".", ","),
      ),
    );
    el("output").textContent = factor * 2;
    el(".minus").disabled = factor === 0.5;
    el(".plus").disabled = factor === 6;
    el(".ingredients").innerHTML = items
      .map(
        (x, i) => /* HTML */ `
          <label class="ingredient">
            <input type="checkbox" value="${i}" ${owned.has(names(r)[i]) ? "checked" : ""} />
            ${x}
          </label>
        `,
      )
      .join("");
    list();
  }
  function list() {
    const need = items.filter((x, i) => !owned.has(names(r)[i]));
    el(".buy").disabled = !need.length;
    el(".buy").textContent = need.length ? "Список покупок · " + need.length : "Всё есть ✓";
    el("textarea").hidden = true;
    el("textarea").value = need.join("\n");
  }
  el(".ingredients").onchange = (e) => {
    const name = names(r)[e.target.value];
    if (e.target.checked) owned.add(name);
    else owned.delete(name);
    list();
  };
  el(".buy").onclick = () => {
    const box = el("textarea");
    box.hidden = !box.hidden;
    box.rows = items.length + 1;
    if (!box.hidden) box.select();
  };
  el(".minus").onclick = () => {
    factor -= 0.5;
    refresh();
  };
  el(".plus").onclick = () => {
    factor += 0.5;
    refresh();
  };
  function showStep() {
    el(".cook h3").textContent = steps[step]
      ? `Шаг ${step + 1} из ${steps.length}`
      : "Готово!";
    el("progress").max = steps.length;
    el("progress").value = Math.min(step + 1, steps.length);
    el(".cook p").textContent = steps[step] || "Приятного аппетита!";
    el(".prev").disabled = !step;
    el(".next").textContent = ["Дальше →", "Завершить", "Сначала"][
      Math.max(0, step - steps.length + 2)
    ];
  }
  el(".prev").onclick = () => {
    step--;
    showStep();
  };
  el(".next").onclick = () => {
    step = (step + 1) % (steps.length + 1);
    showStep();
  };
  refresh();
  showStep();
}
