function extractData() {
  const text = document.getElementById("inputText").value;

  // Regex patterns (no HTML tags)
  const patterns = {
    "Email Addresses": /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/g,
    "URLs": /https?:\/\/[^\s]+/g,
    "Phone Numbers": /(\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4})/g,
    "Credit Card Numbers": /\b(?:\d{4}[- ]?){3}\d{4}\b/g,
    "Time": /\b((1[0-2]|0?[1-9]):[0-5][0-9]\s?(AM|PM)|([01]?[0-9]|2[0-3]):[0-5][0-9])\b/g,
    "Hashtags": /#[A-Za-z0-9_]+/g,
    "Currency Amounts": /\$\d{1,3}(,\d{3})*(\.\d{2})?/g
  };

  let resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "";

  for (let category in patterns) {
    const matches = text.match(patterns[category]);
    const section = document.createElement("div");
    section.classList.add("category");

    let html = `<h2>${category}</h2>`;
    if (matches && matches.length > 0) {
      html += "<ul>";
      matches.forEach(item => {
        html += `<li>${item}</li>`;
      });
      html += "</ul>";
    } else {
      html += "<p>No matches found.</p>";
    }

    section.innerHTML = html;
    resultsDiv.appendChild(section);
  }
}
