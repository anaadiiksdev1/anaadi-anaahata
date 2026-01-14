# Walkthrough: Hosting Anaadi Anaahata on Firebase

This walkthrough guides you through the process of taking your local bhajan project and making it accessible globally on the internet.

## 1. Project Configuration
I have already prepared the `firebase.json` configuration file in your project root. This file tells Firebase:
- Which folder to upload (the entire project directory).
- Which files to ignore.
- How to handle routing (ensuring `index.html` is the entry point).

## 2. Setting up Firebase
Since I don't have direct access to your Firebase account or local Node.js environment, you will need to perform the final "link" and "push":

### Preparation
- Create a project in the [Firebase Console](https://console.firebase.google.com/) labeled **"Anaadi Anaahata"**.
- Note down your **Project ID**.

### Local Commands
1. Navigate to your project folder:
   ```bash
   cd /home/anaadi/.gemini/antigravity/scratch/anaadi-anaahata
   ```
2. Link your local folder to your Firebase project:
   ```bash
   firebase use --add <your-project-id>
   ```
3. Upload your files:
   ```bash
   firebase deploy
   ```

## 3. Post-Deployment
Your project will then be live at your Firebase sub-domain. You can also connect a custom domain (like `anaadianaahata.org`) via the Firebase Hosting dashboard.

## 4. Maintenance
Whenever you add new bhajans or update the design:
1. Save your changes.
2. Run `firebase deploy` again.
