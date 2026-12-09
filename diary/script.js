
// 1. Find important HTML elements
const addButton = document.querySelector("#add-entry");
const titleInput = document.querySelector("#diary-title");
const contentInput = document.querySelector("#diary-content");
const entriesContainer = document.querySelector("#new-entries");

// 2. Load saved entries from browser storage
let memories = JSON.parse(localStorage.getItem("moonlitMemories")) || [];

// 3. Function to save memories
function saveMemories() {
    localStorage.setItem("moonlitMemories", JSON.stringify(memories));
}

// 4. Function to display a memory
function displayMemory(memory) {
    const card = document.createElement("div");
    card.classList.add("diary-card");

    const heading = document.createElement("h3");
    heading.textContent = memory.title;

    const date = document.createElement("small");
    date.textContent = memory.date;

    const paragraph = document.createElement("p");
    paragraph.textContent = memory.content;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete Memory";
    deleteButton.classList.add("delete-entry");

    deleteButton.addEventListener("click", function() {
        memories = memories.filter(item => item.id !== memory.id);
        saveMemories();
        renderMemories();
    });

    card.appendChild(heading);
    card.appendChild(date);
    card.appendChild(paragraph);
    card.appendChild(deleteButton);

    entriesContainer.appendChild(card);
}

// 5. Display all saved memories
function renderMemories() {
    entriesContainer.innerHTML = "";

    memories.forEach(function(memory) {
        displayMemory(memory);
    });
}

// 6. Add a new memory
addButton.addEventListener("click", function() {

    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    if (title === "" || content === "") {
        alert("Please fill in both fields!");
        return;
    }

    const newMemory = {
        id: Date.now(),
        title: title,
        content: content,
        date: new Date().toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        })
    };

    memories.push(newMemory);

    saveMemories();
    renderMemories();

    titleInput.value = "";
    contentInput.value = "";
});

// 7. Load memories when website opens
renderMemories();
const themeButton = document.querySelector("#theme-toggle");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {
        themeButton.textContent = "☾ Midnight Theme";
        localStorage.setItem("moonlitTheme", "light");
    } else {
        themeButton.textContent = "☀ Moonlight Theme";
        localStorage.setItem("moonlitTheme", "dark");
    }

});

const savedTheme = localStorage.getItem("moonlitTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeButton.textContent = "☾ Midnight Theme";
}
const searchInput = document.querySelector("#search-memory");

searchInput.addEventListener("input", function() {

    const searchText = searchInput.value.toLowerCase();

    const cards = entriesContainer.querySelectorAll(".diary-card");

    cards.forEach(function(card) {

        const cardText = card.textContent.toLowerCase();

        if (cardText.includes(searchText)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});s