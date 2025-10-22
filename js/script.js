console.log("hossam");

var allProducts = document.querySelectorAll(".product");
var div = document.querySelector("#content");
var button = document.querySelector("#showPricesBtn");
var totalPrice = 0;
var selected = [];

allProducts.forEach(function (item) {
  item.onclick = function () {
    var name = item.querySelector("h3").textContent;
    var price = Number(item.getAttribute("data-price"));

    if (!selected.includes(name)) {
      selected.push(name);
      totalPrice += price;
      div.innerHTML += name + "<br>";

      item.classList.add("selected");

      if (div.innerHTML !== "") {
        button.style.display = "block";
        button.style.width = "200px";
        button.style.height = "50px";
        button.style.backgroundColor = "red";
        button.style.color = "white";
        button.textContent = "Show price";
      }
    }
  };
});

button.onclick = function () {
  div.innerHTML += `<hr><strong>Total price:</strong> $${totalPrice.toFixed(2)}`;
};
