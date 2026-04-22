import { _decorator, Component, Label, Button } from 'cc';
import NativeManager from './native/NativeManager';

const { ccclass, property } = _decorator;

/**
 * Example usage of NativeManager for iOS native features
 */
@ccclass('NativeManagerExample')
export class NativeManagerExample extends Component {
    @property(Label)
    statusLabel: Label | null = null;

    onLoad() {
        this.log('NativeManager Example initialized');
        this.setupUI();
    }

    setupUI() {
        // Social Login
        this.setupButton('AppleSignIn', () => this.handleAppleSignIn());
        this.setupButton('GoogleSignIn', () => this.handleGoogleSignIn());
        this.setupButton('FacebookSignIn', () => this.handleFacebookSignIn());

        // Ads
        this.setupButton('LoadBannerAd', () => this.handleLoadBannerAd());
        this.setupButton('ShowInterstitial', () => this.handleShowInterstitial());
        this.setupButton('ShowRewarded', () => this.handleShowRewarded());

        // Firebase
        this.setupButton('LogEvent', () => this.handleLogEvent());
        this.setupButton('RequestNotifications', () => this.handleRequestNotifications());

        // Device
        this.setupButton('GetDeviceInfo', () => this.handleGetDeviceInfo());
        this.setupButton('RequestCameraPermission', () => this.handleRequestCameraPermission());

        // Other Features
        this.setupButton('TextToSpeech', () => this.handleTextToSpeech());
        this.setupButton('ShowRateUs', () => this.handleShowRateUs());
        this.setupButton('ShowToast', () => this.handleShowToast());
        this.setupButton('Vibrate', () => this.handleVibrate());
        this.setupButton('CopyToClipboard', () => this.handleCopyToClipboard());
        this.setupButton('ShareText', () => this.handleShareText());
        this.setupButton('ShowGDPR', () => this.handleShowGDPR());
    }

    private setupButton(name: string, callback: () => void) {
        const node = this.node.getChildByName(name);
        if (node) {
            const button = node.getComponent(Button);
            if (button) {
                button.node.on(Button.EventType.CLICK, callback, this);
            }
        }
    }

    private log(message: string) {
        console.log(`[NativeManager] ${message}`);
        if (this.statusLabel) {
            this.statusLabel.string = message;
        }
    }

    // MARK: - Social Login
    private handleAppleSignIn() {
        this.log('Starting Apple Sign In...');
        NativeManager.social.signInWithApple();
    }

    private handleGoogleSignIn() {
        this.log('Starting Google Sign In...');
        NativeManager.social.signInWithGoogle();
    }

    private handleFacebookSignIn() {
        this.log('Starting Facebook Sign In...');
        NativeManager.social.signInWithFacebook();
    }

    // MARK: - Ads
    private handleLoadBannerAd() {
        this.log('Loading banner ad...');
        const adUnitId = 'ca-app-pub-3940256099942544/6300978111'; // Test ad unit
        NativeManager.ads.loadBannerAd(adUnitId, 'bottom');
    }

    private handleShowInterstitial() {
        this.log('Loading interstitial ad...');
        const adUnitId = 'ca-app-pub-3940256099942544/4411468910'; // Test ad unit
        NativeManager.ads.loadInterstitialAd(adUnitId);
        setTimeout(() => {
            NativeManager.ads.showInterstitialAd();
        }, 2000);
    }

    private handleShowRewarded() {
        this.log('Loading rewarded ad...');
        const adUnitId = 'ca-app-pub-3940256099942544/1712485313'; // Test ad unit
        NativeManager.ads.loadRewardedAd(adUnitId);
        setTimeout(() => {
            NativeManager.ads.showRewardedAd();
        }, 2000);
    }

    // MARK: - Firebase
    private handleLogEvent() {
        this.log('Logging Firebase event...');
        NativeManager.firebase.logEvent('level_complete', {
            level: 1,
            score: 1000,
            difficulty: 'easy'
        });
    }

    private handleRequestNotifications() {
        this.log('Requesting notification permission...');
        NativeManager.firebase.requestNotificationPermission();
    }

    // MARK: - Device
    private handleGetDeviceInfo() {
        const deviceName = NativeManager.device.getDeviceName();
        const model = NativeManager.device.getDeviceModel();
        const osVersion = NativeManager.device.getOSVersion();
        const deviceId = NativeManager.device.getDeviceId();

        const info = `Device: ${deviceName}\nModel: ${model}\nOS: ${osVersion}\nID: ${deviceId}`;
        this.log(info);
    }

    private handleRequestCameraPermission() {
        this.log('Requesting camera permission...');
        NativeManager.device.requestCameraPermission();
    }

    // MARK: - Text to Speech
    private handleTextToSpeech() {
        this.log('Speaking...');
        NativeManager.tts.speak('Hello from Cocos Creator!', 'en-US', 1.0);
    }

    // MARK: - Rate Us
    private handleShowRateUs() {
        this.log('Showing rate us dialog...');
        NativeManager.rateUs.showRateDialog();
    }

    // MARK: - Toast
    private handleShowToast() {
        this.log('Showing toast...');
        NativeManager.toast.show('Hello from Native!', 2.0);
    }

    // MARK: - Vibration
    private handleVibrate() {
        this.log('Vibrating...');
        NativeManager.vibration.vibrateMedium();
    }

    // MARK: - Clipboard
    private handleCopyToClipboard() {
        this.log('Copying to clipboard...');
        NativeManager.clipboard.copyToClipboard('Hello Cocos!');
        NativeManager.toast.show('Text copied!', 1.5);
    }

    // MARK: - Share
    private handleShareText() {
        this.log('Sharing text...');
        NativeManager.share.shareText('Check out my awesome game made with Cocos Creator!');
    }

    // MARK: - GDPR
    private handleShowGDPR() {
        this.log('Showing GDPR popup...');
        NativeManager.gdpr.showGDPRPopup();
    }
}
