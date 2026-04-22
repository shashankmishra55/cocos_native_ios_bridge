# iOS Native Integration for Cocos Creator

This project provides a complete iOS native integration layer for Cocos Creator games, supporting all major iOS features.

## Architecture

```
assets/
├── scripts/
│   ├── native/
│   │   └── NativeManager.ts          # Main TypeScript bridge
│   └── NativeManagerExample.ts       # Usage examples
│
native/
└── ios/
    ├── NativeHandler.swift           # Base handler & reflection
    ├── SocialLoginHandler.swift      # Social login
    ├── AdsManagerHandler.swift       # AdMob & Unity Ads
    ├── FirebaseHandler.swift         # Firebase services
    ├── IAPHandler.swift              # In-App Purchases
    ├── DeviceManagerHandler.swift    # Device info & permissions
    ├── TextToSpeechHandler.swift     # Text to speech
    ├── RateUsHandler.swift           # Rate us dialog
    ├── ToastHandler.swift            # Toast notifications
    ├── ShareHandler.swift            # Sharing
    ├── VibrationHandler.swift        # Haptic feedback
    ├── ClipboardHandler.swift        # Clipboard operations
    └── GDPRHandler.swift             # GDPR compliance
```

## Features

### 1. Social Login
- **Apple Sign In** - Native Sign in with Apple
- **Google Sign In** - Requires Google SDK
- **Facebook Sign In** - Requires Facebook SDK

```typescript
NativeManager.social.signInWithApple();
NativeManager.social.signInWithGoogle();
NativeManager.social.signInWithFacebook();
NativeManager.social.logout();
```

### 2. Ads Manager
- **AdMob** - Banner, Interstitial, Rewarded ads
- **Unity Ads** - Support for Unity Ads network

```typescript
// AdMob Banner
NativeManager.ads.loadBannerAd(adUnitId, 'bottom');
NativeManager.ads.showBannerAd();
NativeManager.ads.hideBannerAd();

// Interstitial
NativeManager.ads.loadInterstitialAd(adUnitId);
NativeManager.ads.showInterstitialAd();

// Rewarded
NativeManager.ads.loadRewardedAd(adUnitId);
NativeManager.ads.showRewardedAd();
```

### 3. Firebase
- **Notifications** - Push notifications via FCM
- **Analytics** - Event tracking and user properties
- **Crashlytics** - Crash reporting

```typescript
// Notifications
NativeManager.firebase.requestNotificationPermission();
NativeManager.firebase.subscribeToTopic('news');

// Analytics
NativeManager.firebase.logEvent('level_complete', { level: 1, score: 100 });
NativeManager.firebase.setUserId('user123');
NativeManager.firebase.setUserProperty('pro', 'subscription');

// Crashlytics
NativeManager.firebase.logCrashMessage('Important log');
NativeManager.firebase.setCrashKey('level', '5');
```

### 4. In-App Purchases (IAP)
```typescript
NativeManager.iap.requestProducts(['com.game.coins.100', 'com.game.coins.500']);
NativeManager.iap.purchaseProduct('com.game.coins.100');
NativeManager.iap.restorePurchases();
NativeManager.iap.isProductPurchased('com.game.coins.100');
NativeManager.iap.getProductPrice('com.game.coins.100');
```

### 5. Device Manager
- **Permissions** - Camera, Photo Library, Microphone, Location
- **Device Info** - Name, Model, OS Version, Device ID
- **Storage** - Available and total storage
- **Screen** - Width, height, DPI scale

```typescript
// Permissions
NativeManager.device.requestCameraPermission();
NativeManager.device.requestPhotoLibraryPermission();
NativeManager.device.requestMicrophonePermission();

// Device Info
const name = NativeManager.device.getDeviceName();
const model = NativeManager.device.getDeviceModel();
const osVersion = NativeManager.device.getOSVersion();
const deviceId = NativeManager.device.getDeviceId();

// Storage
const available = NativeManager.device.getAvailableStorage();
const total = NativeManager.device.getTotalStorage();

// Screen
const width = NativeManager.device.getScreenWidth();
const height = NativeManager.device.getScreenHeight();
const scale = NativeManager.device.getScreenScale();
```

### 6. Text to Speech
```typescript
NativeManager.tts.speak('Hello World', 'en-US', 1.0);
NativeManager.tts.pause();
NativeManager.tts.resume();
NativeManager.tts.stop();

const languages = NativeManager.tts.getAvailableLanguages();
```

### 7. Rate Us
```typescript
NativeManager.rateUs.showRateDialog();
NativeManager.rateUs.openAppStore('1234567890');
```

### 8. Toast Notifications
```typescript
NativeManager.toast.show('Message', 2.0);
NativeManager.toast.showShort('Short message');
NativeManager.toast.showLong('Long message');
```

### 9. Share
```typescript
NativeManager.share.shareText('Check this out!');
NativeManager.share.shareTextWithUrl('Check this', 'https://example.com');
NativeManager.share.shareImage('/path/to/image.png');
NativeManager.share.shareViaWhatsApp('Hey, check this game!');
NativeManager.share.shareViaFacebook('Amazing game!');
NativeManager.share.shareNative('Share with native menu');
```

### 10. Vibrations
```typescript
NativeManager.vibration.vibrate('light');      // light, medium, heavy
NativeManager.vibration.vibrateLight();
NativeManager.vibration.vibrateMedium();
NativeManager.vibration.vibrateHeavy();
NativeManager.vibration.vibratePattern([100, 100, 100, 100]);  // vibrate, pause, vibrate...
```

### 11. Clipboard
```typescript
NativeManager.clipboard.copyToClipboard('Text to copy');
NativeManager.clipboard.copyUrlToClipboard('https://example.com');

const text = NativeManager.clipboard.pasteFromClipboard();
const hasContent = NativeManager.clipboard.hasContent();

NativeManager.clipboard.clear();
```

### 12. GDPR Compliance
```typescript
NativeManager.gdpr.showGDPRPopup();
NativeManager.gdpr.hasConsentedToGDPR();
NativeManager.gdpr.setGDPRConsent(true);
NativeManager.gdpr.showPrivacyPolicy('https://example.com/privacy');
```

## Setup Instructions

### 1. CocoaPods Setup (for iOS)

Create a `Podfile` in your iOS project:

```ruby
platform :ios, '13.0'

target 'CocosNativeDemo' do
  # Firebase
  pod 'Firebase/Core'
  pod 'Firebase/Messaging'
  pod 'Firebase/Analytics'
  pod 'Firebase/Crashlytics'

  # Ads
  pod 'Google-Mobile-Ads-SDK'

  # Social Login
  pod 'FBSDKLoginKit'
  pod 'GoogleSignIn'

  # In-App Purchases (built-in StoreKit)
end
```

Run `pod install` to install dependencies.

### 2. Swift Integration

1. Copy all Swift files from `native/ios/` to your iOS project
2. Make sure `NativeHandler.swift` is included in the Xcode target
3. Update your `AppDelegate.swift`:

```swift
import FirebaseCore

@main
class AppDelegate: UIResponder, UIApplicationDelegate {
    func application(_ application: UIApplication,
                     didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        
        // Initialize Firebase
        FirebaseApp.configure()
        
        // Initialize Native Handler
        NativeHandler.shared
        
        return true
    }
}
```

### 3. Cocos Integration

1. Copy `assets/scripts/native/NativeManager.ts` to your Cocos project
2. Use it in your game scripts:

```typescript
import NativeManager from './native/NativeManager';

export class GameManager {
    onLoad() {
        // Log game start event
        NativeManager.firebase.logEvent('game_started');
    }

    onButtonClick() {
        // Show toast
        NativeManager.toast.show('Button clicked!');
    }
}
```

## Platform-Specific Notes

### AdMob Test IDs
- Banner: `ca-app-pub-3940256099942544/6300978111`
- Interstitial: `ca-app-pub-3940256099942544/4411468910`
- Rewarded: `ca-app-pub-3940256099942544/1712485313`

### Required Info.plist Entries
```xml
<key>NSCameraUsageDescription</key>
<string>This app needs camera access</string>

<key>NSPhotoLibraryUsageDescription</key>
<string>This app needs photo library access</string>

<key>NSMicrophoneUsageDescription</key>
<string>This app needs microphone access</string>

<key>NSLocationWhenInUseUsageDescription</key>
<string>This app needs your location</string>
```

### Xcode Build Settings
- Minimum iOS Deployment Target: 13.0
- Enable Swift
- Link with `-lc++` for C++ compatibility

## Error Handling

All methods return void or specific return types. Handle errors via:

```typescript
// Check if feature is available
const deviceId = NativeManager.device.getDeviceId();
if (!deviceId) {
    console.error('Failed to get device ID');
}

// Check permission status
const status = NativeManager.device.checkCameraPermission();
if (status !== 'granted') {
    NativeManager.device.requestCameraPermission();
}
```

## Callbacks and Events

Some handlers support callbacks for asynchronous operations. You can set them in Swift:

```swift
// In SocialLoginHandler.swift
SocialLoginHandler.shared.onLoginSuccess = { provider, userData in
    print("User logged in with \(provider)")
}
```

## Performance Considerations

1. **Lazy Loading** - Handlers are initialized on first use
2. **Caching** - Device info is cached and updated on request
3. **Memory** - Ads are released after dismissal
4. **Threading** - All UI operations run on main thread

## Debugging

Enable logging by checking console output. All handlers log to NSLog:

```
[Cocos] Firebase event logged: level_complete
[NativeManager] NativeManager Example initialized
```

## License

This integration is provided as-is for use in Cocos Creator projects.

## Support for Android

For Android integration, refer to the Java-based handlers that use similar reflection pattern for communication with Cocos TypeScript code.
