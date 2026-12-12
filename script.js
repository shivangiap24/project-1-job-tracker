// 1. Pehle purani jobs yaad karo, nahi to khali dabba banao
let jobs = JSON.parse(localStorage.getItem("myJobs")) || [];

function addJob() {
  let company = document.getElementById("companyInput").value;
  let role = document.getElementById("roleInput").value;
  let status = document.getElementById("statusInput").value;

  if (company === "" || role === "") {
    alert("Company aur Role dono likho!");
    return;
  }

  let newJob = { company: company, role: role, status: status };
  jobs.push(newJob);

  // 2. Jobs ko yaad rakhne ke liye save karo
  localStorage.setItem("myJobs", JSON.stringify(jobs));

  document.getElementById("companyInput").value = "";
  document.getElementById("roleInput").value = "";

  showJobs();
}

function showJobs() {
  let search = document.getElementById("searchInput").value.toLowerCase();
  let list = document.getElementById("jobList");
  list.innerHTML = "";

  let total = jobs.length;
  let applied = jobs.filter(job => job.status === "Applied").length;
  let interview = jobs.filter(job => job.status === "Interview").length;

  document.getElementById("totalJobs").textContent = total;
  document.getElementById("appliedJobs").textContent = applied;
  document.getElementById("interviewJobs").textContent = interview;

  jobs.forEach((job, index) => {
    if (job.company.toLowerCase().includes(search)) {
      list.innerHTML += `
        <div class="job-card">
          <h3>${job.company} - ${job.role}</h3>
          <p>Status: ${job.status}</p>
          <button onclick="deleteJob(${index})">Delete</button>
        </div>
      `;
    }
  });
}

function deleteJob(index) {
  jobs.splice(index, 1);
  localStorage.setItem("myJobs", JSON.stringify(jobs));
  showJobs();
}

showJobs();