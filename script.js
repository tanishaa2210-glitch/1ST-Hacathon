

function navigate(page) {
    window.location.href = page; 
}
document.getElementById("lostItemForm").addEventListener("submit", function(e) {
    e.preventDefault();

    // Simple form validation alert (you can expand it later)
    alert("Lost item report submitted successfully!");
});
