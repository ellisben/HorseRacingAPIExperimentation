/// My API Key variable for easy interchangeable use ///
const apiKey = "6fdbde8f81msh63280986cdceb97p18381ajsn11de0859f421";

// Horse Images Array //
const horseImages = [
  "assets/horse1.png",
  "assets/horse2.png",
  "assets/horse3.png",
  "assets/horse4.png",
  "assets/horse5.png",
];

///////// Event listener for when the DOM content is fully loaded /////////

document.addEventListener("DOMContentLoaded", () => {
  const raceSelector = document.getElementById("race-selector"); // Drop Down Menu For Race Selection
  loadRaceResults(raceSelector.value);
  raceSelector.addEventListener("change", (e) => {
    // Add an event listener for changes in drop down menu
    loadRaceResults(e.target.value);
  });
});

///////// Racecard Update Function and Information ////////

function updateRaceCard(winner) {
  const winnerDiv = document.getElementById("winner-info"); // Get the winner information container

  winnerDiv.innerHTML = `
    <img src="assets/horse1.png" alt="${winner.horse ?? "Horse"}" />
    <div><strong>Horse:</strong> ${winner.horse ?? "Unknown"}</div>
    <div><strong>Horse Age:</strong> ${winner.age ?? "?"}</div>
    <div><strong>Jockey:</strong> ${winner.jockey ?? "Unknown"}</div>
    <div><strong>Trainer:</strong> ${winner.trainer ?? "Unknown"}</div>
    <div><strong>Form:</strong> ${winner.form ?? "Unknown"}</div>
  `;
}

/////// Function Loading Data From The API ///////
function loadRaceResults(raceId) {
  fetch(`https://horse-racing.p.rapidapi.com/race/${raceId}`, {
    method: "GET",
    headers: {
      "x-rapidapi-key": apiKey, // Using API Key from my variable
      "x-rapidapi-host": "horse-racing.p.rapidapi.com", // API Host (RapidAPI)
    },
  })
    .then((response) => response.json())
    .then((data) => {
      displayRace(data.horses); // Call the displayRace function
      const winnerHorse = data.horses.find((h) => parseInt(h.position) === 1);

      // If a winner is found, update the race card with their details
      if (winnerHorse) {
        updateRaceCard(winnerHorse);
      }
    })
    .catch((error) => {
      console.error("Error loading race:", error);
      alert("Failed to load race data. Please try again later.");
    });
}

// Function to display the race results on the page
function displayRace(horses) {
  // Get the race track container element
  const track = document.querySelector(".race-ground");

  // Clear any existing content in the race track
  track.innerHTML = "";

  // Sort the horses by their position (or default to 999 if position is not available)
  horses.sort((a, b) => (a.position ?? 999) - (b.position ?? 999));

  // Get the top 5 horses to display
  const top5 = horses.slice(0, 5);

  // Loop through the top 5 horses and create their visual representation
  top5.forEach((horse, index) => {
    // Create a lane for each horse
    const lane = document.createElement("div");
    lane.className = "lane";
    track.appendChild(lane);

    // Create a container for the horse
    const container = document.createElement("div");
    container.className = "horse-container";
    container.style.top = "50%"; // Center the horse vertically in the lane

    // Set the final position of the horse based on its race position
    if (horse.position) {
      container.style.setProperty(
        "--final-left",
        `${80 - (horse.position - 1) * 15}%`
      );
    } else {
      container.style.setProperty("--final-left", `0%`);
    }

    // Create an image element for the horse
    const img = document.createElement("img");
    img.src = horseImages[index] || horseImages[0]; // Use the corresponding horse image
    img.alt = horse.horse ?? "Horse";

    // Create a label to display the horse's details
    const label = document.createElement("div");
    label.className = "label";
    label.innerHTML = `
      <strong>${horse.position ? `#${horse.position}` : "#"}</strong><br>
      ${horse.horse ?? "Unknown"}<br>
      <i>${horse.jockey ?? "Non Runner"}</i>
    `;

    // Append the image and label to the container
    container.appendChild(img);
    container.appendChild(label);

    lane.appendChild(container);
  });
}
