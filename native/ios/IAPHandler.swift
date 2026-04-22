import Foundation
import StoreKit

/// Handles In-App Purchases
class IAPHandler: NSObject {
    static let shared = IAPHandler()
    
    var products: [SKProduct] = []
    var onPurchaseSuccess: ((String) -> Void)?
    var onPurchaseFailure: ((String) -> Void)?
    var onProductsLoaded: (([SKProduct]) -> Void)?
    
    override private init() {
        super.init()
        SKPaymentQueue.default().add(self)
    }
    
    deinit {
        SKPaymentQueue.default().remove(self)
    }
    
    /// Request product information
    func requestProducts(_ productIds: [String]) {
        let request = SKProductsRequest(productIdentifiers: Set(productIds))
        request.delegate = self
        request.start()
    }
    
    /// Purchase a product
    func purchaseProduct(_ productId: String) {
        guard let product = products.first(where: { $0.productIdentifier == productId }) else {
            NSLog("Product not found: \(productId)")
            onPurchaseFailure?("Product not found")
            return
        }
        
        let payment = SKPayment(product: product)
        SKPaymentQueue.default().add(payment)
    }
    
    /// Restore purchases
    func restorePurchases() {
        SKPaymentQueue.default().restoreCompletedTransactions()
    }
    
    /// Check if product is purchased
    func isProductPurchased(_ productId: String) -> Bool {
        // This would need to be checked against your backend or receipt
        NSLog("Checking if product purchased: \(productId)")
        return false
    }
    
    /// Get product price as string
    func getProductPrice(_ productId: String) -> String {
        guard let product = products.first(where: { $0.productIdentifier == productId }) else {
            return ""
        }
        
        let formatter = NumberFormatter()
        formatter.numberStyle = .currency
        formatter.locale = product.priceLocale
        return formatter.string(from: product.price) ?? ""
    }
}

// MARK: - SKProductsRequestDelegate
extension IAPHandler: SKProductsRequestDelegate {
    func productsRequest(_ request: SKProductsRequest, didReceive response: SKProductsResponse) {
        self.products = response.products
        NSLog("Loaded \(response.products.count) products")
        onProductsLoaded?(response.products)
        
        if !response.invalidProductIdentifiers.isEmpty {
            NSLog("Invalid product identifiers: \(response.invalidProductIdentifiers)")
        }
    }
    
    func request(_ request: SKRequest, didFailWithError error: Error) {
        NSLog("Product request failed: \(error.localizedDescription)")
    }
}

// MARK: - SKPaymentTransactionObserver
extension IAPHandler: SKPaymentTransactionObserver {
    func paymentQueue(_ queue: SKPaymentQueue, updatedTransactions transactions: [SKPaymentTransaction]) {
        for transaction in transactions {
            switch transaction.transactionState {
            case .purchased:
                NSLog("Purchase successful: \(transaction.payment.productIdentifier)")
                onPurchaseSuccess?(transaction.payment.productIdentifier)
                SKPaymentQueue.default().finishTransaction(transaction)
                
            case .failed:
                NSLog("Purchase failed: \(transaction.error?.localizedDescription ?? "Unknown error")")
                onPurchaseFailure?(transaction.error?.localizedDescription ?? "Unknown error")
                SKPaymentQueue.default().finishTransaction(transaction)
                
            case .restored:
                NSLog("Purchase restored: \(transaction.payment.productIdentifier)")
                onPurchaseSuccess?(transaction.payment.productIdentifier)
                SKPaymentQueue.default().finishTransaction(transaction)
                
            case .deferred, .purchasing:
                NSLog("Purchase in progress: \(transaction.payment.productIdentifier)")
            @unknown default:
                break
            }
        }
    }
}
