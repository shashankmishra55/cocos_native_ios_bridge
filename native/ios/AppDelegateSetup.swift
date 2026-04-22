import UIKit
import FirebaseCore

/**
 * AppDelegate extension for native iOS setup
 * Add this to your existing AppDelegate.swift
 */

extension AppDelegate {
    
    /// Initialize Firebase and native handlers
    func setupNativeHandlers() {
        // Initialize Firebase
        if FirebaseApp.app() == nil {
            FirebaseApp.configure()
        }
        
        // Initialize main native handler (initializes all sub-handlers)
        _ = NativeHandler.shared
        
        // Setup the JavaScript bridge (if using JSContext)
        // Uncomment if integrating with custom JavaScript context
        // if let jsContext = JSContext(...) {
        //     NativeJavaScriptBridge.shared.initializeBridge(with: jsContext)
        // }
        
        // For Cocos Creator, use the Cocos bridge
        CocosBridge.setupNativeHandlers()
        
        NSLog("Native handlers initialized successfully")
    }
    
    /// Handle remote notifications received
    func application(_ application: UIApplication,
                     didReceiveRemoteNotification userInfo: [AnyHashable: Any],
                     fetchCompletionHandler completionHandler: @escaping (UIBackgroundFetchResult) -> Void) {
        
        // Handle notification
        if let title = userInfo["title"] as? String,
           let body = userInfo["body"] as? String {
            NSLog("Remote notification received: \(title) - \(body)")
        }
        
        completionHandler(.newData)
    }
    
    /// Handle notification from app in foreground
    func userNotificationCenter(_ center: UNUserNotificationCenter,
                               willPresent notification: UNNotification,
                               withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void) {
        
        let userInfo = notification.request.content.userInfo
        
        // Broadcast to game via NativeManager listeners
        if let title = userInfo["title"] as? String {
            NSLog("Notification in foreground: \(title)")
        }
        
        completionHandler([.banner, .sound, .badge])
    }
}

/**
 * Sample implementation in AppDelegate
 */
/*
@main
class AppDelegate: UIResponder, UIApplicationDelegate {

    func application(_ application: UIApplication,
                     didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        
        // Setup native handlers
        setupNativeHandlers()
        
        // Request notification permissions
        UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound, .badge]) { granted, error in
            if granted {
                DispatchQueue.main.async {
                    application.registerForRemoteNotifications()
                }
            }
        }
        
        return true
    }

    func applicationDidBecomeActive(_ application: UIApplication) {
        // Check GDPR consent on app launch
        if !GDPRHandler.shared.hasConsentedToGDPR() {
            GDPRHandler.shared.showGDPRPopup()
        }
    }

    // MARK: UISceneDelegate

    func application(_ application: UIApplication,
                     configurationForConnecting connectingSceneSession: UISceneSession,
                     options: UISceneConnectionOptions) -> UISceneConfiguration {
        return UISceneConfiguration(name: "Default Configuration", sessionRole: connectingSceneSession.role)
    }
}
*/
