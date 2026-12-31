# Plainora — Flutter & Firebase Mobile App (Android)

This folder (`plainora_flutter/`) contains the complete **Plainora** Flutter + Firebase mobile application architecture, separate from the existing React web app.

## 1. Prerequisites
Install on your computer:
- [Flutter SDK](https://docs.flutter.dev/get-started/install) (`>=3.3.0`)
- Android Studio / Android SDK
- Node.js & Firebase CLI (`npm install -g firebase-tools`)
- FlutterFire CLI (`dart pub global activate flutterfire_cli`)

## 2. Create & Configure Firebase
1. Create a project at [https://console.firebase.google.com/](https://console.firebase.google.com/).
2. Enable **Authentication → Sign-in method → Email/Password**.
3. Enable **Cloud Firestore Database**.
4. Inside `plainora_flutter/`, run:
   ```bash
   flutterfire configure
   ```
   This generates `lib/firebase_options.dart` and downloads `android/app/google-services.json`.
5. Deploy the secure Firestore rules:
   ```bash
   firebase deploy --only firestore:rules
   ```
6. To make a user an Admin, open **Firestore → `users` → `<uid>`** and set `role` to `"admin"`.

## 3. Install Packages & Run
```bash
cd plainora_flutter
flutter pub get
flutter run
```

## 4. Build Android APK
```bash
flutter build apk --release
```
The release APK will be generated at:
`build/app/outputs/flutter-apk/app-release.apk`
