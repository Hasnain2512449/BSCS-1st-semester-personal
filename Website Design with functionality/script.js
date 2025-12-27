// --- 🛒 CART STATE (Data Storage) ---
// We keep track of these numbers in the background so the website "remembers" your order.
let count = 0; // The total number of items currently in your cart
let total = 0; // The total price (PKR) of all items combined

/**
 * ADDS ITEMS: This runs when you click any "Add to Cart" button.
 * It updates the data, refreshes the screen, and alerts the user.
 */
function addToCart(name, price) {
    count++;        // Increase item count by 1
    total += price; // Add the item's price to our total balance
    
    updateDisplay(); // Trigger the function to show new numbers on the Navbar
    showNotification(name + " added to cart! 🥯"); // Launch the small pop-up message
}

/**
 * REFRESH UI: This looks for the text inside your Navbar and 
 * swaps the old numbers with the new ones.
 */
function updateDisplay() {
    // Finds the <b> tag for count and updates the number
    document.getElementById("cartCount").innerText = count;
    // Finds the <span> tag for price and updates the total PKR
    document.getElementById("totalPrice").innerText = total;
}

// --- 🖼️ MODAL LOGIC (The Custom Pop-up Window) ---

/**
 * SHOW MODAL: This makes the hidden <div> on your HTML visible.
 * It fills the window with the specific Title, Message, and Emoji needed.
 */
function openModal(title, message, icon) {
    const modal = document.getElementById("customModal");
    
    // Inject the specific text and emoji into the modal's HTML tags
    document.getElementById("modalTitle").innerText = title;
    document.getElementById("modalMessage").innerText = message;
    document.querySelector(".modal-icon").innerText = icon;

    // Add the CSS class "active" which changes 'display: none' to 'display: flex'
    modal.classList.add("active");
}

/**
 * HIDE MODAL: Removes the "active" class to hide the window again.
 * Triggered by the "Close" button inside the modal.
 */
function closeModal() {
    document.getElementById("customModal").classList.remove("active");
}

// --- 🔘 BUTTON ACTIONS (Checkout & Buy Now) ---

/**
 * BUY NOW: Used for immediate purchases of a single specific item.
 */
function buyNow(name, price) {
    openModal(
        "Direct Purchase", 
        "You are proceeding to buy " + name + " for PKR " + price + ". Our delivery partner will contact you shortly!", 
        "🛍️"
    );
}

/**
 * CHECKOUT: Validates if the user has items and finishes the transaction.
 */
function checkout() {
    // Validation: If cart is empty, show a sad/funny reminder
    if (count === 0) {
        openModal(
            "Empty Cart", 
            "Leaving without buying something? So Rude :( . Please add some treats first!", 
            "😢"
        );
    } 
    // If cart has items, show success and reset everything
    else {
        openModal(
            "Order Success", 
            "Thanks for trusting us with your taste! Your final bill is PKR " + total + ". Your order is being baked with love.", 
            "✨"
        );
        
        // RESET: Clear the data back to zero after a successful order
        count = 0; 
        total = 0;
        updateDisplay(); // Update the screen to show 0 items again
    }
}

// --- 🌓 THEME & NOTIFICATIONS ---

/**
 * THEME TOGGLE: Switches the website between Day and Night mode.
 */
function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById("themeBtn");

    // We check the <body> tag's class and swap it
    if (body.classList.contains("light-theme")) {
        body.classList.replace("light-theme", "dark-theme");
        btn.innerText = "☀️ Light Mode"; // Update button text for Dark Mode
    } else {
        body.classList.replace("dark-theme", "light-theme");
        btn.innerText = "🌙 Dark Mode"; // Update button text for Light Mode
    }
}

/**
 * TOAST NOTIFICATION: The small sliding bar that appears when adding items.
 */
function showNotification(message) {
    // 1. Create a brand new <div> element in memory
    const toast = document.createElement("div");
    toast.className = "toast"; // Give it the CSS styling for toasts
    toast.innerText = message; // Put the "Item Added" text inside it
    
    // 2. Attach it to the bottom of the HTML <body>
    document.body.appendChild(toast);

    // 3. Trigger the "show" class to make it slide up (CSS animation)
    setTimeout(() => { 
        toast.classList.add("show"); 
    }, 10); 

    // 4. Wait 3 seconds, then slide it back down
    setTimeout(() => {
        toast.classList.remove("show");
        
        // 5. Cleanup: Delete the element entirely after it hides to save memory
        setTimeout(() => { 
            toast.remove(); 
        }, 400); 
    }, 3000);
}