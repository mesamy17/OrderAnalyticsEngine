const orders = require("./data/orders.json");
const noOrders = require("./data/noOrders.json");
const allCancelled = require("./data/allCancelled.json");

function grandRevenue(input) {
  if (input == undefined) {
    return undefined;
  }

  let order = input;

  let valid = order.filter((copy) => {
    return copy.status != "cancelled" && copy.items.length > 0;
  });

  let total = valid.reduce((grandTotal, order) => {
    let orderTotal = order.items.reduce((sum, item) => {
      return sum + item.price * item.qty;
    }, 0);

    return grandTotal + orderTotal;
  }, 0);

  return total;
}

module.exports = grandRevenue;

// function test(description, actual, expected) {
//   let result = "❌";
//   if (actual == expected) {
//     result = "✅";
//   }
//   console.log(result, description, actual, expected);
// }

// test(
//   "should return the overall revenue of valid orders",
//   grandRevenue(orders.orders),
//   875,
// );

// test(
//   "should return the revenue when all orders are cancelled",
//   grandRevenue(allCancelled.allCanceled),
//   0,
// );

// test(
//   "should return the revenue when no orders placed",
//   grandRevenue(noOrders.noOrders),
//   0,
// );

// test("should handle undefined input", grandRevenue(undefined));

// test("should handle null input", grandRevenue(null), undefined);
