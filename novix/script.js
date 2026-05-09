const papersContainer = document.getElementById("papersContainer");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

let currentFilter = "All";

/* Display Papers */

function displayPapers(items) {
  papersContainer.innerHTML = "";

  if (items.length === 0) {
    papersContainer.innerHTML = "<h2>No papers found.</h2>";
    return;
  }

  items.forEach(paper => {
    const card = document.createElement("div");
    card.classList.add("paper-card");

    card.innerHTML = `
      <h3>${paper.title}</h3>
      <p><strong>Subject:</strong> ${paper.subject}</p>
      <p><strong>Year:</strong> ${paper.year}</p>

      <div class="card-buttons">
        <a href="${paper.file}" class="btn view-btn" target="_blank">View</a>
        <a href="${paper.file}" class="btn download-btn" download>Download</a>
      </div>
    `;

    papersContainer.appendChild(card);
  });
}

/* Filter Function */

function filterPapers() {
  const searchText = searchInput.value.toLowerCase();

  const filtered = papers.filter(paper => {

    const matchesSearch =
      paper.title.toLowerCase().includes(searchText) ||
      paper.subject.toLowerCase().includes(searchText) ||
      paper.year.includes(searchText);

    const matchesFilter =
      currentFilter === "All" ||
      paper.subject === currentFilter;

    return matchesSearch && matchesFilter;
  });

  displayPapers(filtered);
}

/* Search Event */

searchInput.addEventListener("input", filterPapers);

/* Filter Buttons */

filterButtons.forEach(button => {
  button.addEventListener("click", () => {

    filterButtons.forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");

    currentFilter = button.dataset.subject;

    filterPapers();
  });
});

/* Initial Load */

displayPapers(papers);
/* Modal Elements */

const openModalBtn = document.getElementById("openModalBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const uploadModal = document.getElementById("uploadModal");

const uploadForm = document.getElementById("uploadForm");

/* Open Modal */

openModalBtn.addEventListener("click", () => {
  uploadModal.style.display = "flex";
});

/* Close Modal */

closeModalBtn.addEventListener("click", () => {
  uploadModal.style.display = "none";
});

/* Close when clicking outside */

window.addEventListener("click", (e) => {
  if (e.target === uploadModal) {
    uploadModal.style.display = "none";
  }
});

/* Upload Paper */

uploadForm.addEventListener("submit", (e) => {

  e.preventDefault();

  const subject =
    document.getElementById("subjectInput").value;

  const year =
    document.getElementById("yearInput").value;

  const examType =
    document.getElementById("examTypeInput").value;

  const file =
    document.getElementById("fileInput").files[0];

  /* Create Local URL */

  const fileURL = URL.createObjectURL(file);

  /* New Paper Object */

  const newPaper = {
    subject: subject,
    year: year,
    title: examType,
    file: fileURL
  };

  /* Add to Array */

  papers.unshift(newPaper);

  /* Refresh Cards */

  filterPapers();

  /* Reset Form */

  uploadForm.reset();

  /* Close Modal */

  uploadModal.style.display = "none";
});