const meals = [
  { id: 1, name: "Chicken rice bowl", description: "Rice, grilled chicken, and fresh vegetables.", price: 180, emoji: "🍚" },
  { id: 2, name: "Vegetable pasta", description: "Pasta with tomato sauce and seasonal vegetables.", price: 140, emoji: "🍝" },
  { id: 3, name: "Beef sandwich", description: "Toasted sandwich with beef and salad.", price: 160, emoji: "🥪" },
  { id: 4, name: "Fresh fruit cup", description: "A mix of fresh seasonal fruit.", price: 70, emoji: "🍉" }
];
const basket = new Map();
const menu = document.querySelector("#menu");
const basketItems = document.querySelector("#basket-items");
const totalElement = document.querySelector("#total");
const countElement = document.querySelector("#basket-count");
const confirmButton = document.querySelector("#confirm-button");
const message = document.querySelector("#message");

function renderMenu() {
  menu.innerHTML = meals.map(meal => `
    <article class="meal">
      <div class="emoji" aria-hidden="true">${meal.emoji}</div>
      <h3>${meal.name}</h3>
      <p>${meal.description}</p>
      <div class="meal-bottom">
        <strong>ETB ${meal.price.toFixed(2)}</strong>
        <button class="add" data-add="${meal.id}">Add to basket</button>
      </div>
    </article>`).join("");
}
function renderBasket() {
  const entries = [...basket.entries()];
  const count = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
  const total = entries.reduce((sum, [id, quantity]) => {
    const meal = meals.find(item => item.id === id);
    return sum + meal.price * quantity;
  }, 0);
  countElement.textContent = count;
  totalElement.textContent = `ETB ${total.toFixed(2)}`;
  confirmButton.disabled = count === 0;
  basketItems.innerHTML = entries.length ? entries.map(([id, quantity]) => {
    const meal = meals.find(item => item.id === id);
    return `<div class="basket-line"><span>${meal.name} × ${quantity}</span>
      <span>ETB ${(meal.price * quantity).toFixed(2)}
      <button data-remove="${id}" aria-label="Remove one ${meal.name}">−</button>
      <button data-add="${id}" aria-label="Add one ${meal.name}">+</button></span></div>`;
  }).join("") : '<p class="empty">Your basket is empty.</p>';
}
document.addEventListener("click", event => {
  const addId = Number(event.target.dataset.add);
  const removeId = Number(event.target.dataset.remove);
  if (addId) basket.set(addId, (basket.get(addId) || 0) + 1);
  if (removeId) {
    const next = (basket.get(removeId) || 0) - 1;
    if (next <= 0) basket.delete(removeId);
    else basket.set(removeId, next);
  }
  if (addId || removeId) { message.textContent = ""; renderBasket(); }
});
confirmButton.addEventListener("click", () => {
  const lines = [...basket.entries()].map(([id, quantity]) => {
    const meal = meals.find(item => item.id === id);
    return `${meal.name} × ${quantity}`;
  });
  message.textContent = `Order summary prepared: ${lines.join(", ")}. This demo does not submit a real order.`;
});
renderMenu();
renderBasket();
