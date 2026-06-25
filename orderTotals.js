const assert = require("assert");
const data = require("./data/orders.json");

function orderTotals(input) {
  if (input > data.orders.length || input < 0 || input == undefined) {
    return undefined;
  }

  let order = data.orders[input];

  let total = order.items.reduce((sum, item) => {
    return sum + item.price * item.qty;
  }, 0);

  return { total };
}

module.exports = orderTotals;

// function test(description, actual, expected) {
//   try {
//     assert.deepStrictEqual(actual, expected);
//     console.log("✅", description, actual, expected);
//   } catch (error) {
//     console.log("❌", description, actual, expected);
//   }
// }

// test("should calculate correct total for an order index 0", orderTotals(0), {
//   total: 125,
// });

// test(
//   "should calculate correct total for an defined positive order index",
//   orderTotals(2),
//   {
//     total: 50,
//   },
// );

// test("should handle invalid order index ", orderTotals(20), undefined);

// test("should handle negative order index ", orderTotals(-20), undefined);

// test("should handle undefined order index", orderTotals(undefined), undefined);

// test("should handle null order index", orderTotals(null), undefined);
