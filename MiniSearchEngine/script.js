var API = "http://localhost:3000/contents";

var searchInput = document.getElementById("searchInput");
var searchBtn = document.getElementById("searchBtn");
var suggestions = document.getElementById("suggestions");
var result = document.getElementById("result");

var allContents = [];
var apiReady = false;


// ============================
// CLASS, GETTER AND SETTER
// ============================

class Content {

    constructor(id, title, category, image, body) {
        this.id = id;
        this.title = title;
        this.category = category;
        this.image = image;
        this.body = body;
    }

    get title() {
        return this._title;
    }

    set title(value) {
        this._title = String(value || "").trim();
    }

    get body() {
        return this._body;
    }

    set body(value) {
        this._body = String(value || "").trim();
    }
}


// ============================
// COMMON API REQUEST
// ============================

async function request(url, options) {

    var response = await fetch(url, options);

    if (!response.ok) {
        throw new Error("HTTP Error: " + response.status);
    }

    return response.json();
}


// ============================
// GET: FETCH ALL CONTENT
// ============================

async function getContents() {

    try {

        var data = await request(API);

        allContents = data.map(function(item) {

            return new Content(
                item.id,
                item.title,
                item.category,
                item.image,
                item.body
            );

        });

        apiReady = true;

        console.log("Local API connected successfully");
        console.log(allContents);

        return allContents;

    } catch (error) {

        apiReady = false;

        showMessage("Unable to connect to local API. Start JSON Server.");

        console.error(error);

        return [];

    }
}


// ============================
// GET: FETCH CONTENT BY ID
// ============================

async function getContentById(id) {

    return await request(API + "/" + id);

}


// ============================
// FILTER SEARCH RESULTS
// ============================

function filterContents(query) {

    query = query.toLowerCase().trim();

    if (query === "") {
        return [];
    }

    return allContents.filter(function(item) {

        return item.title.toLowerCase().includes(query)
            || String(item.category || "").toLowerCase().includes(query);

    });

}


// ============================
// LIVE SEARCH SUGGESTIONS
// ============================

function showSuggestions() {

    var query = searchInput.value.trim();

    suggestions.innerHTML = "";

    if (query === "") {

        hideSuggestions();
        return;

    }

    var matches = filterContents(query).slice(0, 6);

    if (matches.length === 0) {

        hideSuggestions();
        return;

    }

    matches.forEach(function(item) {

        var button = document.createElement("button");
        button.className = "suggestion";
        button.type = "button";

        var icon = document.createElement("span");
        icon.className = "suggestion-icon";
        icon.textContent = "⌕";

        var name = document.createElement("span");
        name.textContent = item.title;

        button.appendChild(icon);
        button.appendChild(name);

        button.addEventListener("click", function() {

            searchInput.value = item.title;

            hideSuggestions();

            openContent(item.id);

        });

        suggestions.appendChild(button);

    });

    suggestions.style.display = "block";

}


// ============================
// HIDE SUGGESTIONS
// ============================

function hideSuggestions() {

    suggestions.style.display = "none";

}


// ============================
// OPEN INDIVIDUAL CONTENT
// ============================

async function openContent(id) {

    try {

        var item = await getContentById(id);

        showResults([item]);

    } catch (error) {

        showMessage("Unable to load content.");

        console.error(error);

    }

}


// ============================
// DISPLAY SEARCH RESULTS
// ============================

function showResults(items) {

    result.innerHTML = "";

    document.body.classList.add("has-results");

    if (items.length === 0) {

        showMessage("No matching results found.");
        return;

    }

    var count = document.createElement("div");

    count.className = "result-count";

    count.textContent = items.length + " result(s) found";

    result.appendChild(count);

    items.forEach(function(item) {

        var card = document.createElement("div");
        card.className = "content-card";

        var category = document.createElement("span");
        category.className = "category";
        category.textContent = item.category || "General";

        var heading = document.createElement("h2");
        heading.textContent = item.title;

        var image = document.createElement("img");
        image.src = item.image;
        image.alt = item.title;

        image.onerror = function() {

            image.style.display = "none";

        };

        var paragraph = document.createElement("p");
        paragraph.textContent = item.body;

        card.appendChild(category);
        card.appendChild(heading);
        card.appendChild(image);
        card.appendChild(paragraph);

        result.appendChild(card);

    });

}


// ============================
// SEARCH OPERATION
// ============================

async function search() {

    var query = searchInput.value.trim();

    hideSuggestions();

    if (query === "") {

        showMessage("Please enter a search term.");
        return;

    }

    if (!apiReady) {

        await getContents();

        if (!apiReady) {
            return;
        }

    }

    var matches = filterContents(query);

    var exactMatch = matches.find(function(item) {

        return item.title.toLowerCase()
            === query.toLowerCase();

    });

    if (exactMatch) {

        await openContent(exactMatch.id);

    } else {

        showResults(matches);

    }

}


// ============================
// POPULAR SEARCH BUTTONS
// ============================

function quickSearch(query) {

    searchInput.value = query;

    search();

}


// ============================
// DISPLAY MESSAGE
// ============================

function showMessage(message) {

    result.innerHTML = "";

    var div = document.createElement("div");

    div.className = "message";

    div.textContent = message;

    result.appendChild(div);

}


// ============================
// POST: ADD CONTENT
// ============================

async function addContent(title, category, image, body) {

    var data = await request(API, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            title: title,
            category: category,
            image: image,
            body: body
        })

    });

    await getContents();

    console.log("Content added:", data);

    return data;

}


// ============================
// PUT: UPDATE ENTIRE CONTENT
// ============================

async function updateContent(id, title, category, image, body) {

    var data = await request(API + "/" + id, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            title: title,
            category: category,
            image: image,
            body: body
        })

    });

    await getContents();

    console.log("Content updated:", data);

    return data;

}


// ============================
// PATCH: PARTIAL UPDATE
// ============================

async function patchContent(id, changes) {

    var data = await request(API + "/" + id, {

        method: "PATCH",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(changes)

    });

    await getContents();

    console.log("Content modified:", data);

    return data;

}


// ============================
// DELETE: REMOVE CONTENT
// ============================

async function deleteContent(id) {

    await request(API + "/" + id, {

        method: "DELETE"

    });

    await getContents();

    console.log("Content deleted successfully");

}


// ============================
// EVENT LISTENERS
// ============================

searchInput.addEventListener("input", function() {

    if (searchInput.value.trim() === "") {

        result.innerHTML = "";

        document.body.classList.remove("has-results");

    }

    showSuggestions();

});


searchBtn.addEventListener("click", search);


searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        search();

    }

    if (event.key === "Escape") {

        hideSuggestions();

    }

});


searchInput.addEventListener("focus", showSuggestions);


document.addEventListener("click", function(event) {

    if (!event.target.closest(".search-container")) {

        hideSuggestions();

    }

});


// ============================
// INITIALIZE APPLICATION
// ============================

getContents();
