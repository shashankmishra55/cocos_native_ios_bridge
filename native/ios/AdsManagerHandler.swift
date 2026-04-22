import Foundation
import GoogleMobileAds

/// Handles AdMob and Unity Ads
class AdsManagerHandler: NSObject {
    static let shared = AdsManagerHandler()
    
    var bannerAdView: GADBannerView?
    var interstitialAd: GADInterstitialAd?
    var rewardedAd: GADRewardedAd?
    
    var onAdLoaded: (() -> Void)?
    var onAdFailedToLoad: ((String) -> Void)?
    var onAdDismissed: (() -> Void)?
    var onRewardEarned: ((String, Int) -> Void)?
    
    override private init() {
        super.init()
        initializeGoogleMobileAds()
    }
    
    private func initializeGoogleMobileAds() {
        GADMobileAds.sharedInstance().start()
    }
    
    // MARK: - Banner Ads
    
    /// Load and show banner ad
    func loadBannerAd(_ adUnitId: String, position: String = "bottom") {
        guard let rootViewController = UIApplication.shared.windows.first?.rootViewController else {
            return
        }
        
        let bannerSize = GADAdSizeBanner
        bannerAdView = GADBannerView(adSize: bannerSize)
        bannerAdView?.adUnitID = adUnitId
        bannerAdView?.rootViewController = rootViewController
        bannerAdView?.delegate = self
        
        let request = GADRequest()
        bannerAdView?.load(request)
    }
    
    /// Hide banner ad
    func hideBannerAd() {
        bannerAdView?.isHidden = true
    }
    
    /// Show banner ad
    func showBannerAd() {
        bannerAdView?.isHidden = false
    }
    
    // MARK: - Interstitial Ads
    
    /// Load interstitial ad
    func loadInterstitialAd(_ adUnitId: String) {
        let request = GADRequest()
        
        GADInterstitialAd.load(withAdUnitID: adUnitId, request: request) { [weak self] ad, error in
            if let error = error {
                NSLog("Failed to load interstitial ad: \(error.localizedDescription)")
                self?.onAdFailedToLoad?(error.localizedDescription)
                return
            }
            
            self?.interstitialAd = ad
            self?.interstitialAd?.fullScreenContentDelegate = self
            self?.onAdLoaded?()
        }
    }
    
    /// Show interstitial ad
    func showInterstitialAd() {
        guard let interstitialAd = interstitialAd else {
            NSLog("Interstitial ad not loaded")
            return
        }
        
        guard let rootViewController = UIApplication.shared.windows.first?.rootViewController else {
            return
        }
        
        interstitialAd.present(fromRootViewController: rootViewController)
    }
    
    // MARK: - Rewarded Ads
    
    /// Load rewarded ad
    func loadRewardedAd(_ adUnitId: String) {
        let request = GADRequest()
        
        GADRewardedAd.load(withAdUnitID: adUnitId, request: request) { [weak self] ad, error in
            if let error = error {
                NSLog("Failed to load rewarded ad: \(error.localizedDescription)")
                self?.onAdFailedToLoad?(error.localizedDescription)
                return
            }
            
            self?.rewardedAd = ad
            self?.rewardedAd?.fullScreenContentDelegate = self
            self?.onAdLoaded?()
        }
    }
    
    /// Show rewarded ad
    func showRewardedAd() {
        guard let rewardedAd = rewardedAd else {
            NSLog("Rewarded ad not loaded")
            return
        }
        
        guard let rootViewController = UIApplication.shared.windows.first?.rootViewController else {
            return
        }
        
        rewardedAd.present(fromRootViewController: rootViewController) { [weak self] in
            let reward = rewardedAd.adReward
            self?.onRewardEarned?(reward.type, Int(reward.amount))
        }
    }
    
    // MARK: - Unity Ads (Placeholder)
    
    /// Load Unity ad
    func loadUnityAd(_ placementId: String) {
        NSLog("Unity Ads - requires UnityAds SDK integration")
        // Would integrate with UnityAds SDK
    }
    
    /// Show Unity ad
    func showUnityAd(_ placementId: String) {
        NSLog("Showing Unity Ad for placement: \(placementId)")
    }
}

// MARK: - GADFullScreenContentDelegate
extension AdsManagerHandler: GADFullScreenContentDelegate {
    func adDidDismissFullScreenContent(_ ad: GADFullScreenPresentingAd) {
        NSLog("Ad dismissed")
        onAdDismissed?()
    }
    
    func ad(_ ad: GADFullScreenPresentingAd, didFailToPresentFullScreenContentWithError error: Error) {
        NSLog("Failed to present ad: \(error.localizedDescription)")
        onAdFailedToLoad?(error.localizedDescription)
    }
}

// MARK: - GADBannerViewDelegate
extension AdsManagerHandler: GADBannerViewDelegate {
    func bannerViewDidReceiveAd(_ bannerView: GADBannerView) {
        NSLog("Banner ad loaded successfully")
        onAdLoaded?()
    }
    
    func bannerView(_ bannerView: GADBannerView, didFailToReceiveAdWithError error: Error) {
        NSLog("Banner ad failed to load: \(error.localizedDescription)")
        onAdFailedToLoad?(error.localizedDescription)
    }
}
