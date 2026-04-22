import Foundation

/// Base native handler class for bridging Cocos to iOS native features
class NativeHandler {
    static let shared = NativeHandler()
    
    // Dictionary to store all feature handlers
    private var handlers: [String: Any] = [:]
    
    private init() {
        initializeHandlers()
    }
    
    private func initializeHandlers() {
        handlers["SocialLogin"] = SocialLoginHandler.shared
        handlers["AdsManager"] = AdsManagerHandler.shared
        handlers["Firebase"] = FirebaseHandler.shared
        handlers["IAP"] = IAPHandler.shared
        handlers["Device"] = DeviceManagerHandler.shared
        handlers["TextToSpeech"] = TextToSpeechHandler.shared
        handlers["RateUs"] = RateUsHandler.shared
        handlers["Toast"] = ToastHandler.shared
        handlers["Share"] = ShareHandler.shared
        handlers["Vibration"] = VibrationHandler.shared
        handlers["Clipboard"] = ClipboardHandler.shared
        handlers["GDPR"] = GDPRHandler.shared
    }
    
    /// Call native function via reflection-like pattern
    func callNativeFunction(_ handlerName: String, methodName: String, params: [String: Any]? = nil) -> Any? {
        guard let handler = handlers[handlerName] else {
            NSLog("Handler not found: \(handlerName)")
            return nil
        }
        
        let selector = Selector(methodName)
        let target = handler as! NSObject
        
        if let params = params, !params.isEmpty {
            if target.responds(to: selector) {
                return target.perform(selector, with: params)
            }
        } else {
            if target.responds(to: selector) {
                return target.perform(selector)
            }
        }
        
        NSLog("Method not found: \(methodName) in handler: \(handlerName)")
        return nil
    }
    
    /// Log message from Cocos
    func log(_ message: String) {
        NSLog("[Cocos] \(message)")
    }
    
    // MARK: - JavaScript Bridge
    
    /// Expose NativeHandler to JavaScript via Cocos bridge
    func exposeToJavaScript() {
        // This method should be called from Cocos native bridge
        // The bridge will make this handler available as window.NativeHandler
        NSLog("NativeHandler exposed to JavaScript bridge")
    }
    
    /// Generic method caller for JavaScript reflection
    @objc func callMethod(_ methodName: String, with params: [String: Any]? = nil) -> Any? {
        NSLog("JavaScript called: \(methodName) with params: \(String(describing: params))")
        return nil
    }
}
