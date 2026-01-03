// Coursework 2: KGL Inventory Processing System
function calculateProcurementCost(tonnageInKg, pricePerKg) {
  if (
    typeof tonnageInKg !== "number" ||
    typeof pricePerKg !== "number" ||
    tonnageInKg < 0 ||
    pricePerKg < 0
  ) {
    return "Invalid input";
  }
  return tonnageInKg * pricePerKg;
}

function checkUserAuthorization(role) {
  switch (role) {
    case 'Manager':
      return "procurement_and_sales";
    case 'Sales Agent':
      return "sales_only";
    case 'Director':
      return "view_aggregations";
    default:
      return "unauthorized";
  }
}


// Part B: Objects & Sales Records
function createSalesRecord(produceName, tonnage, buyerName, amountPaid) {
  return {
    id: Math.floor(Math.random() * 9000) + 1000,
    produceName,
    tonnageInKgs: tonnage,
    buyerName,
    amountPaid,
    saleDate: new Date(),
    isCreditSale: false
  };
}

let sale = createSalesRecord('Beans', 1200, 'John Doe', 600000);

sale.branch = "Maganjo";
sale.isCreditSale = true;
sale['dueDate'] = new Date();

console.log(Object.keys(sale));

for (let key in sale) {
  console.log(`Property: ${key}, Value: ${sale[key]}`);
}


// Part C: Loops & Data Processing
let weeklyTonnage = [1200, 1500, 980, 2000, 1100, 1800, 1300];

let total = 0;
for (let i = 0; i < weeklyTonnage.length; i++) {
  total += weeklyTonnage[i];
}

let average = total / weeklyTonnage.length;

console.log(`Total Tonnage: ${total}`);
console.log(`Average Daily Tonnage: ${average}`);


let salesRecords = [
  createSalesRecord('Beans', 1000, 'A', 500000),
  createSalesRecord('Maize', 800, 'B', 300000),
  createSalesRecord('G-nuts', 1200, 'C', 700000),
  createSalesRecord('Soybeans', 900, 'D', 400000),
  createSalesRecord('Cow peas', 1500, 'E', 900000)
];

salesRecords[1].isCreditSale = true;
salesRecords[3].isCreditSale = true;

let creditCount = 0;

for (let record of salesRecords) {
  if (!record.isCreditSale) continue;
  creditCount++;
}

console.log(`Total credit sales: ${creditCount}`);


let inventory = [
  { name: 'Beans', tonnage: 500 },
  { name: 'Maize', tonnage: 0 },
  { name: 'G-nuts', tonnage: 300 }
];

for (let item of inventory) {
  if (item.tonnage === 0) {
    console.log(`Manager Alert: ${item.name} is out of stock`);
    break;
  }
}


