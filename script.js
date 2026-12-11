let jobs = JSON.parse(localStorage.getItem("jobs") || "[]");

const form = document.getElementById("jobForm");
const jobList = document.getElementById("jobList");

function render() {
  jobList.innerHTML = "";
  if (jobs.length === 0) {
    jobList.innerHTML = "<p>No jobs added yet. Add your first application to get started.!</p>";
  }
  jobs.forEach((job, index) => {
    const div = document.createElement("div");
    div.className = "job";
    div.innerHTML = `
      <div>
        <b>${job.company} - ${job.role}</b><br>
        <small>${job.location} | ${job.status}</small>
      </div>
      <button class="delete" onclick="deleteJob(${index})">Delete</button>
    `;
    jobList.appendChild(div);
  });

  document.getElementById("total").innerText = jobs.length;
  document.getElementById("applied").innerText = jobs.filter(j => j.status === "Applied").length;
  document.getElementById("interview").innerText = jobs.filter(j => j.status === "Interview").length;
  document.getElementById("offer").innerText = jobs.filter(j => j.status === "Offer").length;
  document.getElementById("rejected").innerText = jobs.filter(j => j.status === "Rejected").length;
}

function deleteJob(index) {
  jobs.splice(index, 1);
  localStorage.setItem("jobs", JSON.stringify(jobs));
  render();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const job = {
    company: document.getElementById("company").value,
    role: document.getElementById("role").value,
    location: document.getElementById("location").value || "Remote",
    status: document.getElementById("status").value
  };
  jobs.push(job);
  localStorage.setItem("jobs", JSON.stringify(jobs));
  form.reset();
  render();
});

render();