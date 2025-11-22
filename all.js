let items = JSON.parse(localStorage.getItem("items")) || [];

// Extract required groups
let lostItems = items.filter(i => i.type === "lost");
let foundItems = items.filter(i => i.type === "found");

// Update counts
document.getElementById("lostCount").innerText = lostItems.length;
document.getElementById("foundCount").innerText = foundItems.length;

const listContainer = document.getElementById("listContainer");
const detailsContainer = document.getElementById("detailsContainer");
const adminContainer = document.getElementById("adminContainer");

// Populate Filter Dropdowns
function populateFilters() {
    let locationSet = new Set();
    let dateSet = new Set();

    items.forEach(i => {
        locationSet.add(i.place);
        dateSet.add(i.date);
    });

    locationSet.forEach(loc => {
        document.getElementById("filterLocation").innerHTML += <option value="${loc}">${loc}</option>;
    });

    dateSet.forEach(d => {
        document.getElementById("filterDate").innerHTML += <option value="${d}">${d}</option>;
    });
}
populateFilters();

// TAB BUTTON EVENTS
document.getElementById("lostBtn").addEventListener("click", () => showList(lostItems, "lostBtn"));
document.getElementById("foundBtn").addEventListener("click", () => showList(foundItems, "foundBtn"));
document.getElementById("adminBtn").addEventListener("click", showAdmin);

// Display List
function showList(data, active) {
    adminContainer.style.display = "none";
    detailsContainer.innerHTML = "";
    listContainer.innerHTML = "";

    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    document.getElementById(active).classList.add("active");

    if (data.length === 0) {
        listContainer.innerHTML = "<p>No items available</p>";
        return;
    }

    data.forEach(item => {
        let div = document.createElement("div");
        div.className = "list-item";
        div.innerHTML = <b>${item.name}</b> — ${item.itemName} ${item.status === "claimed" ? "(CLAIMED)" : ""};
        div.addEventListener("click", () => showDetails(item));
        listContainer.appendChild(div);
    });
}

// Details of Item + QR Claim
function showDetails(item) {
    adminContainer.style.display = "none";
    detailsContainer.innerHTML = `
        <div class="details-card">
            <h3>${item.itemName}</h3>
            ${item.image ? <img src="${item.image}" class="item-img"> : ""}
            <p><b>Status:</b> ${item.type.toUpperCase()}</p>
            <p><b>Claim Status:</b> ${item.status || "Not Claimed"}</p>
            <p><b>Submitted By:</b> ${item.name} (${item.sid})</p>
            <p><b>Contact:</b> ${item.contact}</p>
            <p><b>Place:</b> ${item.place}</p>
            <p><b>Date:</b> ${item.date}</p>
            <p><b>Description:</b> ${item.desc}</p>

            <div class="qr-box">QR Code ID: <b>${item.id}</b></div>

            <button class="claimBtn" onclick="claimItem('${item.id}')"
                ${item.status === "claimed" ? "disabled" : ""}>
                ${item.status === "claimed" ? "Already Claimed" : "Claim Item"}
            </button>
        </div>
    `;
}

// Claim Item Function
function claimItem(id) {
    let updated = items.map(i => {
        if (i.id === id) i.status = "claimed";
        return i;
    });
    localStorage.setItem("items", JSON.stringify(updated));
    alert("Item claimed successfully!");
    location.reload();
}

// Search + Filter
document.getElementById("searchBar").addEventListener("input", runFilters);
document.getElementById("filterLocation").addEventListener("change", runFilters);
document.getElementById("filterDate").addEventListener("change", runFilters);

function runFilters() {
    let text = document.getElementById("searchBar").value.toLowerCase();
    let loc = document.getElementById("filterLocation").value;
    let date = document.getElementById("filterDate").value;

    let filtered = items.filter(i =>
        (i.name.toLowerCase().includes(text) || i.itemName.toLowerCase().includes(text)) &&
        (loc === "" || i.place === loc) &&
        (date === "" || i.date === date)
    );

    showList(filtered, null);
}

// Admin Panel
function showAdmin() {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    document.getElementById("adminBtn").classList.add("active");

    listContainer.innerHTML = "";
    detailsContainer.innerHTML = "";
    adminContainer.style.display = "block";
    adminContainer.innerHTML = "<h3>Admin Dashboard — Remove an Item</h3>";

    items.forEach((i, index) => {
        let card = document.createElement("div");
        card.className = "admin-card";
        card.innerHTML = `
            ${i.itemName} - <b>${i.name}</b>
            <span class="adminDelete" onclick="deleteItem('${i.id}')">Delete</span>
        `;
        adminContainer.appendChild(card);
    });
}

// Delete Item
function deleteItem(id) {
    if (!confirm("Delete this item permanently?")) return;
    items = items.filter(i => i.id !== id);
    localStorage.setItem("items", JSON.stringify(items));
    alert("Item deleted!");
    location.reload();
}
