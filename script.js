let nasaImages = [];
let currentImageIndex = 0;
let slideshowInterval;

// Load NASA images from API
async function loadNASAImages() {
    try {
        let res = await fetch("https://images-api.nasa.gov/search?q=space&media_type=image");
        let data = await res.json();
        let items = data.collection.items;
        nasaImages = items.map(item => item.links[0].href);
        if (nasaImages.length > 0) startSlideshow();
    } catch (error) {
        console.error("NASA API error:", error);
    }
}

// Start slideshow of NASA images
function startSlideshow() {
    if (slideshowInterval) clearInterval(slideshowInterval);
    document.body.style.backgroundImage = `url(${nasaImages[currentImageIndex]})`;
    currentImageIndex = (currentImageIndex + 1) % nasaImages.length;

    slideshowInterval = setInterval(() => {
        document.body.style.backgroundImage = `url(${nasaImages[currentImageIndex]})`;
        currentImageIndex = (currentImageIndex + 1) % nasaImages.length;
    }, 5000);
}


// Generate story via Firebase backend
async function generateStory() {
    let prompt = document.getElementById("prompt").value;
    if (!prompt.trim()) {
        alert("Please enter a space story idea!");
        return;
    },.

    document.getElementById("output").classList.remove("show");
    document.getElementById("output").innerText = "🪐 Generating your cosmic tale...";

    try {
        let res = await fetch("https://space-story-builder.web.app/storyGenerator", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt })
        });

        let data = await res.json();
        document.getElementById("output").innerText = data.story;
        document.getElementById("output").classList.add("show");
    } catch (error) {
        document.getElementById("output").innerText = "⚠ Error: " + error.message;
    }
}

// Initialize NASA images on load
window.onload = loadNASAImages;