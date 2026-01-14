---
description: Deploy Anaadi Anaahata to Firebase Hosting
---

Follow these steps to make your site live on the internet!

### 1. Install Firebase Tools
If you haven't already, install the Firebase CLI on your computer:
// turbo
```bash
npm install -g firebase-tools
```

### 2. Log in
Login to your Google account associated with Firebase:
```bash
firebase login
```

### 3. Connect and Deploy
Run these commands from inside your project folder (`/home/anaadi/.gemini/antigravity/scratch/anaadi-anaahata`):

// turbo
```bash
firebase use --add anaadi-anaahata
```

// turbo
```bash
firebase deploy
```

### 4. Visit your site!
Once finished, your site will be at:
- [https://anaadi-anaahata.web.app](https://anaadi-anaahata.web.app)
- [https://anaadi-anaahata.firebaseapp.com](https://anaadi-anaahata.firebaseapp.com)
