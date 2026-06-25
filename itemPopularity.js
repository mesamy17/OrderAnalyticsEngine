const assert = require("assert");
const orders = require("./data/orders.json");
const noOrders = require("./data/noOrders.json");
const allCancelled = require("./data/allCancelled.json");

function itemPopularity(input) {
  if (input == undefined) {
    return undefined;
  }

  let copy = input;

  let valid = copy.filter((copy) => {
    return copy.status != "cancelled" && copy.items.length > 0;
  });

  let products = valid.reduce((acc, copy) => {
    copy.items.forEach((item) => {
      let existing = acc.find((product) => {
        return product.name == item.name;
      });

      if (existing) {
        existing.totalQty += item.qty;
      } else {
        acc.push({
          name: item.name,
          totalQty: item.qty,
        });
      }
    });

    return acc;
  }, []);

  let sorted = products.sort((a, b) => {
    return b.totalQty - a.totalQty;
  });

  if (sorted.length < 1) {
    return ":no sale";
  }

  return sorted;
}

module.exports = itemPopularity;

// function test(description, actual, expected) {
//   try {
//     assert.deepStrictEqual(actual, expected);
//     console.log("✅", description, actual);
//   } catch (error) {
//     console.log("❌", description, actual);
//   }
// }

// test(
//   "should return popular items in decending order",
//   itemPopularity(orders.orders),
//   [
//     { name: "Mouse", totalQty: 2 },
//     { name: "RAM", totalQty: 2 },
//     { name: "laptop", totalQty: 2 },
//     { name: "Keyboard", totalQty: 1 },
//     { name: "Monitor", totalQty: 1 },
//   ],
// );

// test(
//   "should handle when all orders are cancelled",
//   itemPopularity(allCancelled.allCanceled),
//   ":no sale",
// );

// test(
//   "should handle when no orders placed",
//   itemPopularity(noOrders.noOrders),
//   ":no sale",
// );

// test("should handle undefined input", itemPopularity(undefined), undefined);

// test("should handle null input", itemPopularity(null), undefined);
