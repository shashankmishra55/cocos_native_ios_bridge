import Foundation
import AuthenticationServices

/// Handles social login for Facebook, Google, and Apple Sign In
class SocialLoginHandler: NSObject {
    static let shared = SocialLoginHandler()
    
    var onLoginSuccess: ((String, [String: Any]) -> Void)?
    var onLoginFailure: ((String) -> Void)?
    
    /// Sign in with Apple
    @available(iOS 13.0, *)
    func signInWithApple() {
        let request = ASAuthorizationAppleIDProvider().createRequest()
        request.requestedScopes = [.fullName, .email]
        
        let controller = ASAuthorizationController(authorizationRequests: [request])
        controller.delegate = self
        controller.presentationContextProvider = self
        controller.performRequests()
    }
    
    /// Sign in with Facebook
    /// Note: Requires Facebook SDK to be installed
    func signInWithFacebook() {
        // Integration with Facebook SDK
        // This requires: pod 'FBSDKLoginKit'
        NSLog("Facebook Sign In - requires Facebook SDK integration")
        // Implementation would use FBLoginManager
    }
    
    /// Sign in with Google
    /// Note: Requires Google SDK to be installed
    func signInWithGoogle() {
        // Integration with Google SDK
        // This requires: pod 'GoogleSignIn'
        NSLog("Google Sign In - requires Google SDK integration")
        // Implementation would use GIDSignIn
    }
    
    /// Logout
    func logout() {
        NSLog("User logged out")
        onLoginSuccess?("logout", ["status": "logged_out"])
    }
}

@available(iOS 13.0, *)
extension SocialLoginHandler: ASAuthorizationControllerDelegate, ASAuthorizationControllerPresentationContextProviding {
    func authorizationController(controller: ASAuthorizationController, didCompleteWithAuthorization authorization: ASAuthorization) {
        if let appleIDCredential = authorization.credential as? ASAuthorizationAppleIDCredential {
            let userId = appleIDCredential.user
            let email = appleIDCredential.email ?? ""
            let fullName = appleIDCredential.fullName?.givenName ?? ""
            
            let userData: [String: Any] = [
                "userId": userId,
                "email": email,
                "name": fullName,
                "provider": "apple"
            ]
            
            onLoginSuccess?("apple", userData)
        }
    }
    
    func authorizationController(controller: ASAuthorizationController, didCompleteWithError error: Error) {
        NSLog("Apple Sign In Error: \(error.localizedDescription)")
        onLoginFailure?(error.localizedDescription)
    }
    
    func presentationAnchor(for controller: ASAuthorizationController) -> ASPresentationAnchor {
        guard let window = UIApplication.shared.connectedScenes.first as? UIWindowScene,
              let rootViewController = window.windows.first?.rootViewController else {
            return UIWindow()
        }
        return window.windows.first ?? UIWindow()
    }
}
