import Foundation
import UIKit

/// Handles vibration feedback
class VibrationHandler: NSObject {
    static let shared = VibrationHandler()
    
    /// Light vibration feedback
    func vibrate(_ type: String = "light") {
        switch type {
        case "light":
            let feedback = UIImpactFeedbackGenerator(style: .light)
            feedback.impactOccurred()
        case "medium":
            let feedback = UIImpactFeedbackGenerator(style: .medium)
            feedback.impactOccurred()
        case "heavy":
            let feedback = UIImpactFeedbackGenerator(style: .heavy)
            feedback.impactOccurred()
        case "selection":
            let feedback = UISelectionFeedbackGenerator()
            feedback.selectionChanged()
        case "notification_success":
            let feedback = UINotificationFeedbackGenerator()
            feedback.notificationOccurred(.success)
        case "notification_warning":
            let feedback = UINotificationFeedbackGenerator()
            feedback.notificationOccurred(.warning)
        case "notification_error":
            let feedback = UINotificationFeedbackGenerator()
            feedback.notificationOccurred(.error)
        default:
            let feedback = UIImpactFeedbackGenerator(style: .light)
            feedback.impactOccurred()
        }
    }
    
    /// Custom vibration pattern
    func vibratePattern(_ pattern: [Int]) {
        // Vibration pattern as array of milliseconds
        // Example: [100, 100, 100] means vibrate 100ms, pause 100ms, vibrate 100ms
        var totalDelay = 0
        var shouldVibrate = true
        
        for duration in pattern {
            let delay = Double(totalDelay) / 1000.0
            DispatchQueue.main.asyncAfter(deadline: .now() + delay) {
                if shouldVibrate {
                    let feedback = UIImpactFeedbackGenerator(style: .light)
                    feedback.impactOccurred()
                }
            }
            totalDelay += duration
            shouldVibrate = !shouldVibrate
        }
    }
}
