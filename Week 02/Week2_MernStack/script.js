// ===============================
// Welcome Button Feature
// ===============================

function showMessage(){

    alert("Welcome to My Portfolio Website");
}



// ===============================
// Dark / Light Mode Feature
// ===============================

// ===============================
// Dark / Light Mode Feature
// ===============================

let themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function(){

    // Toggle class on body
    document.body.classList.toggle("dark-mode");

    // Change button text
    if(document.body.classList.contains("dark-mode")){

        themeButton.innerText = "Light Mode";

    }else{

        themeButton.innerText = "Dark Mode";
    }

});



// ===============================
// Read More Feature
// ===============================

// ===============================
// Read More / Show Less Feature
// ===============================

function toggleText(){

    let moreText = document.getElementById("moreText");

    let readBtn = document.getElementById("readBtn");

    // If hidden
    if(moreText.style.display === "none" || moreText.style.display === ""){

        moreText.style.display = "block";

        readBtn.innerText = "Show Less";

    }

    // If visible
    else{

        moreText.style.display = "none";

        readBtn.innerText = "Read More";
    }
}



// ===============================
// Form Validation
// ===============================

let form = document.getElementById("contactForm");

form.addEventListener("submit", function(event){

    // Stop page refresh
    event.preventDefault();

    // Getting values
    let name = document.getElementById("name").value;

    let email = document.getElementById("email").value;

    let message = document.getElementById("message").value;


    // Conditions

    if(name === ""){

        alert("Name cannot be empty");

    }

    else if(!email.includes("@")){

        alert("Please enter valid email");

    }

    else if(message === ""){

        alert("Message cannot be empty");

    }

    else{

        alert("Form Submitted Successfully");
    }

});



// ===============================
// Counter Feature
// ===============================

let count = 0;

function increase(){

    count++;

    document.getElementById("count").innerText = count;
}

function decrease(){

    count--;

    document.getElementById("count").innerText = count;
}