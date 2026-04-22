import Foundation
import UIKit

/// Handles sharing functionality
class ShareHandler: NSObject {
    static let shared = ShareHandler()
    
    var onShareSuccess: (() -> Void)?
    var onShareFailure: ((String) -> Void)?
    
    /// Share text
    func shareText(_ text: String) {
        let items: [Any] = [text]
        presentActivityViewController(with: items)
    }
    
    /// Share text with URL
    func shareTextWithUrl(_ text: String, url: String) {
        var items: [Any] = [text]
        if let url = URL(string: url) {
            items.append(url)
        }
        presentActivityViewController(with: items)
    }
    
    /// Share image
    func shareImage(_ imagePath: String) {
        let image = UIImage(contentsOfFile: imagePath)
        let items: [Any] = image.map { [$0] } ?? []
        presentActivityViewController(with: items)
    }
    
    /// Share multiple items
    func shareItems(_ items: [String]) {
        presentActivityViewController(with: items)
    }
    
    /// Share via WhatsApp
    func shareViaWhatsApp(_ message: String) {
        let urlString = "whatsapp://send?text=\(message)"
        if let url = URL(string: urlString.addingPercentEncoding(withAllowedCharacters: .urlQueryAllowed) ?? "") {
            if UIApplication.shared.canOpenURL(url) {
                UIApplication.shared.open(url, options: [:])
                onShareSuccess?()
            } else {
                onShareFailure?("WhatsApp not installed")
            }
        }
    }
    
    /// Share via Facebook
    func shareViaFacebook(_ message: String, url: String? = nil) {
        NSLog("Sharing via Facebook - requires Facebook SDK")
        // Would use FBSDKShareKit
        // This requires: pod 'FBSDKShareKit'
    }
    
    /// Share via native Share menu
    func shareNative(_ text: String, url: String? = nil) {
        var items: [Any] = [text]
        if let url = url, let urlObj = URL(string: url) {
            items.append(urlObj)
        }
        presentActivityViewController(with: items)
    }
    
    // MARK: - Private Methods
    
    private func presentActivityViewController(with items: [Any]) {
        guard !items.isEmpty else {
            onShareFailure?("No items to share")
            return
        }
        
        let activityController = UIActivityViewController(activityItems: items, applicationActivities: nil)
        
        activityController.completionWithItemsHandler = { [weak self] activity, success, items, error in
            if success {
                self?.onShareSuccess?()
            } else if let error = error {
                self?.onShareFailure?(error.localizedDescription)
            }
        }
        
        if let window = UIApplication.shared.windows.first,
           let rootViewController = window.rootViewController {
            if let popoverController = activityController.popoverPresentationController {
                popoverController.sourceView = window
                popoverController.sourceRect = window.bounds
            }
            rootViewController.present(activityController, animated: true)
        }
    }
}
