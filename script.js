const p = document.getElementById("content");
document.getElementById("hidden").addEventListener("click", () => {
      p.style.display = "none";
    });
document.getElementById("visible").addEventListener("click", () => {
      p.style.display = "block";
    });