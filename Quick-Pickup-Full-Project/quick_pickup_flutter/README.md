# Quick Pickup Flutter Mobile App

## Requirements
- Flutter SDK (stable)
- Android Studio / Android SDK for Android emulator or device
- Xcode on macOS for iOS builds (iOS builds cannot be produced on Windows)

## Create platform folders and run
Open this folder in VS Code terminal and run:

```bash
flutter create --platforms=android,ios .
flutter pub get
flutter run
```

To run in Chrome:
```bash
flutter create --platforms=web .
flutter run -d chrome
```

The app includes a food catalogue, category filters, search, cart, order placement, order history and profile screen. It uses in-memory demo data; closing/restarting the app resets the data.
