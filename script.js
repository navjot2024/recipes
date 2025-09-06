const app = document.getElementById("app");

const nav = document.createElement("nav");
nav.className = "navbar navbar-expand-lg navbar-dark bg-primary";
const navContainer = document.createElement("div");
navContainer.className = "container";
const navBrand = document.createElement("a");
navBrand.className = "navbar-brand";
navBrand.textContent = "RECIPE VAULT";
navContainer.appendChild(navBrand);
nav.appendChild(navContainer);
app.appendChild(nav);

const aboutSection = document.createElement("div");
aboutSection.className = "flexbox-about";

const aboutText = document.createElement("div");
aboutText.className = "about-text";
aboutText.innerText = "EXPLORE A COLLECTION OF DELICIOUS AND EASY-TO-MAKE RECIPES!";
const aboutImg = document.createElement("img");
aboutImg.src = "A woman holding a tray of food with a chefs hat on it _ Premium AI-generated vector.jpeg";
aboutImg.alt = "Chef Avatar";
aboutImg.className = "rounded";
aboutImg.style.width = "120px";
aboutImg.style.height = "120px";

aboutSection.appendChild(aboutText);
aboutSection.appendChild(aboutImg);
app.appendChild(aboutSection);

const grid = document.createElement("div");
grid.className = "recipe-grid";
app.appendChild(grid);

const recipes = [
  {
    title: "Tomato Soup",
    desc: "Warm and comforting soup perfect for winter.",
    img: "Creamy Roasted Tomato Soup.jpeg",
    info: "Boil tomatoes with spices, blend, and simmer. Serve hot with croutons."
  },
  {
    title: "Mango Smoothie",
    desc: "Chilled tropical delight loaded with vitamins.",
    img: "Korean Fresh Mango Milk Drink.jpeg",
    info: "Blend mangoes with milk/yogurt and ice. Serve cold."
  },
  {
    title: "Stir-fried Noodles",
    desc: "Quick dinner noodles with veggies and soy sauce.",
    img: "15-Minute Chicken Stir Fry Noodles.jpeg",
    info: "Boil noodles, stir fry veggies, toss all with sauce."
  },
  {
    title: "Garlic Bread",
    desc: "Cheesy and crispy garlic-infused bread slices.",
    img: "3-Cheese Garlic Bread.jpeg",
    info: "Spread garlic butter on bread, toast till golden."
  },
  {
    title: "Pizza",
    desc: "Crispy base topped with cheese and toppings.",
    img: "_ (19).jpeg",
    info: "Bake dough with sauce, cheese, toppings until golden."
  },
  {
    title: "American Salad",
    desc: "A fresh mix of veggies and creamy dressing.",
    img: "Cajun Shrimp Cobb Salad.jpeg",
    info: "Toss lettuce, tomato, cucumber with ranch or vinaigrette."
  },
];

recipes.forEach(recipe => {
  const card = document.createElement("div");
  card.className = "card";

  const image = document.createElement("img");
  image.src = recipe.img;
  image.className = "card-img-top";
  image.alt = recipe.title;

  const cardBody = document.createElement("div");
  cardBody.className = "card-body";

  const title = document.createElement("h5");
  title.className = "card-title";
  title.textContent = recipe.title;

  const text = document.createElement("p");
  text.className = "card-text";
  text.textContent = recipe.desc;

  const viewBtn = document.createElement("button");
  viewBtn.className = "btn btn-outline-primary";
  viewBtn.textContent = "View Recipe";

  // Modal functionality
  viewBtn.addEventListener("click", () => {
    document.getElementById("recipeModalLabel").innerText = recipe.title;
    document.getElementById("modalImage").src = recipe.img;
    document.getElementById("modalImage").alt = recipe.title;
    document.getElementById("modalDesc").innerText = recipe.info;

    const modal = new bootstrap.Modal(document.getElementById("recipeModal"));
    modal.show();
  });

  cardBody.appendChild(title);
  cardBody.appendChild(text);
  cardBody.appendChild(viewBtn);
  card.appendChild(image);
  card.appendChild(cardBody);
  grid.appendChild(card);
});
