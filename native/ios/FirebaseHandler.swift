import Foundation
import FirebaseCore
import FirebaseMessaging
import FirebaseAnalytics
import FirebaseCrashlytics

/// Handles Firebase: Notifications, Analytics, and Crashlytics
class FirebaseHandler: NSObject {
    static let shared = FirebaseHandler()
    
    var onNotificationReceived: ((String, [String: Any]) -> Void)?
    
    override private init() {
        super.init()
        initializeFirebase()
    }
    
    private func initializeFirebase() {
        FirebaseApp.configure()
        
        // Set up FCM token
        Messaging.messaging().delegate = self
        
        // Request notification permission
        UNUserNotificationCenter.current().delegate = self
    }
    
    // MARK: - Notifications
    
    /// Request user permission for notifications
    func requestNotificationPermission() {
        UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound, .badge]) { granted, error in
            if granted {
                DispatchQueue.main.async {
                    UIApplication.shared.registerForRemoteNotifications()
                }
                NSLog("Notification permission granted")
            } else if let error = error {
                NSLog("Notification permission denied: \(error.localizedDescription)")
            }
        }
    }
    
    /// Get FCM token
    func getFCMToken(_ completion: @escaping (String) -> Void) {
        Messaging.messaging().token { token, error in
            if let error = error {
                NSLog("Error getting FCM token: \(error.localizedDescription)")
                completion("")
            } else if let token = token {
                NSLog("FCM Token: \(token)")
                completion(token)
            }
        }
    }
    
    /// Subscribe to topic
    func subscribeToTopic(_ topic: String) {
        Messaging.messaging().subscribe(toTopic: topic) { error in
            if let error = error {
                NSLog("Error subscribing to topic \(topic): \(error.localizedDescription)")
            } else {
                NSLog("Successfully subscribed to topic: \(topic)")
            }
        }
    }
    
    /// Unsubscribe from topic
    func unsubscribeFromTopic(_ topic: String) {
        Messaging.messaging().unsubscribe(fromTopic: topic) { error in
            if let error = error {
                NSLog("Error unsubscribing from topic \(topic): \(error.localizedDescription)")
            } else {
                NSLog("Successfully unsubscribed from topic: \(topic)")
            }
        }
    }
    
    // MARK: - Analytics
    
    /// Log custom event
    func logEvent(_ eventName: String, parameters: [String: Any]? = nil) {
        Analytics.logEvent(eventName, parameters: parameters)
        NSLog("Analytics event logged: \(eventName)")
    }
    
    /// Set user ID
    func setUserId(_ userId: String) {
        Analytics.setUserID(userId)
        NSLog("User ID set: \(userId)")
    }
    
    /// Set user property
    func setUserProperty(_ value: String, forName name: String) {
        Analytics.setUserProperty(value, forName: name)
        NSLog("User property set: \(name) = \(value)")
    }
    
    // MARK: - Crashlytics
    
    /// Log message to Crashlytics
    func logCrashMessage(_ message: String) {
        Crashlytics.crashlytics().record(error: NSError(domain: "CocosGame", code: 0, userInfo: [NSLocalizedDescriptionKey: message]))
        NSLog("Crash message logged: \(message)")
    }
    
    /// Set crash key
    func setCrashKey(_ value: String, forKey key: String) {
        Crashlytics.crashlytics().setCustomValue(value, forKey: key)
        NSLog("Crash key set: \(key) = \(value)")
    }
    
    /// Force a test crash (for testing only)
    func forceCrash() {
        Crashlytics.crashlytics().record(error: NSError(domain: "TestCrash", code: -1))
    }
}

// MARK: - MessagingDelegate
extension FirebaseHandler: MessagingDelegate {
    func messaging(_ messaging: Messaging, didReceiveRegistrationToken fcmToken: String?) {
        NSLog("FCM Token updated: \(fcmToken ?? "unknown")")
    }
}

// MARK: - UNUserNotificationCenterDelegate
extension FirebaseHandler: UNUserNotificationCenterDelegate {
    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        willPresent notification: UNNotification,
        withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void
    ) {
        let userInfo = notification.request.content.userInfo
        
        if let messageID = userInfo["gcm.message_id"] {
            NSLog("Message ID: \(messageID)")
        }
        
        // Determine notification title and body
        let title = userInfo["title"] as? String ?? "Notification"
        let body = userInfo["body"] as? String ?? ""
        
        onNotificationReceived?(title, userInfo)
        
        completionHandler([[.banner, .sound, .badge]])
    }
    
    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        didReceive response: UNNotificationResponse,
        withCompletionHandler completionHandler: @escaping () -> Void
    ) {
        let userInfo = response.notification.request.content.userInfo
        
        let title = userInfo["title"] as? String ?? "Notification"
        onNotificationReceived?(title, userInfo)
        
        completionHandler()
    }
}
