System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Label, Button, NativeManager, _dec, _dec2, _class, _class2, _descriptor, _crd, ccclass, property, NativeManagerExample;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfNativeManager(extras) {
    _reporterNs.report("NativeManager", "./native/NativeManager", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Component = _cc.Component;
      Label = _cc.Label;
      Button = _cc.Button;
    }, function (_unresolved_2) {
      NativeManager = _unresolved_2.default;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "f97b9xJSSRJ3J9SX3kyGZRt", "NativeManagerExample", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Label', 'Button']);

      ({
        ccclass,
        property
      } = _decorator);
      /**
       * Example usage of NativeManager for iOS native features
       */

      _export("NativeManagerExample", NativeManagerExample = (_dec = ccclass('NativeManagerExample'), _dec2 = property(Label), _dec(_class = (_class2 = class NativeManagerExample extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "statusLabel", _descriptor, this);
        }

        onLoad() {
          this.log('NativeManager Example initialized');
          this.setupUI();
        }

        setupUI() {
          // Social Login
          this.setupButton('AppleSignIn', () => this.handleAppleSignIn());
          this.setupButton('GoogleSignIn', () => this.handleGoogleSignIn());
          this.setupButton('FacebookSignIn', () => this.handleFacebookSignIn()); // Ads

          this.setupButton('LoadBannerAd', () => this.handleLoadBannerAd());
          this.setupButton('ShowInterstitial', () => this.handleShowInterstitial());
          this.setupButton('ShowRewarded', () => this.handleShowRewarded()); // Firebase

          this.setupButton('LogEvent', () => this.handleLogEvent());
          this.setupButton('RequestNotifications', () => this.handleRequestNotifications()); // Device

          this.setupButton('GetDeviceInfo', () => this.handleGetDeviceInfo());
          this.setupButton('RequestCameraPermission', () => this.handleRequestCameraPermission()); // Other Features

          this.setupButton('TextToSpeech', () => this.handleTextToSpeech());
          this.setupButton('ShowRateUs', () => this.handleShowRateUs());
          this.setupButton('ShowToast', () => this.handleShowToast());
          this.setupButton('Vibrate', () => this.handleVibrate());
          this.setupButton('CopyToClipboard', () => this.handleCopyToClipboard());
          this.setupButton('ShareText', () => this.handleShareText());
          this.setupButton('ShowGDPR', () => this.handleShowGDPR());
        }

        setupButton(name, callback) {
          var node = this.node.getChildByName(name);

          if (node) {
            var button = node.getComponent(Button);

            if (button) {
              button.node.on(Button.EventType.CLICK, callback, this);
            }
          }
        }

        log(message) {
          console.log("[NativeManager] " + message);

          if (this.statusLabel) {
            this.statusLabel.string = message;
          }
        } // MARK: - Social Login


        handleAppleSignIn() {
          this.log('Starting Apple Sign In...');
          (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
            error: Error()
          }), NativeManager) : NativeManager).social.signInWithApple();
        }

        handleGoogleSignIn() {
          this.log('Starting Google Sign In...');
          (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
            error: Error()
          }), NativeManager) : NativeManager).social.signInWithGoogle();
        }

        handleFacebookSignIn() {
          this.log('Starting Facebook Sign In...');
          (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
            error: Error()
          }), NativeManager) : NativeManager).social.signInWithFacebook();
        } // MARK: - Ads


        handleLoadBannerAd() {
          this.log('Loading banner ad...');
          var adUnitId = 'ca-app-pub-3940256099942544/6300978111'; // Test ad unit

          (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
            error: Error()
          }), NativeManager) : NativeManager).ads.loadBannerAd(adUnitId, 'bottom');
        }

        handleShowInterstitial() {
          this.log('Loading interstitial ad...');
          var adUnitId = 'ca-app-pub-3940256099942544/4411468910'; // Test ad unit

          (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
            error: Error()
          }), NativeManager) : NativeManager).ads.loadInterstitialAd(adUnitId);
          setTimeout(() => {
            (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
              error: Error()
            }), NativeManager) : NativeManager).ads.showInterstitialAd();
          }, 2000);
        }

        handleShowRewarded() {
          this.log('Loading rewarded ad...');
          var adUnitId = 'ca-app-pub-3940256099942544/1712485313'; // Test ad unit

          (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
            error: Error()
          }), NativeManager) : NativeManager).ads.loadRewardedAd(adUnitId);
          setTimeout(() => {
            (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
              error: Error()
            }), NativeManager) : NativeManager).ads.showRewardedAd();
          }, 2000);
        } // MARK: - Firebase


        handleLogEvent() {
          this.log('Logging Firebase event...');
          (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
            error: Error()
          }), NativeManager) : NativeManager).firebase.logEvent('level_complete', {
            level: 1,
            score: 1000,
            difficulty: 'easy'
          });
        }

        handleRequestNotifications() {
          this.log('Requesting notification permission...');
          (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
            error: Error()
          }), NativeManager) : NativeManager).firebase.requestNotificationPermission();
        } // MARK: - Device


        handleGetDeviceInfo() {
          var deviceName = (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
            error: Error()
          }), NativeManager) : NativeManager).device.getDeviceName();
          var model = (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
            error: Error()
          }), NativeManager) : NativeManager).device.getDeviceModel();
          var osVersion = (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
            error: Error()
          }), NativeManager) : NativeManager).device.getOSVersion();
          var deviceId = (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
            error: Error()
          }), NativeManager) : NativeManager).device.getDeviceId();
          var info = "Device: " + deviceName + "\nModel: " + model + "\nOS: " + osVersion + "\nID: " + deviceId;
          this.log(info);
        }

        handleRequestCameraPermission() {
          this.log('Requesting camera permission...');
          (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
            error: Error()
          }), NativeManager) : NativeManager).device.requestCameraPermission();
        } // MARK: - Text to Speech


        handleTextToSpeech() {
          this.log('Speaking...');
          (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
            error: Error()
          }), NativeManager) : NativeManager).tts.speak('Hello from Cocos Creator!', 'en-US', 1.0);
        } // MARK: - Rate Us


        handleShowRateUs() {
          this.log('Showing rate us dialog...');
          (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
            error: Error()
          }), NativeManager) : NativeManager).rateUs.showRateDialog();
        } // MARK: - Toast


        handleShowToast() {
          this.log('Showing toast...');
          (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
            error: Error()
          }), NativeManager) : NativeManager).toast.show('Hello from Native!', 2.0);
        } // MARK: - Vibration


        handleVibrate() {
          this.log('Vibrating...');
          (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
            error: Error()
          }), NativeManager) : NativeManager).vibration.vibrateMedium();
        } // MARK: - Clipboard


        handleCopyToClipboard() {
          this.log('Copying to clipboard...');
          (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
            error: Error()
          }), NativeManager) : NativeManager).clipboard.copyToClipboard('Hello Cocos!');
          (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
            error: Error()
          }), NativeManager) : NativeManager).toast.show('Text copied!', 1.5);
        } // MARK: - Share


        handleShareText() {
          this.log('Sharing text...');
          (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
            error: Error()
          }), NativeManager) : NativeManager).share.shareText('Check out my awesome game made with Cocos Creator!');
        } // MARK: - GDPR


        handleShowGDPR() {
          this.log('Showing GDPR popup...');
          (_crd && NativeManager === void 0 ? (_reportPossibleCrUseOfNativeManager({
            error: Error()
          }), NativeManager) : NativeManager).gdpr.showGDPRPopup();
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "statusLabel", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=fdb414e51031555b6145a468d2a27e170ff58072.js.map