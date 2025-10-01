let money = 0;

const moneyDisplay = document.getElementById('money');
const sellBtn = document.getElementById('sell-btn');
const expandBtn = document.getElementById('expand-btn');

sellBtn.addEventListener('click', () => {
  const earnings = Math.floor(Math.random() * 50) + 10;
  money += earnings;
  updateMoney();
});

expandBtn.addEventListener('click', () => {
  if (money >= 100) {
    money -= 100;
    alert("You expanded your empire!");
    updateMoney();
  } else {
    alert("Not enough money to expand!");
  }
});

function updateMoney() {
  moneyDisplay.textContent = `Money: $${money}`;
}
