const ordersData = require("./data/orders.json");

const orderTotals = require("./orderTotals");
const validOrders = require("./validOrders");
const topCustomer = require("./topCustomer");
const grandRevenue = require("./grandRevenue");
const regionRevenue = require("./revenueByRegion");
const itemPopularity = require("./itemPopularity");

console.log("Order Total (index 0):", orderTotals(0));

console.log("Valid Orders:", validOrders(ordersData.orders));

console.log("Top Customer:", topCustomer(ordersData.orders));

console.log("Grand Revenue:", grandRevenue(ordersData.orders));

console.log("Region Revenue:", regionRevenue(ordersData.orders));

console.log("Item Popularity:", itemPopularity(ordersData.orders));
