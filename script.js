const API_URL = "https://ddmbdufsvmzufzyjczfr.supabase.co";
const API_KEY = "sb_secret_Qt6AT4NLcInitFG54Xe2fA_JwW9YlTp";

let currentUser = "";

function loadUser() {
  currentUser = document.getElementById("username").value;
  document.getElementById("userTitle").innerText = currentUser + "'s Links";
  document.getElementById("app").style.display = "block";
  fetchLinks();
}

async function fetchLinks() {
  const res = await fetch(API_URL + "?user=eq." + currentUser, {
    headers: { apikey: API_KEY }
  });
  const data = await res.json();
  const list = document.getElementById("linkList");
  list.innerHTML = "";
  data.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `<a href="${item.url}" target="_blank">${item.url}</a>`;
    list.appendChild(li);
  });
}

async function saveLink() {
  const url = document.getElementById("linkInput").value;
  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: API_KEY
    },
    body: JSON.stringify({ user: currentUser, url: url })
  });
  fetchLinks();
}
