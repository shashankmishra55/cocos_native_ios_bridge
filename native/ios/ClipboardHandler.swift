import Foundation
import UIKit

/// Handles clipboard operations
class ClipboardHandler: NSObject {
    static let shared = ClipboardHandler()
    
    var onCopySuccess: (() -> Void)?
    var onPasteSuccess: ((String) -> Void)?
    
    /// Copy text to clipboard
    func copyToClipboard(_ text: String) {
        UIPasteboard.general.string = text
        NSLog("Text copied to clipboard: \(text)")
        onCopySuccess?()
    }
    
    /// Paste text from clipboard
    func pasteFromClipboard() -> String {
        let text = UIPasteboard.general.string ?? ""
        NSLog("Text pasted from clipboard: \(text)")
        onPasteSuccess?(text)
        return text
    }
    
    /// Check if clipboard has content
    func hasClipboardContent() -> Bool {
        return UIPasteboard.general.string != nil
    }
    
    /// Copy URL to clipboard
    func copyUrlToClipboard(_ url: String) {
        UIPasteboard.general.url = URL(string: url)
        NSLog("URL copied to clipboard: \(url)")
        onCopySuccess?()
    }
    
    /// Clear clipboard
    func clearClipboard() {
        UIPasteboard.general.string = ""
        NSLog("Clipboard cleared")
    }
}
