gsap.from(".logo",{
y:-40,
opacity:0,
duration:1
})

gsap.from("nav a",{
y:-20,
opacity:0,
stagger:0.2,
duration:1
})

gsap.from(".hero h1",{
y:60,
opacity:0,
duration:1
})

gsap.from(".hero p",{
opacity:0,
delay:0.5
})

gsap.from(".btn",{
scale:0,
delay:0.8
})

gsap.from(".card",{
y:50,
opacity:0,
stagger:0.3,
delay:1
})
function scrollToProjects(){
document.querySelector(".projects").scrollIntoView({
behavior:"smooth"
});
}
gsap.from(".card",{
scrollTrigger:".card",
y:60,
opacity:0,
duration:1,
stagger:0.2
});

gsap.from(".gallery img",{
scrollTrigger:".gallery",
scale:0.8,
opacity:0,
stagger:0.2
});
document.getElementById("topBtn").onclick=function(){
window.scrollTo({
top:0,
behavior:"smooth"
});
};

// dark light toggle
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

  import { initializeApp }  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
    import { getAuth, onAuthStateChanged, signOut }
                              from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
 
    const firebaseConfig = {
      apiKey:            "AIzaSyDdTX8XvYNqYa7Sv2qT7ebZ6NhY3vsQPLU",
      authDomain:        "portfolio-92cb2.firebaseapp.com",
      projectId:         "portfolio-92cb2",
      storageBucket:     "portfolio-92cb2.firebasestorage.app",
      messagingSenderId: "306574761962",
      appId:             "1:306574761962:web:692d735b0c2be0e39adc93"
    };
 
    const app  = initializeApp(firebaseConfig);
    const auth = getAuth(app);
 
    // ✅ Auth check — redirect to login if not signed in
    onAuthStateChanged(auth, (user) => {
      if (!user) {
        window.location.href = 'index.html'; // login page
      } else {
        // Fill sidebar with user info
        const name  = user.displayName || 'Aadrsh';
        const email = user.email || '';
        const initial = name.charAt(0).toUpperCase();
 
        document.getElementById('sidebarName').textContent  = name;
        document.getElementById('sidebarEmail').textContent = email;
        document.getElementById('sidebarAvatar').textContent = initial;
      }
    });
 
    // ✅ Logout
    window.logout = async function () {
      await signOut(auth);
      window.location.href = 'index.html';
    };

 

    // Dark mode
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
 
    function toggleTheme() {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      const btn = document.getElementById('themeBtn');
      if (btn) btn.textContent = next === 'dark' ? '☀️' : '🌙';
    }
 
    window.addEventListener('DOMContentLoaded', () => {
      const btn = document.getElementById('themeBtn');
      if (btn) btn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
    });
 
    // Sidebar open/close
    function openSidebar() {
      document.getElementById('sidebar').classList.add('open');
      document.getElementById('sidebarOverlay').classList.add('open');
      document.body.style.overflow = 'hidden';
    }
 
    function closeSidebar() {
      document.getElementById('sidebar').classList.remove('open');
      document.getElementById('sidebarOverlay').classList.remove('open');
      document.body.style.overflow = '';
    }
 
    // Close on ESC key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeSidebar();
    });