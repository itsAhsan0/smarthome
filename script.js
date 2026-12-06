// Q2: JSON Object Creation
const storeData = {
    "storeName": "SmartHome Appliances",
    "location": "Lahore",
    "activePromos": true
};

// Q2: Array Creation
let promoCodes = ["save10", "welcome20", "winter50", "mega100"];

// Q1: User-defined function & Q3: DOM Manipulation
function generatePromo() {
    let randomIndex = Math.floor(Math.random() * promoCodes.length);
    let selectedPromo = promoCodes[randomIndex];
    let finalCode = selectedPromo.toUpperCase();
    
    let display = document.getElementById("promoDisplay");
    display.style.display = "inline-block";
    display.innerHTML = "Discount Code: <strong>" + finalCode + "</strong>";
}

// Q1 & Q4: Form Validation with if-else
function validateForm(event) {
    let name = document.getElementById("fullname").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let isValid = true;
    let errorMsg = "";

    // Q1: if-else decision
    if (name.trim() === "") {
        errorMsg += "- Full Name is required.\n";
        isValid = false;
    }

    if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        errorMsg += "- Please enter a valid Email format.\n";
        isValid = false;
    }

    if (password.length < 6) {
        errorMsg += "- Password must be at least 6 characters long.\n";
        isValid = false;
    }

    // Q4: Prevent submission if invalid data
    if (!isValid) {
        alert("Form Validation Failed:\n" + errorMsg);
        event.preventDefault(); 
    } else {
        alert("Registration Successful! Welcome to " + storeData.storeName);
    }
}

// Q5: jQuery Effects and Events
$(document).ready(function() {
    
    // Effect 1: FadeIn on load
    $(".custom-card").hide().fadeIn(1500);

    // Q3 & Q5: Event handling (Click) & Effect 2 (SlideToggle)
    $("#faqBtn").click(function() {
        $("#faqContent").slideToggle("slow");
    });

    // Effect 3: Animate
    $("h1").mouseenter(function() {
        $(this).animate({ opacity: 0.7 }, 300);
    }).mouseleave(function() {
        $(this).animate({ opacity: 1 }, 300);
    });

    // Attach form validation event
    let regForm = document.getElementById("regForm");
    if(regForm) {
        regForm.addEventListener("submit", validateForm);
    }
});