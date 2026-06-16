# MemoryPal 📱

**MemoryPal** is an React-native Expo-powered mobile app that helps caregivers and patients manage health information, medication reminders, AI chat assistance, and now includes a **camera‑based person identification** feature.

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

<img width="100" height="200" alt="Screenshot_2026-06-16-17-36-51-30_f73b71075b1de7323614b647fe394240" src="https://github.com/user-attachments/assets/a781527a-922b-454d-9bbd-8eb407e2e9b6" />
<img width="100" height="200" alt="Screenshot_2026-06-16-17-38-44-83_f73b71075b1de7323614b647fe394240" src="https://github.com/user-attachments/assets/da625e7f-4cf9-402b-8a15-8a662e5a4f26" />
<img width="100" height="200" alt="Screenshot_2026-06-16-17-38-56-45" src="https://github.com/user-attachments/assets/605c99a5-c7fd-49bd-8e57-7a0f10ad4fc4" />
<img width="100" height="200" alt="Screenshot_2026-06-16-17-39-18-38" src="https://github.com/user-attachments/assets/944de783-9480-4178-98ce-ea7f7f107d6f" />
<img width="100" height="200" alt="Screenshot_2026-06-16-17-39-23-00_f73b71075b1de7323614b647fe394240" src="https://github.com/user-attachments/assets/7b5618a9-5e41-4be0-afae-872bffaea23c" />
<img width="100" height="200" alt="Screenshot_2026-06-16-17-39-35-59" src="https://github.com/user-attachments/assets/e170b617-a77e-437d-94ed-86aba6ea1712"/> 
<img width="100" height="200" alt="Screenshot_2026-06-16-17-40-32-42_f73b71075b1de7323614b647fe394240" src="https://github.com/user-attachments/assets/7f54dda2-242f-4172-ac95-9b876a0df614" />
<img width="100" height="200" alt="Screenshot_2026-06-16-17-40-52-52" src="https://github.com/user-attachments/assets/c059b4ae-430e-45b5-9e45-8b9c5fd8519b" />
<img width="100" height="200" alt="Screenshot_2026-06-16-17-41-10-31_f73b71075b1de7323614b647fe394240" src="https://github.com/user-attachments/assets/3e284fa6-948d-442b-a8f6-b2198024d0f4" />
<img width="100" height="200" alt="Screenshot_2026-06-16-17-41-16-47_f73b71075b1de7323614b647fe394240" src="https://github.com/user-attachments/assets/17f575a2-a752-472f-aa0c-0bb025418519" />
<img width="100" height="200" alt="Screenshot_2026-06-16-17-42-44-94_f73b71075b1de7323614b647fe394240" src="https://github.com/user-attachments/assets/018afae4-da9f-451b-9c16-4279c55d6add" />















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
