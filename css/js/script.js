// Mock data
const notes = [
  { title: "DSA Notes", subject: "DSA", year: 2, file: "notes/DSA.pdf" },
  { title: "OOP Notes", subject: "OOP", year: 2, file: "notes/OOP.pdf" },
  { title: "Signals Notes", subject: "Signals", year: 3, file: "notes/Signals.pdf" },
];

// Home search → redirect to browse with query
function searchNotes() {
  const query = document.getElementById("searchBox").value;
  window.location.href = `browse.html?search=${encodeURIComponent(query)}`;
}

// Browse page logic
if (document.getElementById("notesList")) {
  const urlParams = new URLSearchParams(window.location.search);
  const searchQuery = urlParams.get("search")?.toLowerCase() || "";
  const yearFilter = urlParams.get("year");

  const filtered = notes.filter(note => {
    return (
      (!searchQuery || note.subject.toLowerCase().includes(searchQuery) || note.title.toLowerCase().includes(searchQuery)) &&
      (!yearFilter || note.year == yearFilter)
    );
  });

  const list = document.getElementById("notesList");
  if (filtered.length === 0) {
    list.innerHTML = "<p>No notes found.</p>";
  } else {
    filtered.forEach(n => {
      const li = document.createElement("li");
      li.innerHTML = `<b>${n.title}</b> - ${n.subject} (Year ${n.year}) 
        <a href="${n.file}" target="_blank">Download</a>`;
      list.appendChild(li);
    });
  }
}

// Upload form simulation
if (document.getElementById("uploadForm")) {
  document.getElementById("uploadForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("uploadStatus").textContent = "✅ Notes uploaded successfully (mock).";
  });
}

