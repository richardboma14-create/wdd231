import attractions from "../data/discover.mjs";

// SELECT HTML ELEMENTS
const discoverContainer = document.querySelector("#discover-container");
const visitMessage = document.querySelector("#visit-message");

// GENERATE DISCOVER CARDS
function displayAttractions(items) {
    discoverContainer.innerHTML = "";

    items.forEach((attraction) => {
        const card = document.createElement("article");
        card.classList.add("discover-card");

        const heading = document.createElement("h2");
        heading.textContent = attraction.name;

        const figure = document.createElement("figure");

        const image = document.createElement("img");
        image.src = attraction.image;
        image.alt = attraction.name;
        image.width = 300;
        image.height = 200;
        image.loading = "lazy";

        figure.appendChild(image);

        const address = document.createElement("address");
        address.textContent = attraction.address;

        const description = document.createElement("p");
        description.textContent = attraction.description;

        const button = document.createElement("button");
        button.textContent = "Learn More";
        button.type = "button";

        button.addEventListener("click", () => {
            window.alert(
                `${attraction.name}\n\n${attraction.description}\n\n${attraction.address}`
            );
        });

        card.append(
            heading,
            figure,
            address,
            description,
            button
        );

        discoverContainer.appendChild(card);
    });
}

// DISPLAY ATTRACTIONS
displayAttractions(attractions);

// LAST VISIT MESSAGE
const currentVisit = Date.now();
const lastVisit = localStorage.getItem("lastVisit");

if (!lastVisit) {
    visitMessage.textContent =
        "Welcome! Let us know if you have any questions.";
} else {
    const timeDifference = currentVisit - Number(lastVisit);
    const daysBetweenVisits = Math.floor(
        timeDifference / (1000 * 60 * 60 * 24)
    );

    if (timeDifference < 1000 * 60 * 60 * 24) {
        visitMessage.textContent = "Back so soon! Awesome!";
    } else {
        const dayWord = daysBetweenVisits === 1 ? "day" : "days";

        visitMessage.textContent =
            `You last visited ${daysBetweenVisits} ${dayWord} ago.`;
    }
}

// STORE CURRENT VISIT
localStorage.setItem("lastVisit", currentVisit);

// FOOTER INFORMATION
document.querySelector("#current-year").textContent =
    new Date().getFullYear();

document.querySelector("#last-modified").textContent =
    document.lastModified;

// NAVIGATION MENU
const menuButton = document.querySelector("#menu-button");
const mainNav = document.querySelector("#main-nav");

if (menuButton && mainNav) {
    menuButton.addEventListener("click", () => {
        const isExpanded =
            menuButton.getAttribute("aria-expanded") === "true";

        menuButton.setAttribute("aria-expanded", !isExpanded);
        mainNav.classList.toggle("open");
    });
}