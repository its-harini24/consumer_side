# Quick Pickup – Flutter Mobile App + Web Admin Dashboard

This ZIP contains two runnable frontend projects.

## 1) Flutter mobile app
Folder: `quick_pickup_flutter`

In VS Code terminal:
```bash
cd quick_pickup_flutter
flutter create --platforms=android,ios .
flutter pub get
flutter run
```
For Chrome:
```bash
flutter create --platforms=web .
flutter run -d chrome
```

## 2) Web admin dashboard
Folder: `quick_pickup_admin`

Open `index.html` in a browser, or open the folder in VS Code and choose **Open with Live Server**.

## Requirements
- Install Flutter SDK and add Flutter to PATH.
- Install VS Code Flutter and Dart extensions.
- Android builds require Android Studio / Android SDK.
- iOS builds require macOS and Xcode.

## Current project scope
Both projects are working frontend demonstrations with sample data and local in-memory state. They do not yet share data. For a production app, add a backend (for example Firebase or Node.js + MongoDB), authentication, database rules, secure payment integration and push notifications. No real payments are processed.

## Settings page
Both the Flutter app and web admin now include Settings. Mobile settings include profile editing, notification toggles, app-wide dark mode, language selection, help/about and demo logout. Admin settings include profile fields, preferences, dashboard dark mode, password form validation and help/about. Settings are demo-level/local; secure authentication and server persistence require backend integration.
