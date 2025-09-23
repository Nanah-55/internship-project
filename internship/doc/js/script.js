document.addEventListener("DOMContentLoaded", function () {
  // Elements
  const addCampaignBtn = document.getElementById('addCampaignBtn');
  const mikeLink = document.getElementById('mike');
  const modal = document.getElementById('campaignModal');
  const cancelBtn = document.getElementById('cancelBtn');
  const saveBtn = document.querySelector('.save');
  const manageCampaignPage = document.getElementById('manageCampaignPage');
  const campaignTableBody = document.getElementById('campaignTableBody');
  const emptyState = document.querySelector('.empty-state');

  // 🔘 Open Modal
  [addCampaignBtn, mikeLink].forEach(btn => {
    btn?.addEventListener('click', () => {
      modal.style.display = 'flex';
    });
  });

  // ❌ Close Modal
  cancelBtn?.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  // ✅ Save Campaign
  saveBtn?.addEventListener('click', () => {
    const campaignName = document.getElementById('campaignName').value.trim();
    const campaignType = document.getElementById('campaignType').value;

    if (!campaignName || campaignType === "Campaign Type") {
      alert("Please fill in all required fields.");
      return;
    }

    const newRow = document.createElement('tr');
    newRow.innerHTML = `
      <td>${campaignName}</td>
      <td>${campaignType}</td>
      <td class="status-ongoing">Ongoing</td>
    `;
    campaignTableBody.appendChild(newRow);

    // Hide modal and show manage section
    modal.style.display = 'none';
    manageCampaignPage.style.display = 'block';
    if (emptyState) emptyState.style.display = 'none';

    // Reset form
    document.getElementById('campaignName').value = '';
    document.getElementById('campaignType').value = 'Campaign Type';
    document.getElementById('startDate').value = '';
    document.getElementById('endDate').value = '';
    document.getElementById('state').value = 'State';
    document.getElementById('lga').value = 'LGA';
    document.getElementById('ward').value = 'Ward';
    const strategyRadios = document.querySelectorAll('input[name="strategy"]');
    strategyRadios.forEach(radio => radio.checked = false);
  });

  // ⭐ TAB SWITCHING LOGIC (Location / Strategy)
  const tabs = document.querySelectorAll('.tab');
  const panes = document.querySelectorAll('.tab-pane');

  tabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const targetId = tab.getAttribute('data-tab');

      // Remove active class from all tabs/panes
      tabs.forEach(t => t.classList.remove('active'));
      panes.forEach(p => {
        p.classList.remove('active');
        p.style.display = 'none';
      });

      // Add active class to selected tab and pane
      tab.classList.add('active');
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
        targetPane.style.display = 'block';
      }
    });
  });

  // 👇 Optionally: Show the first pane by default
  document.querySelector('.tab.active')?.click();
});
