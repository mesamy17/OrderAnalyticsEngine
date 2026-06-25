const assert = require("assert");
const orders = require("./data/orders.json");
const noOrders = require("./data/noOrders.json");
const allCancelled = require("./data/allCancelled.json");

function regionRevenue(input) {
  if (input == undefined) {
    return undefined;
  }
  let order = input;

  let validNorth = order.filter((copy) => {
    return (
      copy.status != "cancelled" &&
      copy.items.length > 0 &&
      copy.region == "North"
    );
  });

  let northRegionTotal = validNorth.reduce((grandTotal, order) => {
    let orderTotal = order.items.reduce((sum, item) => {
      return sum + item.price * item.qty;
    }, 0);

    return grandTotal + orderTotal;
  }, 0);

  let validSouth = order.filter((copy) => {
    return (
      copy.status != "cancelled" &&
      copy.items.length > 0 &&
      copy.region == "South"
    );
  });

  let southRegionTotal = validSouth.reduce((grandTotal, order) => {
    let orderTotal = order.items.reduce((sum, item) => {
      return sum + item.price * item.qty;
    }, 0);

    return grandTotal + orderTotal;
  }, 0);

  return { northRegionTotal, southRegionTotal };
}

module.exports = regionRevenue;

// function test(description, actual, expected) {
//   try {
//     assert.deepStrictEqual(actual, expected);
//     console.log("✅", description, actual);
//   } catch (error) {
//     console.log("❌", description, actual);
//   }
// }

// test(
//   "should return overall revenue split in north and south region for valid orders",
//   regionRevenue(orders.orders),
//   { northRegionTotal: 125, southRegionTotal: 750 },
// );

// test(
//   "should handle when all orders are cancelled",
//   regionRevenue(allCancelled.allCanceled),
//   {
//     northRegionTotal: 0,
//     southRegionTotal: 0,
//   },
// );

// test(
//   "should handle when no orders are placed",
//   regionRevenue(noOrders.noOrders),
//   {
//     northRegionTotal: 0,
//     southRegionTotal: 0,
//   },
// );

// test("should handle undefined input", regionRevenue(), undefined);

// test("should handle null input", regionRevenue(null), undefined);
