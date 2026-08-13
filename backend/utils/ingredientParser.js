const KNOWN_UNITS = [
  // Metric
  "g", "kg", "ml", "l",
  
  // Cups
  "cup",

  // Spoons
  "tbsp", "tsp",

  // Individuals
  "clove", "stick", "can", "handful", "pinch", "dash", 
  "splash", "pack", "block", "portion", "nest", "bunch", "sprig",
  "slice", "sheet", "thumb"
];

const pluralToSingular = {
  "cloves": "clove",
  "sticks": "stick",
  "cans": "can",
  "handfuls": "handful",
  "cups": "cup",
  "tablespoons": "tbsp",
  "tbsps": "tbsp",
  "teaspoons": "tsp",
  "tsps": "tsp",
  "grams": "g",
  "kilograms": "kg",
  "millilitres": "ml",
};

function normalizeUnit(unitString) {
  const lower = unitString.toLowerCase();
  
  // Check if plural → convert to singular
  if (pluralToSingular[lower]) {
    return pluralToSingular[lower];
  }
  
  return lower;
};

function parseQuantity(quantityString) {

    if (quantityString.includes("/")) {
        const [numerator, denominator] = quantityString.split("/").map(Number);
        return numerator / denominator;
    } else {
        return Number(quantityString);
    };
};


const parseIngredient = (ingredientString) => {

    // Check for brackets and return if found
    if(ingredientString.includes("(")){
        return{
            quantity: null,
            unit: null,
            name: ingredientString
        };
    };

    // Split ingredient string into parts
    const parts = ingredientString.trim().split(" ");

    // Check length to see if there is a potential unit
    if (parts.length < 2) {
        return {
            quantity: null,
            unit: null,
            name: ingredientString
        };
    };

    // Extract and parse quantity
    const quantity = parseQuantity(parts[0]);

    // Check quanity is actually a number
    if (Number.isNaN(quantity) || quantity === 0) {
        return {
            quantity: null,
            unit: null,
            name: ingredientString
        };
    };

    // Check if 2nd word is a valid unit
    const potentialUnit = normalizeUnit(parts[1]);

    let unit = null;
    if(KNOWN_UNITS.includes(potentialUnit)) {
        unit = potentialUnit;
    } else {
        return {
            quantity: null,
            unit: null,
            name: ingredientString
        };
    };

    // Extract name
    const name = parts.slice(2).join(" ");

    // Returned parsed ingredients in correct structure
    return {
        quantity,
        unit,
        name,
    };
};

module.exports = { parseIngredient };