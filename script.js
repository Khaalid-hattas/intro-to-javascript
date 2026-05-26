const button = document.querySelector("button");
const heading = document.querySelector("h1");
const moodParagraph = document.querySelector("p");

// Add event listener to button
button.addEventListener("click", function () {

    // Ask user for their name
    // const name = prompt("What is your name?");
        const mood = prompt("Todays mood: Happy and Motivated");


    // Update heading text
    heading.textContent = `Hi, ${name}!`;

    // Update second paragraph with today's mood
     moodParagraph.textContent = "Today's mood: Happy and Motivated ";

    // Change button text after click
     button.textContent = "Welcome!";

    // Console messages
    console.log("Button was clicked!");
    console.log("User has entered their name successfully.");
});