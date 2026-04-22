import Foundation
import StoreKit

/// Handles native rate us popup
class RateUsHandler: NSObject {
    static let shared = RateUsHandler()
    
    var onRateCompleted: ((Int) -> Void)?
    var onRateDismissed: (() -> Void)?
    
    /// Show rate us dialog
    @available(iOS 10.3, *)
    func showRateDialog() {
        if #available(iOS 14.0, *) {
            // iOS 14+ uses StoreKit 2.0
            guard let scene = UIApplication.shared.connectedScenes.first as? UIWindowScene else {
                NSLog("Could not get window scene")
                return
            }
            
            SKStoreReviewController.requestReview(in: scene)
        } else {
            // Fallback for iOS 10.3 - 13
            SKStoreReviewController.requestReview()
        }
    }
    
    /// Open app store page directly
    func openAppStore(_ appId: String) {
        guard let url = URL(string: "itms-apps://apps.apple.com/app/id\(appId)") else {
            return
        }
        
        if UIApplication.shared.canOpenURL(url) {
            UIApplication.shared.open(url, options: [:])
        }
    }
    
    /// Check if we can show the rate dialog
    @available(iOS 14.0, *)
    func canShowRateDialog() -> Bool {
        // In iOS 14+, the system manages when it can show the rate dialog
        return true
    }
}
