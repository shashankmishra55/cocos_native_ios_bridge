/**
 * NativeJavaScriptBridge.swift
 * 
 * Handles the bridge between Swift native code and JavaScript running in Cocos Creator
 * This file shows how to expose the NativeHandler to the JavaScript layer
 */

import Foundation
import JavaScriptCore

class NativeJavaScriptBridge {
    static let shared = NativeJavaScriptBridge()
    
    private var jsContext: JSContext?
    
    /// Initialize the JavaScript bridge
    func initializeBridge(with jsContext: JSContext) {
        self.jsContext = jsContext
        
        // Expose NativeHandler to JavaScript
        jsContext.setObject(NativeHandler.shared, forKeyedSubscript: "NativeHandler" as NSString)
        
        // Create a wrapper object with all handler instances
        let handlerWrapper = JSValue(newObjectIn: jsContext)
        
        // Expose individual handlers to JavaScript
        handlerWrapper?.setValue(SocialLoginHandler.shared, forProperty: "SocialLogin")
        handlerWrapper?.setValue(AdsManagerHandler.shared, forProperty: "AdsManager")
        handlerWrapper?.setValue(FirebaseHandler.shared, forProperty: "Firebase")
        handlerWrapper?.setValue(IAPHandler.shared, forProperty: "IAP")
        handlerWrapper?.setValue(DeviceManagerHandler.shared, forProperty: "Device")
        handlerWrapper?.setValue(TextToSpeechHandler.shared, forProperty: "TextToSpeech")
        handlerWrapper?.setValue(RateUsHandler.shared, forProperty: "RateUs")
        handlerWrapper?.setValue(ToastHandler.shared, forProperty: "Toast")
        handlerWrapper?.setValue(ShareHandler.shared, forProperty: "Share")
        handlerWrapper?.setValue(VibrationHandler.shared, forProperty: "Vibration")
        handlerWrapper?.setValue(ClipboardHandler.shared, forProperty: "Clipboard")
        handlerWrapper?.setValue(GDPRHandler.shared, forProperty: "GDPR")
        
        // Make it available as window.NativeHandler
        jsContext.setObject(handlerWrapper, forKeyedSubscript: "NativeHandler" as NSString)
        
        NSLog("JavaScript bridge initialized successfully")
    }
    
    /// Call a native method from JavaScript
    func callNativeMethod(_ handlerName: String, methodName: String, parameters: [String: Any]? = nil) -> Any? {
        guard let handler = NativeHandler.shared.handlers?[handlerName] as? NSObject else {
            NSLog("Handler not found: \(handlerName)")
            return nil
        }
        
        let selector = Selector(methodName)
        
        if let params = parameters {
            if handler.responds(to: selector) {
                return handler.perform(selector, with: params)
            }
        } else {
            if handler.responds(to: selector) {
                return handler.perform(selector)
            }
        }
        
        NSLog("Method not found: \(methodName) in handler: \(handlerName)")
        return nil
    }
}

// MARK: - Objective-C Bridge Methods (for Cocos to call)

@objcMembers
class CocosBridge: NSObject {
    
    /// Called from native code to initialize the JavaScript bridge
    static func setupNativeHandlers() {
        // Initialize all handlers
        _ = NativeHandler.shared
        NSLog("Native handlers setup complete")
    }
    
    /// Generic method to call any native handler from JavaScript
    static func callHandler(_ handlerName: String, method: String, params: [String: Any]?) -> Any? {
        return NativeJavaScriptBridge.shared.callNativeMethod(handlerName, methodName: method, parameters: params)
    }
}
