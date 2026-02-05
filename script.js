// Users & Rooms Data
const users = [
  { username: "aisha", password: "1234", role: "Aisha" },
  { username: "student", password: "1111", role: "Student" }
];

const rooms = [
  {
    number: "A1",
    type: "Single Room",
    features: "Private bathroom, WiFi",
    price: 50,
    img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b" // single bedroom
  },
  {
    number: "A2",
    type: "Double Room",
    features: "Bathroom, AC, WiFi",
    price: 90,
    img: "https://images.unsplash.com/photo-1590490360182-c33d57733427" // double bedroom
  },
  {
    number: "B1",
    type: "Family Room",
    features: "2 Beds, Bathroom, WiFi",
    price: 120,
    img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a" // family bedroom
  },
  {
     number: "B2",
    type: "Deluxe Room",
    features: "Luxury, AC, WiFi",
    price: 150,
    img: "https://images.unsplash.com/photo-1540518614846-7eded433c457"
  }
];


// Navigation Function
function showPage(id) {
  document.querySelectorAll(".container").forEach(p => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  if (id === "rooms") displayRooms();
}

// Display Rooms
function displayRooms() {
  const list = document.getElementById("roomList");
  list.innerHTML = rooms.map(r => `
    <div class="room-card">
      <img src="${r.img}" alt="${r.type}">
      <h3>${r.type}</h3>
      <p>${r.features}</p>
      <span>$${r.price} per night</span>
    </div>
  `).join("");
}

// Login Function
function login() {
  const u = document.getElementById("username").value.trim();
  const p = document.getElementById("password").value.trim();
  const msg = document.getElementById("msg");

  if (!u || !p) {
    msg.style.color = "red";
    msg.textContent = "Please fill all fields";
    return;
  }

  const found = users.find(user => user.username === u && user.password === p);
  msg.style.color = found ? "green" : "red";
  msg.textContent = found ? `Login Successful! Welcome ${found.role}` : "Invalid Username or Password";
}

// Contact Message
function sendMessage() {
  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const message = document.getElementById("contactMessage").value.trim();
  const msg = document.getElementById("contactMsg");

  if (!name || !email || !message) {
    msg.style.color = "red";
    msg.textContent = "Please fill all fields before sending your message.";
    return;
  }

  msg.style.color = "green";
  msg.textContent = `Thank you, ${name}! Your message has been sent.`;
  ["contactName","contactEmail","contactMessage"].forEach(id => document.getElementById(id).value = "");
}

// Event Listeners
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("loginBtn").addEventListener("click", login);
  document.getElementById("sendMsgBtn").addEventListener("click", sendMessage);
});