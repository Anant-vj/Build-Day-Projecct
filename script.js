const quoteInput = document.getElementById("quoteInput");
const addBtn = document.getElementById("addBtn");
const quoteList = document.getElementById("quoteList");

let quotes = JSON.parse(localStorage.getItem("quotes")) || [];
renderQuotes();

quoteInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addBtn.click();
    }
});

addBtn.addEventListener("click", () => {
    const text = quoteInput.value.trim();
    if (text === "") return alert("Please enter a quote!");
    quotes.push(text);
    quoteInput.value = "";
    saveQuotes();
    renderQuotes();
});

function saveQuotes() {
    localStorage.setItem("quotes", JSON.stringify(quotes));
}

function renderQuotes() {
    quoteList.innerHTML = "";
    quotes.forEach((quote, index) => {
        const li = document.createElement("li");
        li.className = "quote-item";
        li.innerHTML = `
            <span>${quote}</span>
            <button class="delete-btn" data-index="${index}">Delete</button>
        `;
        quoteList.appendChild(li);
    });
    attachDeleteEvents();
}

function attachDeleteEvents() {
    const deleteButtons = document.querySelectorAll(".delete-btn");
    deleteButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const index = btn.getAttribute("data-index");
            quotes.splice(index, 1);
            saveQuotes();
            renderQuotes();
        });
    });
}
