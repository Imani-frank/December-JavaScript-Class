// Higher Order Functions
let procurements = [
  { id: 1, dealerName: 'James', produceType: 'Beans', tonnageInKgs: 1200, costInUgx: 6000000, procurementDate: new Date() },
  { id: 2, dealerName: 'Sarah', produceType: 'Maize', tonnageInKgs: 900, costInUgx: 4000000, procurementDate: new Date() },
  { id: 3, dealerName: 'James', produceType: 'G-nuts', tonnageInKgs: 1500, costInUgx: 9000000, procurementDate: new Date() },
  { id: 4, dealerName: 'Peter', produceType: 'Soybeans', tonnageInKgs: 1100, costInUgx: 5000000, procurementDate: new Date() },
  { id: 5, dealerName: 'Anna', produceType: 'Cow peas', tonnageInKgs: 2000, costInUgx: 12000000, procurementDate: new Date() },
  { id: 6, dealerName: 'Sarah', produceType: 'Beans', tonnageInKgs: 1300, costInUgx: 6500000, procurementDate: new Date() }
];

let withCostPerKg = procurements.map(p => ({
  ...p,
  costPerKg: p.costInUgx / p.tonnageInKgs
}));

let validProcurements = procurements.filter(p => p.tonnageInKgs >= 1000);
console.log(validProcurements, validProcurements.length);

let totals = procurements.reduce(
  (acc, p) => {
    acc.tonnage += p.tonnageInKgs;
    acc.cost += p.costInUgx;
    return acc;
  },
  { tonnage: 0, cost: 0 }
);

console.log(`Total Tonnage: ${totals.tonnage}`);
console.log(`Total Cost: ${totals.cost}`);



//Sets & Maps
function getUniqueDealers(data) {
  return [...new Set(data.map(p => p.dealerName))];
}

console.log(getUniqueDealers(procurements));

const authorizedRoles = new Set(['Manager', 'Director']);

function isAuthorizedForProcurement(role) {
  return authorizedRoles.has(role);
}

const kglPriceList = new Map([
  ['Beans', 5500],
  ['Grain Maize', 4800],
  ['Cow peas', 6000],
  ['G-nuts', 7200],
  ['Soybeans', 5800]
]);

function calculateSaleTotal(produceName, tonnage) {
  if (!kglPriceList.has(produceName)) return "Price not found";
  return kglPriceList.get(produceName) * tonnage;
}

let prices = [];

for (let [name, price] of kglPriceList) {
  console.log(`Produce: ${name}, Price per Kg: ${price} UgX`);
  prices.push(price);
}

let highestPrice = prices.reduce((max, p) => Math.max(max, p), 0);
console.log("Highest price:", highestPrice);