function onGoogleLogin(response) {
  const decoded = jwt_decode(response.credential);

  document.getElementById('user-name').textContent = decoded.name;
  document.getElementById('user-email').textContent = decoded.email;

  document.getElementById('user-details').classList.remove('hidden');
  document.querySelector('.g_id_signin').style.display = 'none';
}

// Load JWT decode library
const script = document.createElement("script");
script.src = "https://cdn.jsdelivr.net/npm/jwt-decode@3.1.2/build/jwt-decode.min.js";
document.head.appendChild(script);
