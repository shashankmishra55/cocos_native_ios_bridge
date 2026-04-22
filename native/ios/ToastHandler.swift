import Foundation
import UIKit

/// Handles native toast notifications
class ToastHandler: NSObject {
    static let shared = ToastHandler()
    
    /// Show toast notification
    func showToast(_ message: String, duration: Double = 2.0) {
        DispatchQueue.main.async {
            let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
            
            guard let window = UIApplication.shared.windows.first,
                  let rootViewController = window.rootViewController else {
                return
            }
            
            rootViewController.present(alert, animated: true)
            
            DispatchQueue.main.asyncAfter(deadline: .now() + duration) {
                alert.dismiss(animated: true)
            }
        }
    }
    
    /// Show long toast (3 seconds)
    func showLongToast(_ message: String) {
        showToast(message, duration: 3.0)
    }
    
    /// Show short toast (2 seconds)
    func showShortToast(_ message: String) {
        showToast(message, duration: 2.0)
    }
}
