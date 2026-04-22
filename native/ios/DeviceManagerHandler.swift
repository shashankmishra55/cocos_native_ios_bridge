import Foundation
import AVFoundation

/// Handles device-related features: permissions, vibrations, etc.
class DeviceManagerHandler: NSObject {
    static let shared = DeviceManagerHandler()
    
    var onPermissionGranted: ((String) -> Void)?
    var onPermissionDenied: ((String) -> Void)?
    
    override private init() {
        super.init()
    }
    
    // MARK: - Permissions
    
    /// Request camera permission
    func requestCameraPermission() {
        AVCaptureDevice.requestAccess(for: .video) { granted in
            if granted {
                self.onPermissionGranted?("camera")
                NSLog("Camera permission granted")
            } else {
                self.onPermissionDenied?("camera")
                NSLog("Camera permission denied")
            }
        }
    }
    
    /// Request photo library permission
    func requestPhotoLibraryPermission() {
        if #available(iOS 14.0, *) {
            PHPhotoLibrary.requestAuthorization(for: .readWrite) { status in
                if status == .authorized {
                    self.onPermissionGranted?("photoLibrary")
                    NSLog("Photo library permission granted")
                } else {
                    self.onPermissionDenied?("photoLibrary")
                    NSLog("Photo library permission denied")
                }
            }
        }
    }
    
    /// Request microphone permission
    func requestMicrophonePermission() {
        AVAudioSession.sharedInstance().requestRecordPermission { granted in
            if granted {
                self.onPermissionGranted?("microphone")
                NSLog("Microphone permission granted")
            } else {
                self.onPermissionDenied?("microphone")
                NSLog("Microphone permission denied")
            }
        }
    }
    
    /// Request location permission
    func requestLocationPermission() {
        NSLog("Location permission - requires CLLocationManager integration")
        onPermissionDenied?("location")
    }
    
    /// Check camera permission status
    func checkCameraPermission() -> String {
        let status = AVCaptureDevice.authorizationStatus(for: .video)
        switch status {
        case .authorized:
            return "granted"
        case .denied, .restricted:
            return "denied"
        case .notDetermined:
            return "notDetermined"
        @unknown default:
            return "unknown"
        }
    }
    
    // MARK: - Device Info
    
    /// Get device name
    func getDeviceName() -> String {
        return UIDevice.current.name
    }
    
    /// Get device model
    func getDeviceModel() -> String {
        return UIDevice.current.model
    }
    
    /// Get OS version
    func getOSVersion() -> String {
        return UIDevice.current.systemVersion
    }
    
    /// Get device ID (IDFA)
    func getDeviceId() -> String {
        return UIDevice.current.identifierForVendor?.uuidString ?? "unknown"
    }
    
    /// Get available storage in bytes
    func getAvailableStorage() -> Int64 {
        if let attributes = try? FileManager.default.attributesOfFileSystem(forPath: NSHomeDirectory()),
           let freeSize = attributes[.systemFreeSize] as? NSNumber {
            return freeSize.int64Value
        }
        return 0
    }
    
    /// Get total storage in bytes
    func getTotalStorage() -> Int64 {
        if let attributes = try? FileManager.default.attributesOfFileSystem(forPath: NSHomeDirectory()),
           let totalSize = attributes[.systemSize] as? NSNumber {
            return totalSize.int64Value
        }
        return 0
    }
    
    // MARK: - Screen Info
    
    /// Get screen width
    func getScreenWidth() -> Float {
        return Float(UIScreen.main.bounds.width)
    }
    
    /// Get screen height
    func getScreenHeight() -> Float {
        return Float(UIScreen.main.bounds.height)
    }
    
    /// Get screen scale (DPI ratio)
    func getScreenScale() -> Float {
        return Float(UIScreen.main.scale)
    }
}
