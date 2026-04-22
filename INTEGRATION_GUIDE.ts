/**
 * Integration Guide for iOS Native Features in Cocos Creator
 * 
 * This file provides step-by-step instructions for integrating iOS native features
 */

// MARK: - 1. SETUP FIREBASE

/*
 Step 1: Download GoogleService-Info.plist from Firebase Console
 Step 2: Add to Xcode project
 Step 3: Add to target membership
 Step 4: Initialize in AppDelegate (see AppDelegateSetup.swift)
 */

// Example: Logging events
// NativeManager.firebase.logEvent('level_start', { level: 1 });

// MARK: - 2. SETUP ADMOB

/*
 Step 1: Create app in AdMob console
 Step 2: Create ad units (Banner, Interstitial, Rewarded)
 Step 3: Use test IDs during development:
   - Banner: ca-app-pub-3940256099942544/6300978111
   - Interstitial: ca-app-pub-3940256099942544/4411468910
   - Rewarded: ca-app-pub-3940256099942544/1712485313
 Step 4: Update Info.plist with SKAdNetworkItems
 */

// Example: Loading banner ad
// NativeManager.ads.loadBannerAd('ca-app-pub-3940256099942544/6300978111');

// MARK: - 3. SETUP SOCIAL LOGIN

/*
 Apple Sign In (Built-in, no setup needed beyond iOS 13+)
 
 Google Sign In:
   - Add GoogleSignIn SDK via CocoaPods
   - Configure in Google Cloud Console
   - Add custom URL scheme to Info.plist
   
 Facebook:
   - Add FBSDKLoginKit via CocoaPods
   - Configure in Facebook Developers
   - Add URL scheme and LSApplicationQueriesSchemes
 */

// MARK: - 4. SETUP IN-APP PURCHASES

/*
 Step 1: Create products in App Store Connect
 Step 2: Use StoreKit (built-in)
 Step 3: Request product info
 */

// Example: IAP
// NativeManager.iap.requestProducts(['com.game.coins.100']);

// MARK: - 5. SETUP DEVICE PERMISSIONS

/*
 Add required keys to Info.plist:
 
 <key>NSCameraUsageDescription</key>
 <string>Camera access needed for video features</string>
 
 <key>NSPhotoLibraryUsageDescription</key>
 <string>Photo library access needed</string>
 
 <key>NSMicrophoneUsageDescription</key>
 <string>Microphone access needed for voice features</string>
 
 <key>NSLocationWhenInUseUsageDescription</key>
 <string>Location access needed</string>
 */

// Example: Request permission
// NativeManager.device.requestCameraPermission();

// MARK: - 6. GDPR COMPLIANCE

/*
 The GDPR handler automatically:
 - Shows consent popup on first app launch
 - Stores consent in UserDefaults
 - Allows user to view privacy policy
 */

// Example: Show GDPR popup
// NativeManager.gdpr.showGDPRPopup();

// MARK: - USAGE EXAMPLES

/*
 
 // Social Login
 NativeManager.social.signInWithApple();
 NativeManager.social.logout();
 
 // Ads
 NativeManager.ads.loadBannerAd(adUnitId);
 NativeManager.ads.loadInterstitialAd(adUnitId);
 NativeManager.ads.loadRewardedAd(adUnitId);
 
 // Firebase
 NativeManager.firebase.logEvent('purchase', { 
   item_id: 'coins_100', 
   price: 0.99 
 });
 NativeManager.firebase.setUserId('user123');
 
 // IAP
 NativeManager.iap.purchaseProduct('com.game.coins.100');
 NativeManager.iap.restorePurchases();
 
 // Device
 const deviceInfo = {
   name: NativeManager.device.getDeviceName(),
   model: NativeManager.device.getDeviceModel(),
   os: NativeManager.device.getOSVersion()
 };
 
 // Text to Speech
 NativeManager.tts.speak('Hello World');
 
 // Haptics
 NativeManager.vibration.vibrate('medium');
 
 // Share
 NativeManager.share.shareText('Check out my game!');
 NativeManager.share.shareViaWhatsApp('Hey, download this game!');
 
 // Clipboard
 NativeManager.clipboard.copyToClipboard('Check this out');
 
 // Toast
 NativeManager.toast.show('Saved successfully!', 2.0);
 
 // Rate Us
 NativeManager.rateUs.showRateDialog();
 
 // GDPR
 NativeManager.gdpr.showGDPRPopup();
 
 */

// MARK: - REQUIRED INFO.PLIST ENTRIES

/*
 <dict>
   <!-- Camera -->
   <key>NSCameraUsageDescription</key>
   <string>Camera access is required</string>
   
   <!-- Photos -->
   <key>NSPhotoLibraryUsageDescription</key>
   <string>Photo library access is required</string>
   <key>NSPhotoLibraryAddUsageDescription</key>
   <string>We need to save photos</string>
   
   <!-- Microphone -->
   <key>NSMicrophoneUsageDescription</key>
   <string>Microphone access is required</string>
   
   <!-- Location -->
   <key>NSLocationWhenInUseUsageDescription</key>
   <string>Location is needed</string>
   <key>NSLocationAlwaysAndWhenInUseUsageDescription</key>
   <string>Location is needed</string>
   
   <!-- URLs for social login -->
   <key>LSApplicationQueriesSchemes</key>
   <array>
     <string>fbapi</string>
     <string>fb-messenger-share</string>
     <string>whatsapp</string>
     <string>comgooglemaps</string>
   </array>
   
   <!-- URL Schemes for app -->
   <key>CFBundleURLTypes</key>
   <array>
     <dict>
       <key>CFBundleURLSchemes</key>
       <array>
         <string>fb123456789</string>
         <string>com.googleusercontent.apps.YOUR_APP_ID</string>
       </array>
     </dict>
   </array>
 </dict>
 */

// MARK: - XCODE BUILD SETTINGS

/*
 - Minimum iOS Deployment Target: 13.0
 - Enable Swift: YES
 - Other Linker Flags: -lc++
 - Swift Language Version: 5.0+
 */

// MARK: - COMMON ISSUES & SOLUTIONS

/*
 1. "NativeHandler not found" error
    - Make sure NativeHandler.swift is added to Xcode target
    - Check that all handler files are in target membership
    - Run clean build folder (Cmd+Shift+K)
 
 2. AdMob ads not showing
    - Check that ad unit IDs are correct
    - Verify Info.plist has SKAdNetworkItems
    - Use test ad IDs during development
 
 3. Firebase not initialized
    - Download GoogleService-Info.plist from Firebase Console
    - Add to Xcode project
    - Ensure FirebaseApp.configure() is called in AppDelegate
 
 4. Social login failing
    - Check URL schemes in Info.plist
    - Verify app ID and secrets in provider consoles
    - Check bundle ID matches in provider settings
 
 5. Permissions not working
    - Ensure Info.plist has required usage description keys
    - Test on real device (simulator limitations)
    - Check that bundleID matches provisioning profile
 */

export {};  // Empty export for TypeScript
