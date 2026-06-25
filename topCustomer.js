const assert = require("assert");
const orders = require("./data/orders.json");
const noOrders = require("./data/noOrders.json");
const allCancelled = require("./data/allCancelled.json");

function topCustomer(input) {
  if (input == undefined) {
    return undefined;
  }

  let copy = input;

  let valid = copy.filter((copy) => {
    return copy.status != "cancelled" && copy.items.length > 0;
  });

  if (valid.length == 0) {
    return null;
  }

  let bestCustomer = null;
  let maxSpent = 0;

  valid.reduce((acc, order) => {
    let orderTotal = order.items.reduce((sum, item) => {
      return sum + item.price * item.qty;
    }, 0);

    acc[order.customer] = (acc[order.customer] || 0) + orderTotal;

    if (
      acc[order.customer] > maxSpent ||
      (acc[order.customer] == maxSpent &&
        (bestCustomer == null || order.customer < bestCustomer))
    ) {
      maxSpent = acc[order.customer];
      bestCustomer = order.customer;
    }

    return acc;
  }, {});

  return { bestCustomer, maxSpent };
}

module.exports = topCustomer;

// function test(description, actual, expected) {
//   try {
//     assert.deepStrictEqual(actual, expected);
//     console.log("✅", description, actual);
//   } catch (error) {
//     console.log("❌", description, actual);
//   }
// }

// test(
//   "should return the best customer and his spent value",
//   topCustomer(orders.orders),
//   {
//     bestCustomer: "Sam",
//     maxSpent: 650,
//   },
// );

// test(
//   "should return null all orders are cancelled",
//   topCustomer(allCancelled.allCanceled),
//   null,
// );

// test(
//   "should return null when no orders are placed",
//   topCustomer(noOrders.noOrders),
//   null,
// );

// test("should handle undefined input ", topCustomer(undefined), undefined);

// test("should handle null input", topCustomer(null), undefined);
