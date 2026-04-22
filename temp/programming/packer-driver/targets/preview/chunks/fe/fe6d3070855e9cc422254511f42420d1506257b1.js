System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, NativeManager, _crd;

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "ff618qMpRpLjKLOaD1QwLeE", "NativeManager", undefined);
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


      NativeManager = class NativeManager {
        constructor() {
          this.nativeHandler = void 0;

          /**
           * Social Login Manager
           */
          this.social = {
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
          this.ads = {
            loadBannerAd: function loadBannerAd(adUnitId, position) {
              if (position === void 0) {
                position = 'bottom';
              }

              NativeManager.getInstance().callNative('AdsManager', 'loadBannerAd', {
                adUnitId,
                position
              });
            },
            hideBannerAd: () => {
              NativeManager.getInstance().callNative('AdsManager', 'hideBannerAd');
            },
            showBannerAd: () => {
              NativeManager.getInstance().callNative('AdsManager', 'showBannerAd');
            },
            loadInterstitialAd: adUnitId => {
              NativeManager.getInstance().callNative('AdsManager', 'loadInterstitialAd', {
                adUnitId
              });
            },
            showInterstitialAd: () => {
              NativeManager.getInstance().callNative('AdsManager', 'showInterstitialAd');
            },
            loadRewardedAd: adUnitId => {
              NativeManager.getInstance().callNative('AdsManager', 'loadRewardedAd', {
                adUnitId
              });
            },
            showRewardedAd: () => {
              NativeManager.getInstance().callNative('AdsManager', 'showRewardedAd');
            },
            loadUnityAd: placementId => {
              NativeManager.getInstance().callNative('AdsManager', 'loadUnityAd', {
                placementId
              });
            },
            showUnityAd: placementId => {
              NativeManager.getInstance().callNative('AdsManager', 'showUnityAd', {
                placementId
              });
            }
          };

          /**
           * Firebase Manager
           */
          this.firebase = {
            requestNotificationPermission: () => {
              NativeManager.getInstance().callNative('Firebase', 'requestNotificationPermission');
            },
            getFCMToken: callback => {
              // This would need to be called asynchronously
              console.log('Use Firebase listeners for FCM token');
            },
            subscribeToTopic: topic => {
              NativeManager.getInstance().callNative('Firebase', 'subscribeToTopic', {
                topic
              });
            },
            unsubscribeFromTopic: topic => {
              NativeManager.getInstance().callNative('Firebase', 'unsubscribeFromTopic', {
                topic
              });
            },
            logEvent: (eventName, parameters) => {
              NativeManager.getInstance().callNative('Firebase', 'logEvent', {
                eventName,
                parameters
              });
            },
            setUserId: userId => {
              NativeManager.getInstance().callNative('Firebase', 'setUserId', {
                userId
              });
            },
            setUserProperty: (value, name) => {
              NativeManager.getInstance().callNative('Firebase', 'setUserProperty', {
                value,
                name
              });
            },
            logCrashMessage: message => {
              NativeManager.getInstance().callNative('Firebase', 'logCrashMessage', {
                message
              });
            },
            setCrashKey: (value, key) => {
              NativeManager.getInstance().callNative('Firebase', 'setCrashKey', {
                value,
                key
              });
            }
          };

          /**
           * In-App Purchase Manager
           */
          this.iap = {
            requestProducts: productIds => {
              NativeManager.getInstance().callNative('IAP', 'requestProducts', {
                productIds
              });
            },
            purchaseProduct: productId => {
              NativeManager.getInstance().callNative('IAP', 'purchaseProduct', {
                productId
              });
            },
            restorePurchases: () => {
              NativeManager.getInstance().callNative('IAP', 'restorePurchases');
            },
            isProductPurchased: productId => {
              var result = NativeManager.getInstance().callNative('IAP', 'isProductPurchased', {
                productId
              });
              return result.data === true;
            },
            getProductPrice: productId => {
              var _result$data;

              var result = NativeManager.getInstance().callNative('IAP', 'getProductPrice', {
                productId
              });
              return (_result$data = result.data) != null ? _result$data : '';
            }
          };

          /**
           * Device Manager
           */
          this.device = {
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
            checkCameraPermission: () => {
              var _result$data2;

              var result = NativeManager.getInstance().callNative('Device', 'checkCameraPermission');
              return (_result$data2 = result.data) != null ? _result$data2 : 'unknown';
            },
            getDeviceName: () => {
              var _result$data3;

              var result = NativeManager.getInstance().callNative('Device', 'getDeviceName');
              return (_result$data3 = result.data) != null ? _result$data3 : '';
            },
            getDeviceModel: () => {
              var _result$data4;

              var result = NativeManager.getInstance().callNative('Device', 'getDeviceModel');
              return (_result$data4 = result.data) != null ? _result$data4 : '';
            },
            getOSVersion: () => {
              var _result$data5;

              var result = NativeManager.getInstance().callNative('Device', 'getOSVersion');
              return (_result$data5 = result.data) != null ? _result$data5 : '';
            },
            getDeviceId: () => {
              var _result$data6;

              var result = NativeManager.getInstance().callNative('Device', 'getDeviceId');
              return (_result$data6 = result.data) != null ? _result$data6 : '';
            },
            getAvailableStorage: () => {
              var _result$data7;

              var result = NativeManager.getInstance().callNative('Device', 'getAvailableStorage');
              return (_result$data7 = result.data) != null ? _result$data7 : 0;
            },
            getTotalStorage: () => {
              var _result$data8;

              var result = NativeManager.getInstance().callNative('Device', 'getTotalStorage');
              return (_result$data8 = result.data) != null ? _result$data8 : 0;
            },
            getScreenWidth: () => {
              var _result$data9;

              var result = NativeManager.getInstance().callNative('Device', 'getScreenWidth');
              return (_result$data9 = result.data) != null ? _result$data9 : 0;
            },
            getScreenHeight: () => {
              var _result$data10;

              var result = NativeManager.getInstance().callNative('Device', 'getScreenHeight');
              return (_result$data10 = result.data) != null ? _result$data10 : 0;
            },
            getScreenScale: () => {
              var _result$data11;

              var result = NativeManager.getInstance().callNative('Device', 'getScreenScale');
              return (_result$data11 = result.data) != null ? _result$data11 : 1;
            }
          };

          /**
           * Text to Speech Manager
           */
          this.tts = {
            speak: function speak(text, language, rate) {
              if (language === void 0) {
                language = 'en-US';
              }

              if (rate === void 0) {
                rate = 1.0;
              }

              NativeManager.getInstance().callNative('TextToSpeech', 'speak', {
                text,
                language,
                rate
              });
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
            getAvailableLanguages: () => {
              var result = NativeManager.getInstance().callNative('TextToSpeech', 'getAvailableLanguages');
              return Array.isArray(result.data) ? result.data : [];
            }
          };

          /**
           * Rate Us Manager
           */
          this.rateUs = {
            showRateDialog: () => {
              NativeManager.getInstance().callNative('RateUs', 'showRateDialog');
            },
            openAppStore: appId => {
              NativeManager.getInstance().callNative('RateUs', 'openAppStore', {
                appId
              });
            }
          };

          /**
           * Toast Manager
           */
          this.toast = {
            show: function show(message, duration) {
              if (duration === void 0) {
                duration = 2.0;
              }

              NativeManager.getInstance().callNative('Toast', 'showToast', {
                message,
                duration
              });
            },
            showShort: message => {
              NativeManager.getInstance().callNative('Toast', 'showShortToast', {
                message
              });
            },
            showLong: message => {
              NativeManager.getInstance().callNative('Toast', 'showLongToast', {
                message
              });
            }
          };

          /**
           * Share Manager
           */
          this.share = {
            shareText: text => {
              NativeManager.getInstance().callNative('Share', 'shareText', {
                text
              });
            },
            shareTextWithUrl: (text, url) => {
              NativeManager.getInstance().callNative('Share', 'shareTextWithUrl', {
                text,
                url
              });
            },
            shareImage: imagePath => {
              NativeManager.getInstance().callNative('Share', 'shareImage', {
                imagePath
              });
            },
            shareItems: items => {
              NativeManager.getInstance().callNative('Share', 'shareItems', {
                items
              });
            },
            shareViaWhatsApp: message => {
              NativeManager.getInstance().callNative('Share', 'shareViaWhatsApp', {
                message
              });
            },
            shareViaFacebook: (message, url) => {
              NativeManager.getInstance().callNative('Share', 'shareViaFacebook', {
                message,
                url
              });
            },
            shareNative: (text, url) => {
              NativeManager.getInstance().callNative('Share', 'shareNative', {
                text,
                url
              });
            }
          };

          /**
           * Vibration Manager
           */
          this.vibration = {
            vibrate: function vibrate(type) {
              if (type === void 0) {
                type = 'light';
              }

              NativeManager.getInstance().callNative('Vibration', 'vibrate', {
                type
              });
            },
            vibrateLight: () => {
              NativeManager.getInstance().callNative('Vibration', 'vibrate', {
                type: 'light'
              });
            },
            vibrateMedium: () => {
              NativeManager.getInstance().callNative('Vibration', 'vibrate', {
                type: 'medium'
              });
            },
            vibrateHeavy: () => {
              NativeManager.getInstance().callNative('Vibration', 'vibrate', {
                type: 'heavy'
              });
            },
            vibratePattern: pattern => {
              NativeManager.getInstance().callNative('Vibration', 'vibratePattern', {
                pattern
              });
            }
          };

          /**
           * Clipboard Manager
           */
          this.clipboard = {
            copyToClipboard: text => {
              NativeManager.getInstance().callNative('Clipboard', 'copyToClipboard', {
                text
              });
            },
            pasteFromClipboard: () => {
              var _result$data12;

              var result = NativeManager.getInstance().callNative('Clipboard', 'pasteFromClipboard');
              return (_result$data12 = result.data) != null ? _result$data12 : '';
            },
            hasContent: () => {
              var result = NativeManager.getInstance().callNative('Clipboard', 'hasClipboardContent');
              return result.data === true;
            },
            copyUrlToClipboard: url => {
              NativeManager.getInstance().callNative('Clipboard', 'copyUrlToClipboard', {
                url
              });
            },
            clear: () => {
              NativeManager.getInstance().callNative('Clipboard', 'clearClipboard');
            }
          };

          /**
           * GDPR Manager
           */
          this.gdpr = {
            showGDPRPopup: () => {
              NativeManager.getInstance().callNative('GDPR', 'showGDPRPopup');
            },
            hasConsentedToGDPR: () => {
              var result = NativeManager.getInstance().callNative('GDPR', 'hasConsentedToGDPR');
              return result.data === true;
            },
            setGDPRConsent: consented => {
              NativeManager.getInstance().callNative('GDPR', 'setGDPRConsent', {
                consented
              });
            },
            showPrivacyPolicy: url => {
              NativeManager.getInstance().callNative('GDPR', 'showPrivacyPolicy', {
                url
              });
            }
          };
          // Get the native handler exposed by Swift via NativeJavaScriptBridge
          // This is set on the window object during Cocos initialization
          this.nativeHandler = window.NativeHandler || {};

          if (Object.keys(this.nativeHandler).length === 0) {
            console.warn('NativeHandler not found. Make sure CocosBridge.setupNativeHandlers() was called in AppDelegate');
          }
        }

        static getInstance() {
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


        callNative(handler, method, params) {
          if (params === void 0) {
            params = null;
          }

          try {
            if (typeof this.nativeHandler[handler] === 'undefined') {
              console.warn("Native handler not found: " + handler);
              return {
                success: false,
                error: "Handler " + handler + " not found"
              };
            }

            if (typeof this.nativeHandler[handler][method] === 'undefined') {
              console.warn("Native method not found: " + handler + "." + method);
              return {
                success: false,
                error: "Method " + method + " not found in " + handler
              };
            }

            var result = params ? this.nativeHandler[handler][method](params) : this.nativeHandler[handler][method]();
            return {
              success: true,
              data: result
            };
          } catch (error) {
            console.error("Error calling native method " + handler + "." + method + ":", error);
            return {
              success: false,
              error: String(error)
            };
          }
        }

      }; // Export singleton instance

      NativeManager.instance = void 0;

      _export("default", NativeManager.getInstance());

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=fe6d3070855e9cc422254511f42420d1506257b1.js.map