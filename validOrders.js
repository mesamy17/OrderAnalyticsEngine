const assert = require("assert");
const orders = require("./data/orders.json");
const noOrders = require("./data/noOrders.json");
const allCancelled = require("./data/allCancelled.json");

function validOrders(input) {
  if (input == undefined) {
    return undefined;
  }

  let copy = input;

  let output = copy.filter((copy) => {
    return copy.status != "cancelled" && copy.items.length > 0;
  });
  if (output.length < 1) {
    return ":no valid orders";
  }
  return output;
}

module.exports = validOrders;

// function test(description, actual, expected) {
//   try {
//     assert.deepStrictEqual(actual, expected);
//     console.log("✅", description, actual);
//   } catch (error) {
//     console.log("❌", description, actual);
//   }
// }

// test("should return valid orders", validOrders(orders.orders), [
//   {
//     id: "ORD-1001",
//     customer: "Alice",
//     region: "North",
//     status: "delivered",
//     items: [
//       { name: "Mouse", price: 25, qty: 2 },
//       { name: "Keyboard", price: 75, qty: 1 },
//     ],
//   },
//   {
//     id: "ORD-1002",
//     customer: "Sam",
//     region: "South",
//     status: "shipped",
//     items: [
//       { name: "Monitor", price: 250, qty: 1 },
//       { name: "RAM", price: 200, qty: 2 },
//     ],
//   },
//   {
//     id: "ORD-1004",
//     customer: "Jay",
//     region: "South",
//     status: "pending",
//     items: [{ name: "laptop", price: 50, qty: 2 }],
//   },
// ]);

// test(
//   "should handle when all orders are cancelled",
//   validOrders(allCancelled.allCanceled),
//   ":no valid orders",
// );

// test(
//   "should handle when no orders are placed",
//   validOrders(noOrders.noOrders),
//   ":no valid orders",
// );

// test("should handle undefined input", validOrders(), undefined);

// test("should handle null input", validOrders(null), undefined);
