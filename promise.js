const cart = ["shoes", "pants", "tshirts"];

// api.createrOrder();
// api.payment();
//callbackhell

// api.createOrder(cart, function () {
//   api.payment(function () {
//     api.orderSummary();
//   });
// });

// const prom = createOrder();
// prom.then(function (oderId) {
//     proccedToPayment();
// });

const apiUrl = "https://api.github.com/users/devarsh2019";
const user = fetch(apiUrl);
console.log(user);
user.then(function (data) {
  console.log(data.status);
});

createOrder(cart, function () {
  payment(function () {
    orderSummary();
  });
});

//promise chaining
createOrder(cart)
  .then(function (orderId) {
    return payment(orderId);
  })
  .then(function (paymentinfo) {
   return showOrderSummary(paymentinfo);
  });
