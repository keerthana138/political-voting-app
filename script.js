let selectedParty = "";
const options = ["Congress", "BJP", "JDS"];

document.querySelectorAll('input[name="party"]').forEach(input => {
  input.addEventListener("change", () => {
    selectedParty = input.value;
  });
});

function getVotes() {
  const votes = JSON.parse(localStorage.getItem("votes")) || {
    Congress: 0,
    BJP: 0,
    JDS: 0
  };
  return votes;
}

function submitVote() {
  if (!selectedParty) return alert("Please select a party.");

  if (localStorage.getItem("hasVoted")) {
    alert("You have already voted on this device.");
    return;
  }

  const votes = getVotes();
  votes[selectedParty]++;
  localStorage.setItem("votes", JSON.stringify(votes));
  localStorage.setItem("hasVoted", "true");

  alert("Vote submitted!");
  displayResults();
}

function displayResults() {
  const data = getVotes();
  const total = Object.values(data).reduce((a, b) => a + b, 0);
  const resultsDiv = document.getElementById("results");

  resultsDiv.innerHTML = `<h3>Live Results</h3>`;
  options.forEach(party => {
    const percent = total ? ((data[party] / total) * 100).toFixed(1) : 0;
    resultsDiv.innerHTML += `
      <div>${party}: ${data[party]} votes (${percent}%)</div>
      <div class="result-bar" style="width:${percent}%"></div>
    `;
  });
}

function downloadResults() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  const votes = getVotes();
  let y = 10;

  doc.text("Political Voting Results", 10, y);
  y += 10;

  options.forEach(party => {
    doc.text(`${party}: ${votes[party]} votes`, 10, y);
    y += 10;
  });

  doc.save("voting_results.pdf");
}

window.onload = displayResults;

