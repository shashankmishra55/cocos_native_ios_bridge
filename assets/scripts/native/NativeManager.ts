/**
 * NativeManager.ts - TypeScript bridge for iOS native features via reflection
 * 
 * How it works:
 * 1. Swift: NativeHandler.swift initializes all handlers (SocialLoginHandler, AdsManagerHandler, etc.)
 * 2. Swift: NativeJavaScriptBridge.swift exposes handlers to JavaScript via window.NativeHandler
 * 3. TypeScript: NativeManager retrieves handlers from window.NativeHandler (reflection-based)
 * 4. TypeScript: callNative() dynamically invokes methods by handler and method name
 * 
 * Usage:
 *   NativeManager.social.signInWithApple();
 *   NativeManager.ads.loadBannerAd(adUnitId);
 *   NativeManager.firebase.logEvent('level_start', { level: 1 });
 */

interface NativeResult {
    success: boolean;
    data?: any;
    error?: string;
}

class NativeManager {
    private static instance: NativeManager;
    private nativeHandler: any;

    private constructor() {
        // Get the native handler exposed by Swift via NativeJavaScriptBridge
        // This is set on the window object during Cocos initialization
        this.nativeHandler = (window as any).NativeHandler || {};
        
        if (Object.keys(this.nativeHandler).length === 0) {
            console.warn('NativeHandler not found. Make sure CocosBridge.setupNativeHandlers() was called in AppDelegate');
        }
    }

    static getInstance(): NativeManager {
        if (!NativeManager.instance) {
            NativeManager.instance = new NativeManager();
        }
        return NativeManager.instance;
    }

    /**
     * Call native method with reflection
     * 
     * Pattern:
     * - handler: String name of the handler class (e.g., 'SocialLogin', 'AdsManager')
     * - method: String name of the method to call (e.g., 'signInWithApple', 'loadBannerAd')
     * - params: Optional parameters object to pass to the method
     */
    private callNative(handler: string, method: string, params: any = null): NativeResult {
        try {
            if (typeof this.nativeHandler[handler] === 'undefined') {
                console.warn(`Native handler not found: ${handler}`);
                return { success: false, error: `Handler ${handler} not found` };
            }

            if (typeof this.nativeHandler[handler][method] === 'undefined') {
                console.warn(`Native method not found: ${handler}.${method}`);
                return { success: false, error: `Method ${method} not found in ${handler}` };
            }

            const result = params
                ? this.nativeHandler[handler][method](params)
                : this.nativeHandler[handler][method]();

            return { success: true, data: result };
        } catch (error) {
            console.error(`Error calling native method ${handler}.${method}:`, error);
            return { success: false, error: String(error) };
        }
    }

    /**
     * Social Login Manager
     */
    readonly social = {
        signInWithApple: () => {
            NativeManager.getInstance().callNative('SocialLogin', 'signInWithApple');
        },
        signInWithGoogle: () => {
            NativeManager.getInstance().callNative('SocialLogin', 'signInWithGoogle');
        },
        signInWithFacebook: () => {
            NativeManager.getInstance().callNative('SocialLogin', 'signInWithFacebook');
        },
        logout: () => {
            NativeManager.getInstance().callNative('SocialLogin', 'logout');
        }
    };

    /**
     * Ads Manager
     */
    readonly ads = {
        loadBannerAd: (adUnitId: string, position: string = 'bottom') => {
            NativeManager.getInstance().callNative('AdsManager', 'loadBannerAd', { adUnitId, position });
        },
        hideBannerAd: () => {
            NativeManager.getInstance().callNative('AdsManager', 'hideBannerAd');
        },
        showBannerAd: () => {
            NativeManager.getInstance().callNative('AdsManager', 'showBannerAd');
        },
        loadInterstitialAd: (adUnitId: string) => {
            NativeManager.getInstance().callNative('AdsManager', 'loadInterstitialAd', { adUnitId });
        },
        showInterstitialAd: () => {
            NativeManager.getInstance().callNative('AdsManager', 'showInterstitialAd');
        },
        loadRewardedAd: (adUnitId: string) => {
            NativeManager.getInstance().callNative('AdsManager', 'loadRewardedAd', { adUnitId });
        },
        showRewardedAd: () => {
            NativeManager.getInstance().callNative('AdsManager', 'showRewardedAd');
        },
        loadUnityAd: (placementId: string) => {
            NativeManager.getInstance().callNative('AdsManager', 'loadUnityAd', { placementId });
        },
        showUnityAd: (placementId: string) => {
            NativeManager.getInstance().callNative('AdsManager', 'showUnityAd', { placementId });
        }
    };

    /**
     * Firebase Manager
     */
    readonly firebase = {
        requestNotificationPermission: () => {
            NativeManager.getInstance().callNative('Firebase', 'requestNotificationPermission');
        },
        getFCMToken: (callback: (token: string) => void) => {
            // This would need to be called asynchronously
            console.log('Use Firebase listeners for FCM token');
        },
        subscribeToTopic: (topic: string) => {
            NativeManager.getInstance().callNative('Firebase', 'subscribeToTopic', { topic });
        },
        unsubscribeFromTopic: (topic: string) => {
            NativeManager.getInstance().callNative('Firebase', 'unsubscribeFromTopic', { topic });
        },
        logEvent: (eventName: string, parameters?: any) => {
            NativeManager.getInstance().callNative('Firebase', 'logEvent', { eventName, parameters });
        },
        setUserId: (userId: string) => {
            NativeManager.getInstance().callNative('Firebase', 'setUserId', { userId });
        },
        setUserProperty: (value: string, name: string) => {
            NativeManager.getInstance().callNative('Firebase', 'setUserProperty', { value, name });
        },
        logCrashMessage: (message: string) => {
            NativeManager.getInstance().callNative('Firebase', 'logCrashMessage', { message });
        },
        setCrashKey: (value: string, key: string) => {
            NativeManager.getInstance().callNative('Firebase', 'setCrashKey', { value, key });
        }
    };

    /**
     * In-App Purchase Manager
     */
    readonly iap = {
        requestProducts: (productIds: string[]) => {
            NativeManager.getInstance().callNative('IAP', 'requestProducts', { productIds });
        },
        purchaseProduct: (productId: string) => {
            NativeManager.getInstance().callNative('IAP', 'purchaseProduct', { productId });
        },
        restorePurchases: () => {
            NativeManager.getInstance().callNative('IAP', 'restorePurchases');
        },
        isProductPurchased: (productId: string): boolean => {
            const result = NativeManager.getInstance().callNative('IAP', 'isProductPurchased', { productId });
            return result.data === true;
        },
        getProductPrice: (productId: string): string => {
            const result = NativeManager.getInstance().callNative('IAP', 'getProductPrice', { productId });
            return result.data ?? '';
        }
    };

    /**
     * Device Manager
     */
    readonly device = {
        requestCameraPermission: () => {
            NativeManager.getInstance().callNative('Device', 'requestCameraPermission');
        },
        requestPhotoLibraryPermission: () => {
            NativeManager.getInstance().callNative('Device', 'requestPhotoLibraryPermission');
        },
        requestMicrophonePermission: () => {
            NativeManager.getInstance().callNative('Device', 'requestMicrophonePermission');
        },
        requestLocationPermission: () => {
            NativeManager.getInstance().callNative('Device', 'requestLocationPermission');
        },
        checkCameraPermission: (): string => {
            const result = NativeManager.getInstance().callNative('Device', 'checkCameraPermission');
            return result.data ?? 'unknown';
        },
        getDeviceName: (): string => {
            const result = NativeManager.getInstance().callNative('Device', 'getDeviceName');
            return result.data ?? '';
        },
        getDeviceModel: (): string => {
            const result = NativeManager.getInstance().callNative('Device', 'getDeviceModel');
            return result.data ?? '';
        },
        getOSVersion: (): string => {
            const result = NativeManager.getInstance().callNative('Device', 'getOSVersion');
            return result.data ?? '';
        },
        getDeviceId: (): string => {
            const result = NativeManager.getInstance().callNative('Device', 'getDeviceId');
            return result.data ?? '';
        },
        getAvailableStorage: (): number => {
            const result = NativeManager.getInstance().callNative('Device', 'getAvailableStorage');
            return result.data ?? 0;
        },
        getTotalStorage: (): number => {
            const result = NativeManager.getInstance().callNative('Device', 'getTotalStorage');
            return result.data ?? 0;
        },
        getScreenWidth: (): number => {
            const result = NativeManager.getInstance().callNative('Device', 'getScreenWidth');
            return result.data ?? 0;
        },
        getScreenHeight: (): number => {
            const result = NativeManager.getInstance().callNative('Device', 'getScreenHeight');
            return result.data ?? 0;
        },
        getScreenScale: (): number => {
            const result = NativeManager.getInstance().callNative('Device', 'getScreenScale');
            return result.data ?? 1;
        }
    };

    /**
     * Text to Speech Manager
     */
    readonly tts = {
        speak: (text: string, language: string = 'en-US', rate: number = 1.0) => {
            NativeManager.getInstance().callNative('TextToSpeech', 'speak', { text, language, rate });
        },
        stop: () => {
            NativeManager.getInstance().callNative('TextToSpeech', 'stop');
        },
        pause: () => {
            NativeManager.getInstance().callNative('TextToSpeech', 'pause');
        },
        resume: () => {
            NativeManager.getInstance().callNative('TextToSpeech', 'resume');
        },
        getAvailableLanguages: (): string[] => {
            const result = NativeManager.getInstance().callNative('TextToSpeech', 'getAvailableLanguages');
            return Array.isArray(result.data) ? result.data : [];
        }
    };

    /**
     * Rate Us Manager
     */
    readonly rateUs = {
        showRateDialog: () => {
            NativeManager.getInstance().callNative('RateUs', 'showRateDialog');
        },
        openAppStore: (appId: string) => {
            NativeManager.getInstance().callNative('RateUs', 'openAppStore', { appId });
        }
    };

    /**
     * Toast Manager
     */
    readonly toast = {
        show: (message: string, duration: number = 2.0) => {
            NativeManager.getInstance().callNative('Toast', 'showToast', { message, duration });
        },
        showShort: (message: string) => {
            NativeManager.getInstance().callNative('Toast', 'showShortToast', { message });
        },
        showLong: (message: string) => {
            NativeManager.getInstance().callNative('Toast', 'showLongToast', { message });
        }
    };

    /**
     * Share Manager
     */
    readonly share = {
        shareText: (text: string) => {
            NativeManager.getInstance().callNative('Share', 'shareText', { text });
        },
        shareTextWithUrl: (text: string, url: string) => {
            NativeManager.getInstance().callNative('Share', 'shareTextWithUrl', { text, url });
        },
        shareImage: (imagePath: string) => {
            NativeManager.getInstance().callNative('Share', 'shareImage', { imagePath });
        },
        shareItems: (items: string[]) => {
            NativeManager.getInstance().callNative('Share', 'shareItems', { items });
        },
        shareViaWhatsApp: (message: string) => {
            NativeManager.getInstance().callNative('Share', 'shareViaWhatsApp', { message });
        },
        shareViaFacebook: (message: string, url?: string) => {
            NativeManager.getInstance().callNative('Share', 'shareViaFacebook', { message, url });
        },
        shareNative: (text: string, url?: string) => {
            NativeManager.getInstance().callNative('Share', 'shareNative', { text, url });
        }
    };

    /**
     * Vibration Manager
     */
    readonly vibration = {
        vibrate: (type: string = 'light') => {
            NativeManager.getInstance().callNative('Vibration', 'vibrate', { type });
        },
        vibrateLight: () => {
            NativeManager.getInstance().callNative('Vibration', 'vibrate', { type: 'light' });
        },
        vibrateMedium: () => {
            NativeManager.getInstance().callNative('Vibration', 'vibrate', { type: 'medium' });
        },
        vibrateHeavy: () => {
            NativeManager.getInstance().callNative('Vibration', 'vibrate', { type: 'heavy' });
        },
        vibratePattern: (pattern: number[]) => {
            NativeManager.getInstance().callNative('Vibration', 'vibratePattern', { pattern });
        }
    };

    /**
     * Clipboard Manager
     */
    readonly clipboard = {
        copyToClipboard: (text: string) => {
            NativeManager.getInstance().callNative('Clipboard', 'copyToClipboard', { text });
        },
        pasteFromClipboard: (): string => {
            const result = NativeManager.getInstance().callNative('Clipboard', 'pasteFromClipboard');
            return result.data ?? '';
        },
        hasContent: (): boolean => {
            const result = NativeManager.getInstance().callNative('Clipboard', 'hasClipboardContent');
            return result.data === true;
        },
        copyUrlToClipboard: (url: string) => {
            NativeManager.getInstance().callNative('Clipboard', 'copyUrlToClipboard', { url });
        },
        clear: () => {
            NativeManager.getInstance().callNative('Clipboard', 'clearClipboard');
        }
    };

    /**
     * GDPR Manager
     */
    readonly gdpr = {
        showGDPRPopup: () => {
            NativeManager.getInstance().callNative('GDPR', 'showGDPRPopup');
        },
        hasConsentedToGDPR: (): boolean => {
            const result = NativeManager.getInstance().callNative('GDPR', 'hasConsentedToGDPR');
            return result.data === true;
        },
        setGDPRConsent: (consented: boolean) => {
            NativeManager.getInstance().callNative('GDPR', 'setGDPRConsent', { consented });
        },
        showPrivacyPolicy: (url?: string) => {
            NativeManager.getInstance().callNative('GDPR', 'showPrivacyPolicy', { url });
        }
    };
}

// Export singleton instance
export default NativeManager.getInstance();
