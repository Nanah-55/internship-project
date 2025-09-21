const modal = document.getElementById("campaignModal");
const saveBtn = document.querySelector(".save");
const addCampaignBtn = document.getElementById("addCampaignBtn");
const cancelBtn = document.getElementById("cancelBtn");

addCampaignBtn.onclick = () => (modal.style.display = "flex");
mike.onclick = () => (modal.style.display = "flex");
cancelBtn.onclick = () => (modal.style.display = "none");
window.onclick = (event) => {
  if (event.target == modal) {
    modal.style.display = "none";
  }
};

// Tabs switching
document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".tab");
  const panes = document.querySelectorAll(".tab-pane");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      // Remove active from all tabs
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      const target = tab.getAttribute("data-tab");

      panes.forEach((pane) => {
        if (pane.id === target) {
          pane.classList.add("active");
        } else {
          pane.classList.remove("active");
        }
      });
    });
  });
});



saveBtn.addEventListener("click", () => {
  // Get selected radio
  const selectedStrategy = document.querySelector(
    'input[name="strategy"]:checked'
  );

  if (selectedStrategy) {
    alert("You selected: " + selectedStrategy.value);
    // Later: send to database / save somewhere
  } else {
    alert("Please select a strategy before saving!");
  }
});
