import { getFavoriteResources} from "./resource-utils.js";

const resourceContainer = document.querySelector("#resource-container");
const categoryFilter = document.querySelector("#category-filter");

const resourceDialog = document.querySelector("#resource-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDetails = document.querySelector("#dialog-details");
const closeDialog = document.querySelector("#close-dialog");

let resources = [];
let favorites = JSON.parse(
    localStorage.getItem("musicAcademyFavorites") || "[]"
);
let showFavoritesOnly = false;

async function getResources() {
    try {
        const response = await fetch("data/resources.json");

        if (!response.ok) {
            throw new Error("Unable to load music resources.");
        }

        resources = await response.json();
        applyFilters();

    } catch (error) {
        resourceContainer.textContent =
            "Sorry, the music resources could not be loaded. Please try again later.";

        console.error("Resource loading error:", error);
    }
}

function applyFilters() {
    const selectedCategory = categoryFilter.value;

    const categoryResources = resources.filter((resource) => {
        return (
            !selectedCategory ||
            selectedCategory.toLowerCase() === "all" ||
            selectedCategory.toLowerCase() === "all resources" ||
            resource.category === selectedCategory
        );
    });

    const filteredResources = showFavoritesOnly
        ? getFavoriteResources(categoryResources, favorites)
        : categoryResources;

    displayResources(filteredResources);
}

function displayResources(resourceList) {
    resourceContainer.innerHTML = "";

    if (resourceList.length === 0) {
        resourceContainer.textContent =
            "No resources found. Try another filter.";
        return;
    }

    resourceList.forEach((resource) => {
        const card = document.createElement("article");
        card.classList.add("resource-card");

        const isFavorite = favorites.includes(resource.id);

        card.innerHTML = `
            <p class="resource-category">${resource.category}</p>
            <h2>${resource.title}</h2>
            <p>${resource.description}</p>
            <ul>
                <li><strong>Level:</strong> ${resource.difficulty}</li>
                <li><strong>Duration:</strong> ${resource.duration}</li>
            </ul>
            <button class="button resource-button" type="button">
                View Details
            </button>
            <button class="favorite-button" type="button"
                aria-pressed="${isFavorite}">
                ${isFavorite ? "♥ Saved" : "♡ Save to Favorites"}
            </button>
        `;

        card.querySelector(".resource-button")
            .addEventListener("click", () => {
                showResourceDetails(resource);
            });

        card.querySelector(".favorite-button")
            .addEventListener("click", (event) => {
                toggleFavorite(resource.id, event.currentTarget);
            });

        resourceContainer.appendChild(card);
    });
}

function toggleFavorite(resourceId, button) {
    if (favorites.includes(resourceId)) {
        favorites = favorites.filter((id) => id !== resourceId);
    } else {
        favorites.push(resourceId);
    }

    localStorage.setItem(
        "musicAcademyFavorites",
        JSON.stringify(favorites)
    );

    const isFavorite = favorites.includes(resourceId);

    button.textContent = isFavorite
        ? "♥ Saved"
        : "♡ Save to Favorites";

    button.setAttribute("aria-pressed", isFavorite);

    if (showFavoritesOnly && !isFavorite) {
        applyFilters();
    }
}

function showResourceDetails(resource) {
    dialogTitle.textContent = resource.title;

    dialogDetails.innerHTML = `
        <p><strong>Category:</strong> ${resource.category}</p>
        <p><strong>Difficulty:</strong> ${resource.difficulty}</p>
        <p><strong>Duration:</strong> ${resource.duration}</p>
        <p>${resource.description}</p>
    `;

    resourceDialog.showModal();
}

categoryFilter.addEventListener("change", applyFilters);

closeDialog.addEventListener("click", () => {
    resourceDialog.close();
});

resourceDialog.addEventListener("click", (event) => {
    if (event.target === resourceDialog) {
        resourceDialog.close();
    }
});

const favoritesButton = document.querySelector("#show-favorites");

favoritesButton.addEventListener("click", () => {
    showFavoritesOnly = !showFavoritesOnly;

    favoritesButton.textContent = showFavoritesOnly
        ? "Show All Resources"
        : "Show Saved Favorites";

    applyFilters();
});

getResources();