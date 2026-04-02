// ===============================
// ADVERTISEMENT SLIDESHOW
// ===============================
let currentAd = 0;

function startAdSlider() {
  const ads = document.querySelectorAll(".ad-slider img");

  if (ads.length === 0) return;

  setInterval(() => {
    ads[currentAd].classList.remove("active");

    currentAd = (currentAd + 1) % ads.length;

    ads[currentAd].classList.add("active");
  }, 3000); // change every 3 seconds
}


// ===============================
// AUTO-FILL COLLEGE FROM CITY PAGE
// ===============================
window.onload = function () {

  // 🔥 START SLIDER
  startAdSlider();

  const selectedCollege = localStorage.getItem("selectedCollege");

  if (selectedCollege) {
    const collegeInput = document.getElementById("college");

    if (collegeInput) {
      collegeInput.value = selectedCollege;

      document.querySelector(".form-section").scrollIntoView({
        behavior: "smooth"
      });
    }

    localStorage.removeItem("selectedCollege");
  }
};


// ===============================
// SOUTH INDIA COLLEGES DATA
// ===============================
const colleges = [
  {
    name: "IISc Bangalore",
    city: "Bangalore",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "RV College of Engineering",
    city: "Bangalore",
    image: "https://rvce.edu.in/sites/default/files/styles/large/public/rvce-campus.jpg"
  },
  {
    name: "PES University",
    city: "Bangalore",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Christ University",
    city: "Bangalore",
    image: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "NIT Trichy",
    city: "Tamil Nadu",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Anna University",
    city: "Chennai",
    image: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "VIT Vellore",
    city: "Tamil Nadu",
    image: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Amrita University",
    city: "Coimbatore",
    image: "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Manipal Institute of Technology",
    city: "Karnataka",
    image: "https://images.unsplash.com/photo-1581093588401-22f2a9a1b6c2?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "SRM University",
    city: "Chennai",
    image: "https://images.unsplash.com/photo-1613896527026-f195d5c818ed?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "University of Hyderabad",
    city: "Hyderabad",
    image: "https://images.unsplash.com/photo-1580584126903-c17d41830450?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Osmania University",
    city: "Hyderabad",
    image: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Kerala University",
    city: "Kerala",
    image: "https://images.unsplash.com/photo-1607013251379-e6eecfffe234?auto=format&fit=crop&w=800&q=80"
  }
];


// ===============================
// SEARCH FUNCTION
// ===============================
function searchCollege() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const resultsContainer = document.getElementById("resultsContainer");

  resultsContainer.innerHTML = "";

  if (input === "") {
    resultsContainer.innerHTML = "<p style='text-align:center;'>Start typing to search colleges...</p>";
    return;
  }

  const filtered = colleges.filter(college =>
    college.name.toLowerCase().includes(input) ||
    college.city.toLowerCase().includes(input)
  );

  if (filtered.length === 0) {
    resultsContainer.innerHTML = "<p style='text-align:center;'>No colleges found</p>";
    return;
  }

  filtered.forEach(college => {
    const card = `
      <div class="college-card">
        <img src="${college.image}" 
             onerror="this.src='https://via.placeholder.com/300x160?text=College+Image'">
        <h3>${college.name}</h3>
        <p>${college.city}</p>
        <button onclick="applyCollege('${college.name}')">Apply</button>
      </div>
    `;
    resultsContainer.innerHTML += card;
  })
}


// ===============================
// APPLY FROM SEARCH
// ===============================
function applyCollege(college) {
  localStorage.setItem("selectedCollege", college);
  window.location.href = "index.html";
}


// ===============================
// FORM SUBMISSION (API)
// ===============================
function apply() {

  const data = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    course: document.getElementById("course").value.trim(),
    college: document.getElementById("college").value.trim()
  };

  if (!data.name || !data.email || !data.phone || !data.course || !data.college) {
    alert("Please fill all fields!");
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(data.email)) {
    alert("Enter a valid email!");
    return;
  }

  if (!/^[0-9]{10}$/.test(data.phone)) {
    alert("Enter a valid 10-digit phone number!");
    return;
  }

  fetch("http://localhost:5000/api/students/apply", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })
  .then(res => {
    if (!res.ok) throw new Error("Server error");
    return res.json();
  })
  .then(response => {
    alert(response.message || "Application submitted successfully!");

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("course").value = "";
    document.getElementById("college").value = "";
  })
  .catch(err => {
    console.error(err);
    alert("Server not running or error occurred!");
  });
}