/*-------------------------- 
  Constants
  --------------------------*/
// Store catalog items and prices in parallel arrays
const Item = ['chair', 'recliner', 'table', 'umbrella'];
const Price = [25.50, 37.75, 49.95, 24.89];

// Shipping zones and their associated state abbreviations
const Zone = [
    {zone:1, states:['CT', 'ME', 'MA', 'NH', 'NJ', 'NY', 'RI', 'VT']},
    {zone:2, states:['DE', 'DC', 'IN', 'KY', 'MD', 'NC', 'OH', 'PA', 'SC', 'VA', 'WV']},
    {zone:3, states:['AL', 'FL', 'GA', 'IL', 'IA', 'KS', 'MI', 'MN', 'MO', 'TN', 'TX', 'WI']},
    {zone:4, states:['AR', 'CA', 'CO', 'LA', 'MS', 'NE', 'ND', 'OK', 'SD']},
    {zone:5, states:['AZ', 'ID', 'MT', 'NV', 'NM', 'OR', 'UT', 'WA', 'WY']},
    {zone:6, states:['AK', 'HI']}
]

/*-------------------------- 
  Script
  --------------------------*/
// Display catalog on page load
function showCatalog() {
    let html = '';

    html = `
        <tr>
            <th>Item</th>
            <th>Price</th>
        </tr>
        `;

    // Build table rows for each catalog item
    for (let i = 0; i < Item.length; i++) {
        // Capitalize item
        const Display = Item[i].charAt(0).toUpperCase() + Item[i].slice(1);

        html += `
            <tr>
                <td>${Display}</td>
                <td>${currency(Price[i])}</td>
            </tr>
        `;
    }

    document.getElementById("catalog").innerHTML = html;
}

// Determine shipping cost by state
function calculateShipping(state) {
    // Find the zone object that contains the state
    const StateZone = Zone.find(it => it.states.includes(state));

    // If no zone found, return undefined
    if (StateZone === undefined) {
        return StateZone;
    }

    // Use swtich to return shipping cost based on zone number
    switch (StateZone.zone) {
        case 1: 
            return 0;

        case 2:
            return 20;

        case 3:
            return 30;

        case 4:
            return 35;

        case 5:
            return 45;

        case 6:
            return 50;

        default:
            return undefined;
    }
}

// Format number as currency
function currency(n) {
    return Intl.NumberFormat("en-US", {style: "currency", currency: "USD"}).format(n);
}

// Main purchase workflow
function makePurchase() {
    // Local variables for transaction
    let item = '';
    let continueShopping = '';
    let state = '';
    let html = '';
    let summary = '';
    let quantity = 0;
    let itemTotal = 0;
    let shippingRate = 0;
    let shippingAmount = 0;
    let subTotal = 0;
    let taxAmount = 0;
    let items = [];
    let quantities = [];
    let hasFreeShipping = false;

    // Constants used inside this function
    const Pad = (label, amount) => label.padEnd(32, ' ') + amount.toString().padStart(12, ' ');
    const Tax = 0.15;
    
    // Item selection loop
    do {
        // Ask for item
        item = prompt('What item would you like to buy today: Chair, Recliner, Table or Umbrella?');

        // Validate item input
        if (item === null || item.trim() === '' || !Item.includes(item.toLowerCase())) {
            prompt('Invalid item. Please click \'Make a Purchase\' again and enter Chair, Recliner, Table, or' + 
                ' Umbrella.');
            return;
        }

        // Ask for quantity
        quantity = Number(prompt(`How many ${item.toLowerCase()} would you like to buy?`));

        // Validate quantity
        if (isNaN(quantity) || quantity <= 0) {
            prompt('Invalid quantity. Please click \'Make a Purchase\' again and enter a number greater than zero.');
            return;
        }

        // Ask if user want to continue shopping
        continueShopping = prompt('Continue shopping? y/n');

        // Validate continue shopping input (case-insensitive)
        if (continueShopping == null 
            || continueShopping.trim() === '' 
            || (continueShopping.toLowerCase() !== 'n' && continueShopping.toLowerCase() !== 'y')) {
            prompt('Invalid response. Please click \'Make a Purchase\' again and enter \'y\' or \'n\'.');
            return;
        }

        // Store item + quantity in parallel arrays
        items.push(item.toLowerCase());
        quantities.push(quantity);
    } while (continueShopping === 'y');

    // Ask for State
    state = prompt('Please enter the two letter state abbreviation.');

    // Validate state input
    if (state === null || state.trim() === '' || state.length != 2) {
        prompt('Invalid state abbreviation. Please click \'Make a Purchase\' again and enter a valid two letter state' + 
            ' abbreviation.');
        return;
    }

    // Determine shipping rate
    shippingRate = calculateShipping(state.toUpperCase());
    if (shippingRate === undefined) {
        prompt('Shipping unavailable for that state. Please click \'Make a Purchase\' again and enter a valid U.S. ' + 
            ' state abbreviation.');
        return;
    }

    // Build invoice table
    html = `
        <tr>
            <th>Item</th>
            <th>Quantity</th>
            <th>Unit Price</th>
            <th>Price</th>
        </tr>
    `;

    // Build rows for purchased items
    for (let i = 0; i < items.length; i++) {
        const Position = Item.indexOf(items[i]);
        const UnitPrice = Price[Position];
        const LineTotal = UnitPrice * quantities[i];
        const Display = items[i].charAt(0).toUpperCase() + items[i].slice(1);

        itemTotal += LineTotal;

        html += `
            <tr>
                <td>${Display}</td>
                <td>${quantities[i]}</td>
                <td>${currency(UnitPrice)}</td>
                <td>${currency(LineTotal)}</td>
            </tr>
        `;
    }

    // Calculate totals
    hasFreeShipping = itemTotal > 100;
    shippingAmount = hasFreeShipping ? 0 : shippingRate;
    subTotal = itemTotal + shippingAmount;
    taxAmount = itemTotal * Tax;

    // Build summary text block
    summary = `
        ${Pad('Item Total:', currency(itemTotal))}
        ${Pad(`Shipping to ${state.toUpperCase()}:`, currency(shippingAmount))}
        ${Pad('Subtotal:', currency(subTotal))}
        ${Pad('Tax:', currency(taxAmount))}
        ${Pad('Invoice Total:', currency(subTotal + taxAmount))}
    `;

    // Display invoice
    document.getElementById("itemsBought").innerHTML = html;
    document.getElementById('transaction').textContent = summary;
    document.getElementById("purchaseBtn").disabled = true;

    document.getElementById('invoice').hidden = false;
}

// Rest page to initial state
function resetPage() {
    document.getElementById('itemsBought').innerHTML = '';
    document.getElementById('transaction').textContent = '';
    document.getElementById('purchaseBtn').disabled = false;
    
    document.getElementById('invoice').hidden = true;
}

// Initialize page on load
window.onload = function () {
    showCatalog();

    document.getElementById('purchaseBtn').addEventListener('click', makePurchase);
    document.getElementById('againBtn').addEventListener('click', resetPage)
};
