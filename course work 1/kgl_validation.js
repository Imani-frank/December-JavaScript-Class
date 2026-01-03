//Part A: Variable Declaration and Type Checking
// company name does not change → const
const companyName = "Karibu Groceries LTD";

// minimum tonnage is a fixed business rule → const
const minimumTonnage = 1000;

// operational status is fixed for this session → const
const isOperational = true;

// manager name may change later → let
let managerName;

// closedBranches is intentionally empty → let
let closedBranches = null;

/*
Multi-line comment:
- const is used when a variable should not be reassigned
- let is used when reassignment may happen later
*/

// Type checking
console.log(typeof companyName);      // string
console.log(typeof minimumTonnage);   // number
console.log(typeof isOperational);    // boolean
console.log(typeof managerName);      // undefined
console.log(typeof closedBranches);   // object




//Part B: String Manipulation and Validation
let dealerNameInput = " james BOND ";

// remove spaces and convert to lowercase
let trimmedName = dealerNameInput.trim().toLowerCase();

// convert to title case
let cleanDealerName = trimmedName
  .split(" ")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");

console.log(`Cleaned Dealer Name: ${cleanDealerName}`);

// Validation
if (cleanDealerName.length >= 2 && cleanDealerName !== "") {
  console.log("Valid dealer name");
} else {
  console.log("Invalid dealer name");
}



//Part C: Conditional Logic and Business Rules
let userRole = 'Sales Agent';
let procurementTonnage = 1500;
let produceType = 'Beans';
let costInUgx = '50000';

if (userRole === 'Sales Agent') {
  console.error("Error: Sales agents cannot record procurement.");
} else if (procurementTonnage < 1000) {
  console.log("Invalid tonnage: must be at least 1000kg.");
} else if (Number(costInUgx) < 10000) {
  console.log("Invalid cost: must be at least 5 digits.");
} else {
  console.log("All procurement rules passed.");
}

// Logical AND check
const isValidProcurement =
  procurementTonnage >= 1000 && Number(costInUgx) >= 10000;

console.log(
  isValidProcurement
    ? "Procurement record valid"
    : "Procurement record invalid"
);




//Part D: Arrays & Produce Management
let kglProduce = ['Beans', 'Grain Maize', 'Cow peas', 'G-nuts', 'Soybeans'];

kglProduce.push("Green Peas");
kglProduce.shift();

console.log("Has G-nuts:", kglProduce.includes("G-nuts"));
console.log("Final Produce Array:", kglProduce);
console.log("Length:", kglProduce.length);

let branch2Produce = ['Maize', 'Beans'];
let allProduce = kglProduce.concat(branch2Produce);

console.log("All Produce:", allProduce);

