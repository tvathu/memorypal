# MemoryPal 📱

**MemoryPal** is an Expo-powered mobile app that helps caregivers and patients manage health information, medication reminders, AI chat assistance, and now includes a **camera‑based person identification** feature.

---

## 🎯 What we added

- **Identify Person button** on the Patient Home screen that opens a camera view (`/(patient)/camera`).
- Camera screen requests permission via `expo-camera` and shows a simple capture button.
- UI styling for the new button using the existing design system (brand colors, shadows, rounded corners).
- Updated documentation (this README) with step‑by‑step setup instructions and placeholders for you to upload screenshots.

---

## 🚀 Getting started

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Install the camera module** (already added)
   ```bash
   npm install expo-camera --save-exact
   ```
3. **Run the app**
   ```bash
   npx expo start
   ```
   - Choose a device/emulator or scan the QR code with Expo Go.

---

## 📸 Screenshots

*Upload screenshots of the following screens to the `screenshots/` folder in the repo and replace the placeholder images below.*

| Screen | Screenshot |
|--------|------------|
| Patient Home (Identify Person button) | ![Patient Home](screenshots/patient_home.png) |
| Camera screen (permission prompt) | ![Camera Screen](screenshots/camera_screen.png) |
| Capture success alert | ![Success Alert](screenshots/capture_success.png) |

---

## 📂 Project structure (relevant parts)

```
src/
 ├─ app/
 │   ├─ (patient)/
 │   │   ├─ home.tsx          # Patient Home screen (new button added)
 │   │   └─ camera.tsx        # New CameraScreen component
 │   └─ (auth)/welcome.tsx    # Login / welcome screen
 └─ components/…            # UI components used throughout the app
```

---

## 🛠️ Development notes

- The camera permission is requested on component mount using `Camera.useCameraPermissions()`.
- If permission is denied, an alert informs the user.
- The button style (`identifyButton`) matches the app’s brand and uses `Shadow.card` for a subtle elevation effect.
- Make sure to run `expo start --clear` after installing new native modules to clear the Metro cache.

---

## 📦 Dependencies

- `expo-camera` – provides camera access and permission hooks.
- Existing UI libraries (`@expo/ui`, `react-native-safe-area-context`, etc.) are unchanged.

---

## 📄 License

This project is licensed under the MIT License – see the `LICENSE` file for details.

---

*Feel free to open issues or submit pull requests for further improvements!*
