# SmartPortal OIDC SPA

This project is a simple **Single Page Application (SPA)** built using HTML, CSS, and JavaScript. It demonstrates **OpenID Connect (OIDC)** authentication via **Google Sign-In**, and displays minimal user information such as the name and email after successful login.

---

## 📌 Project Overview

- 🔒 OIDC Authentication via Google (OAuth 2.0)
- 🧾 Displays basic demographic info (name and email)
- 💡 Pure HTML, CSS, and JavaScript (no frameworks)
- 📁 Simple, clean structure for fast setup and deployment

---

## 📁 Folder Structure

```
oidc-portal-app-v2/
├── login.html            # Main HTML page with Google Login
├── styles.css            # Basic styling
└── login-handler.js      # Logic to handle Google OAuth response
```

---

## 🧑‍💻 How to Run the Project Locally

### 🔧 Requirements

- A valid **Google OAuth Client ID**
- Python 3 (for serving static files), or any static file server

---

### 🚀 Steps to Run

1. **Replace Client ID**

   In `login.html`, replace the placeholder with your real Client ID:
   ```html
   <div id="g_id_onload"
        data-client_id="803597771783-shicbb7hqaq26e87qbqn66jks5671rkc.apps.googleusercontent.com"
        data-callback="onGoogleLogin">
   </div>
   ```

2. **Start a local server**

   Using Python:
   ```bash
   cd oidc-portal-app-v2
   python -m http.server 5173
   ```

3. **Open in browser**

   Visit:
   ```
   http://localhost:5173/login.html
   ```

4. **Login with Google**

   You will be prompted to sign in and then see your name and email displayed.

---

## 🔐 How to Get a Google Client ID

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (e.g., `SmartPortal Project`)
3. Configure OAuth consent screen
   - User type: External
   - Fill app details and scopes
4. Go to **APIs & Services > Credentials**
   - Click **Create Credentials > OAuth client ID**
   - Choose: Web Application
   - Add authorized JavaScript origin:
     ```
     http://localhost:5173
     ```
   - Copy the generated **Client ID**

---

## 📸 Example Output

After successful login, you'll see output like:

```
👤 Full Name: John Doe
📧 Email: johndoe@gmail.com
```

---

## 📦 GitHub Instructions

To push this to a GitHub repository:

```bash
git init
git add .
git commit -m "Initial commit - OIDC SPA"
git remote add origin https://github.com/chandukolla123/oidc-portal-app-v2.git
git branch -M main
git push -u origin main
```

---