# Deploying to Firebase Hosting

Your **Anaadi Anaahata** project is now linked to the Firebase project: **anaadi-anaahata**.

## Automated Deployment
I've created a workflow for you! You can run it by selecting the "Deploy" workflow or by running the following commands in your terminal:

### Step-by-Step Instructions

1. **Install Firebase CLI** (if you haven't):
   ```bash
   npm install -g firebase-tools
   ```

2. **Login**:
   ```bash
   firebase login
   ```

3. **Deploy**:
   Since I've already configured `.firebaserc` and `firebase.json` for you, just run:
   ```bash
   firebase deploy
   ```

## Your Live Website
Once deployed, your bhajans will be live at:
- [https://anaadi-anaahata.web.app](https://anaadi-anaahata.web.app)
- [https://anaadi-anaahata.firebaseapp.com](https://anaadi-anaahata.firebaseapp.com)

---
*Note: I've also removed the SPA rewrites in `firebase.json` so that all your pages like `bhajans.html` and `ragas.html` work correctly as direct links.*

