import Foundation
import UIKit

/// Handles GDPR compliance popup
class GDPRHandler: NSObject {
    static let shared = GDPRHandler()
    
    var onGDPRConsent: ((Bool) -> Void)?
    
    /// Show GDPR consent dialog
    func showGDPRPopup() {
        DispatchQueue.main.async {
            let alert = UIAlertController(
                title: "Privacy Notice",
                message: "We value your privacy. This application uses cookies and may collect personal data for analytics and advertising purposes in accordance with applicable privacy laws including GDPR.",
                preferredStyle: .alert
            )
            
            alert.addAction(UIAlertAction(title: "Decline", style: .cancel) { _ in
                self.onGDPRConsent?(false)
                NSLog("User declined GDPR consent")
                UserDefaults.standard.set(false, forKey: "gdpr_consent")
            })
            
            alert.addAction(UIAlertAction(title: "Accept", style: .default) { _ in
                self.onGDPRConsent?(true)
                NSLog("User accepted GDPR consent")
                UserDefaults.standard.set(true, forKey: "gdpr_consent")
            })
            
            guard let window = UIApplication.shared.windows.first,
                  let rootViewController = window.rootViewController else {
                return
            }
            
            rootViewController.present(alert, animated: true)
        }
    }
    
    /// Check if user has already consented
    func hasConsentedToGDPR() -> Bool {
        return UserDefaults.standard.bool(forKey: "gdpr_consent")
    }
    
    /// Set GDPR consent status
    func setGDPRConsent(_ consented: Bool) {
        UserDefaults.standard.set(consented, forKey: "gdpr_consent")
        NSLog("GDPR consent set to: \(consented)")
    }
    
    /// Show detailed privacy policy
    func showPrivacyPolicy(_ url: String? = nil) {
        let policyUrl = url ?? "https://example.com/privacy-policy"
        guard let url = URL(string: policyUrl) else {
            return
        }
        
        UIApplication.shared.open(url, options: [:])
    }
}
