console.log("Contact JS is running");

let selectedSubject = '';
let selectedBudget  = '';

function selectSubject(el) {
  document.querySelectorAll('.s-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  selectedSubject = el.textContent.trim();
}

function selectBudget(el) {
  document.querySelectorAll('.budget-opt').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  selectedBudget = el.textContent.trim();
}

// ✅ Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function () {

  const form      = document.getElementById("contactForm");
  const statusMsg = document.getElementById("statusMsg");
  const sendBtn   = document.getElementById("sendBtn");

  // ✅ Guard: stop if elements don't exist
  if (!form || !statusMsg || !sendBtn) {
    console.error("Contact form elements not found. Check your HTML IDs.");
    return;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name     = document.getElementById("name")?.value.trim();
    const email    = document.getElementById("email")?.value.trim();
    const company  = document.getElementById("company")?.value.trim()  || "N/A";
    const timeline = document.getElementById("timeline")?.value.trim() || "N/A";
    const message  = document.getElementById("message")?.value.trim();

    // ✅ Validate before sending
    if (!name || !email || !message) {
      statusMsg.className   = "status-msg error";
      statusMsg.textContent = "⚠️ Please fill in all required fields.";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      statusMsg.className   = "status-msg error";
      statusMsg.textContent = "⚠️ Please enter a valid email address.";
      return;
    }

    // ✅ Loading state
    statusMsg.className   = "status-msg";
    statusMsg.textContent = "";
    sendBtn.classList.add("loading");

    emailjs.send("service_ghiehn3", "template_3c4bfek", {
      from_name:    name,
      from_email:   email,
      company:      company,
      timeline:     timeline,
      budget:       selectedBudget  || "Not specified",
      subject_type: selectedSubject || "General Inquiry",
      message:      message,
    })
    .then(function () {
      statusMsg.className   = "status-msg success";
      statusMsg.textContent = "✅ Message sent successfully!";
      form.reset();
      document.querySelectorAll('.s-chip, .budget-opt').forEach(c => c.classList.remove('active'));
      selectedSubject = '';
      selectedBudget  = '';
    })
    .catch(function (error) {
      statusMsg.className   = "status-msg error";
      statusMsg.textContent = "❌ Failed to send. Please try again.";
      console.error("EmailJS error:", error);
    })
    .finally(function () {
      sendBtn.classList.remove("loading");
    });
  });

});


    // On page load — apply saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
updateThemeBtn(savedTheme);

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';

  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateThemeBtn(next);
}

function updateThemeBtn(theme) {
  const btn = document.getElementById('themeBtn');
  if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
}
