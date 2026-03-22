# 🔐 Secret Calculator Vault (Backend)

Welcome to the heart of the **Secret Calculator Vault**! This is a secure, high-performance backend that powers a stealthy mobile app. While it looks like a normal calculator on the outside, this server protects your most private images, videos, and files on the inside.

---

## 🎯 GOALS
- **Stealth Protection**: Disguise private data behind a functional calculator.
- **Bank-Grade Security**: Use industry-standard hashing and encryption.
- **Seamless Sync**: Cloud-based storage ensures your vault is always accessible.
- **Privacy First**: Strict authentication layers for every single request.

---

## 🏗️ TECH STACK
- **Language**: Node.js (v18+)
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Auth**: JWT (JSON Web Tokens)
- **Security**: Bcrypt.js (Password Salting & Hashing)
- **Storage**: Cloudinary (Cloud Media Hosting)
- **Uploads**: Multer (File Stream Handling)
- **Platform**: Hosted on **Render**

---

## 📂 FOLDER STRUCTURE
```text
backend/
├── controllers/      # Handlers for API logic (Login, Uploads, etc.)
├── middleware/       # Security gatekeepers (Token validation)
├── models/           # Database blueprints (Schemas)
├── routes/           # URL Paths (API Endpoint definitions)
├── .env              # SECRET KEYS (Hidden from public)
├── index.js          # The main engine (Entry point)
└── package.json      # Project dependencies and scripts
```

---

## ⚙️ INSTALLATION GUIDE

### 1. Clone the repository
```bash
git clone https://github.com/Sibi-2006/Calculator-backend.git
cd backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup Environment Variables (`.env`)
Create a file named `.env` in the root of the `backend` folder and add the following:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_session_key

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

> [!WARNING]
> ⚠️ **IMPORTANT**: Never commit your `.env` file to GitHub! It contains your private database and cloud keys.

### 4. Run the server
```bash
# Start in development mode (auto-refresh)
npm run dev
```

**Expected Output:**
- `Server running on http://localhost:5000`
- `MongoDB Connected Successfully`

---

## 🔌 API ENDPOINTS

### 🔐 Auth Routes (`/api/auth`)
- `POST /setup` → Create your secret account
- `POST /login` → Unlock the vault and get a session token
- `PUT /update-password` → Change your vault PIN
- `DELETE /clear-vault` → Wipe all data permanently (Self-destruct)

### 📁 Media Routes (`/api/media`)
- `GET /` → Retrieve all items in your vault
- `POST /upload` → Add a new photo/video/file to the cloud
- `DELETE /:id` → Permanently remove a file by its ID

---

## 🔒 SECURITY FEATURES
- **One-Way Hashing**: PINs are never saved as text. We use `bcrypt` to salt and hash them.
- **JWT Protection**: Every vault request requires a "digital passport" (token) to prove identity.
- **Middleware Guard**: Custom gates block any unauthenticated intruders.
- **HTTPS Ready**: All data is encrypted during transit.

---

## ☁️ DEPLOYMENT
This backend is live and actively serving requests!

**Live API URL:**
[https://calculator-backend-kncu.onrender.com](https://calculator-backend-kncu.onrender.com)

---

## 🧠 HOW IT WORKS (THE FLOW)
1. **The Entry**: User inputs their PIN in the calculator app.
2. **The Passport**: Backend verifies the PIN and issues a **JWT Token**.
3. **The Vault**: The app uses this token to request media.
4. **The Cloud**: Photos go to **Cloudinary** for safety, while their locations go to **MongoDB** for quick retrieval.

---

## 🚀 FUTURE IMPROVEMENTS
- 🔐 **Zero-Knowledge Encryption**: Local device-only encryption keys.
- 📁 **Folder Organization**: Categorize files into custom albums.
- 👆 **Biometrics**: Support for FaceID/Fingerprint login extension.
- 📄 **PDF Viewer**: Native in-app document previews.

---

## 🤝 CONTRIBUTING
Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

---

## 📜 LICENSE
Distributed under the **MIT License**. See `LICENSE` for more information.
