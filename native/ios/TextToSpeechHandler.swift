import Foundation
import AVFoundation

/// Handles text-to-speech functionality
class TextToSpeechHandler: NSObject {
    static let shared = TextToSpeechHandler()
    
    let synthesizer = AVSpeechSynthesizer()
    
    var onSpeechStart: (() -> Void)?
    var onSpeechEnd: (() -> Void)?
    var onSpeechError: ((String) -> Void)?
    
    override private init() {
        super.init()
        synthesizer.delegate = self
    }
    
    /// Speak text
    func speak(_ text: String, language: String = "en-US", rate: Float = AVSpeechUtteranceDefaultSpeechRate) {
        let utterance = AVSpeechUtterance(string: text)
        utterance.voice = AVSpeechSynthesisVoice(language: language)
        utterance.rate = rate
        utterance.pitchMultiplier = 1.0
        utterance.volume = 1.0
        
        if synthesizer.isSpeaking {
            synthesizer.stopSpeaking(at: .immediate)
        }
        
        synthesizer.speak(utterance)
    }
    
    /// Stop speaking
    func stop() {
        if synthesizer.isSpeaking {
            synthesizer.stopSpeaking(at: .immediate)
            onSpeechEnd?()
        }
    }
    
    /// Pause speaking
    func pause() {
        if synthesizer.isSpeaking {
            synthesizer.pauseSpeaking(at: .immediate)
        }
    }
    
    /// Continue speaking
    func resume() {
        if synthesizer.isPaused {
            synthesizer.continueSpeaking()
        }
    }
    
    /// Get available voices
    func getAvailableLanguages() -> [String] {
        return AVSpeechSynthesisVoice.speechVoices().map { $0.language }.removingDuplicates()
    }
    
    /// Set speaking rate (0.5 to 2.0, default 1.0)
    func setSpeakingRate(_ rate: Float) {
        NSLog("Speaking rate: \(rate)")
    }
}

// MARK: - AVSpeechSynthesizerDelegate
extension TextToSpeechHandler: AVSpeechSynthesizerDelegate {
    func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didStart utterance: AVSpeechUtterance) {
        onSpeechStart?()
    }
    
    func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didFinish utterance: AVSpeechUtterance) {
        onSpeechEnd?()
    }
    
    func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didCancel utterance: AVSpeechUtterance) {
        onSpeechEnd?()
    }
    
    func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didPause utterance: AVSpeechUtterance) {
        NSLog("Speech paused")
    }
    
    func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didContinue utterance: AVSpeechUtterance) {
        NSLog("Speech resumed")
    }
}

extension Array where Element: Hashable {
    func removingDuplicates() -> [Element] {
        var seen = Set<Element>()
        return filter { seen.insert($0).inserted }
    }
}
