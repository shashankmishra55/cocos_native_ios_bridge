# Native Handlers Setup Flow

## Where are we setting the nativeHandlers?

### 🔵 Step 1: Swift Initialization (Native Layer)
**File:** [native/ios/NativeHandler.swift](native/ios/NativeHandler.swift)

```swift
class NativeHandler {
    static let shared = NativeHandler()
    
    private var handlers: [String: Any] = [:]
    
    private init() {
        initializeHandlers()  // ← Register all handlers here
    }
    
    private func initializeHandlers() {
        handlers["SocialLogin"] = SocialLoginHandler.shared
        handlers["AdsManager"] = AdsManagerHandler.shared
        handlers["Firebase"] = FirebaseHandler.shared
        handlers["IAP"] = IAPHandler.shared
        handlers["Device"] = DeviceManagerHandler.shared
        handlers["TextToSpeech"] = TextToSpeechHandler.shared
        handlers["RateUs"] = RateUsHandler.shared
        handlers["Toast"] = ToastHandler.shared
        handlers["Share"] = ShareHandler.shared
        handlers["Vibration"] = VibrationHandler.shared
        handlers["Clipboard"] = ClipboardHandler.shared
        handlers["GDPR"] = GDPRHandler.shared
    }
}
```

**What's happening:**
- Each handler singleton is created on first access
- All handlers are registered in a dictionary with string keys
- This dictionary is what gets exposed to JavaScript

---

### 🟣 Step 2: JavaScript Bridge (Bridge Layer)
**File:** [native/ios/NativeJavaScriptBridge.swift](native/ios/NativeJavaScriptBridge.swift)

```swift
class NativeJavaScriptBridge {
    static let shared = NativeJavaScriptBridge()
    
    /// Initialize the JavaScript bridge
    func initializeBridge(with jsContext: JSContext) {
        // Create a wrapper object
        let handlerWrapper = JSValue(newObjectIn: jsContext)
        
        // Expose each handler to JavaScript
        handlerWrapper?.setValue(SocialLoginHandler.shared, forProperty: "SocialLogin")
        handlerWrapper?.setValue(AdsManagerHandler.shared, forProperty: "AdsManager")
        // ... etc for all handlers
        
        // Make it available as window.NativeHandler
        jsContext.setObject(handlerWrapper, forKeyedSubscript: "NativeHandler" as NSString)
    }
}
```

**What's happening:**
- Creates a JavaScript-friendly wrapper object
- Each handler is exposed as a property
- The wrapper is assigned to `window.NativeHandler`
- Now JavaScript can access: `window.NativeHandler.SocialLogin`, etc.

---

### 🔴 Step 3: AppDelegate Initialization (Setup Layer)
**File:** [native/ios/AppDelegateSetup.swift](native/ios/AppDelegateSetup.swift)

```swift
extension AppDelegate {
    func setupNativeHandlers() {
        // Initialize Firebase
        FirebaseApp.configure()
        
        // Initialize NativeHandler (triggers initializeHandlers())
        _ = NativeHandler.shared
        
        // For Cocos Creator, use the Cocos bridge
        CocosBridge.setupNativeHandlers()
    }
}
```

In your actual AppDelegate.swift:

```swift
@main
class AppDelegate: UIResponder, UIApplicationDelegate {
    func application(_ application: UIApplication,
                     didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        
        setupNativeHandlers()  // ← Call this!
        return true
    }
}
```

**What's happening:**
- Initializes Firebase
- Creates the NativeHandler singleton
- Exposes it to the JavaScript bridge
- Now TypeScript/JavaScript can access it

---

### 🟡 Step 4: TypeScript Bridge (Game Layer)
**File:** [assets/scripts/native/NativeManager.ts](assets/scripts/native/NativeManager.ts)

```typescript
class NativeManager {
    private nativeHandler: any;

    private constructor() {
        // ← This is where it's retrieved from!
        this.nativeHandler = (window as any).NativeHandler || {};
    }

    private callNative(handler: string, method: string, params: any = null): NativeResult {
        // Dynamic reflection-based call
        const result = params
            ? this.nativeHandler[handler][method](params)
            : this.nativeHandler[handler][method]();
        
        return { success: true, data: result };
    }
}
```

**What's happening:**
- Retrieves the `NativeHandler` from `window`
- Uses reflection to dynamically call methods
- All game code uses this singleton

---

## Complete Flow Chart

```
┌─────────────────────────────────────────────────────────────────┐
│ AppDelegate.swift (application:didFinish...)                   │
│  └─ setupNativeHandlers()                                      │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│ NativeHandler.swift (singleton initialization)                 │
│  └─ initializeHandlers()                                       │
│      ├─ SocialLoginHandler.shared                              │
│      ├─ AdsManagerHandler.shared                               │
│      ├─ FirebaseHandler.shared                                 │
│      └─ ... (all 12 handlers)                                  │
│                                                                │
│ Result: handlers: [String: Any] dictionary                     │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│ NativeJavaScriptBridge.swift (bridge layer)                    │
│  └─ initializeBridge(jsContext)                                │
│      ├─ Creates handlerWrapper object                          │
│      ├─ Adds each handler as property                          │
│      └─ jsContext.setObject(handlerWrapper, "NativeHandler")  │
│                                                                │
│ Result: window.NativeHandler = { SocialLogin, AdsManager, ... }│
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│ NativeManager.ts (game layer)                                  │
│  └─ private constructor()                                      │
│      └─ this.nativeHandler = window.NativeHandler              │
│                                                                │
│ Now can call:                                                  │
│  NativeManager.social.signInWithApple()                        │
│  NativeManager.ads.loadBannerAd(id)                            │
│  etc...                                                        │
└─────────────────────────────────────────────────────────────────┘
```

---

## Summary: Where are nativeHandlers Set?

| Location | What Happens | File |
|----------|-------------|------|
| **Swift Init** | Handlers are created and registered | `NativeHandler.swift` |
| **Bridge Layer** | Handlers are exposed to JS | `NativeJavaScriptBridge.swift` |
| **AppDelegate** | Bridge is initialized | `AppDelegateSetup.swift` + `AppDelegate.swift` |
| **Window Object** | Assigned to `window.NativeHandler` | JavaScript environment |
| **NativeManager** | Retrieved and used for reflection | `NativeManager.ts` |

**Key Point:** The nativeHandlers are set up in a **4-layer system**:
1. **Native Creation** (Swift)
2. **Bridge Exposure** (JavaScriptCore)
3. **AppDelegate Initialization** (App startup)
4. **Game Usage** (TypeScript reflection)

This creates a clean separation of concerns and makes it easy to add new handlers without modifying the TypeScript layer!
