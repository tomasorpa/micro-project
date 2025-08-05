document.getElementById("loadData").addEventListener("click", async () => {
  const resultsDiv = document.getElementById("results");

  // 🔹 Show skeletons immediately
  resultsDiv.innerHTML = `
      <div class="item skeleton"></div>
      <div class="item skeleton"></div>
      <div class="item skeleton"></div>
      <div class="item skeleton"></div>
      <div class="item skeleton"></div>
      <div class="item skeleton"></div>
    `;

  try {
    const res = await fetch("/api/items");
    const data = await res.json();

    // 🔹 Preload all images
    await Promise.all(data.map((item) => preloadImage(item.image)));

    // 🔹 Now replace skeletons with the actual items
    resultsDiv.innerHTML = data
      .map(
        (item) => `
        <div class="item">
          <img src="${item.image}" alt="${item.name}" style="width:150px; border-radius:8px;">
          <h3>${item.name}</h3>
          <p>${item.description}</p>
          <strong>$${item.price}</strong>
        </div>
      `
      )
      .join("");
  } catch (err) {
    console.error("Error fetching data", err);
  }
});

// helper function to preload images
function preloadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = src;
    img.onload = resolve;
    img.onerror = reject;
  });
}
