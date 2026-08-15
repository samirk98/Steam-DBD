import { useState } from 'react';
import { Link } from 'react-router-dom';
import SteamHeader from '../components/SteamHeader';
import SteamFooter from '../components/SteamFooter';

export default function CheckoutPage() {
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [agreed, setAgreed] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const cartItems = [
    {
      id: 1,
      name: 'Dead by Daylight',
      image: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/381210/header.jpg?t=1784216454',
      price: 19.99,
      platform: 'Windows',
    },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const tax = subtotal * 0.0;
  const total = subtotal + tax;

  const handlePurchase = () => {
    if (!agreed) return;
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccess(true);
    }, 2000);
  };

  const paymentMethods = [
    { id: 'card', label: 'Credit Card', icon: '💳' },
    { id: 'paypal', label: 'PayPal', icon: '🅿️' },
    { id: 'wallet', label: 'Steam Wallet', icon: '👛' },
    { id: 'ideal', label: 'iDEAL', icon: '🏦' },
  ];

  if (showSuccess) {
    return (
      <div className="min-h-screen steam-gradient">
        <SteamHeader />
        <div className="max-w-[600px] mx-auto py-16 text-center animate-fadeIn">
          <div className="bg-[#1b2838]/60 border border-[#2a475e]/30 rounded-sm p-8">
            <div className="text-5xl mb-4">🎉</div>
            <h1 className="text-2xl text-white font-light mb-3">Thank you for your purchase!</h1>
            <p className="text-steam-text text-[13px] mb-2">
              Dead by Daylight has been added to your Steam Library.
            </p>
            <p className="text-steam-text-dark text-[12px] mb-6">
              A confirmation email has been sent to your account email address.
            </p>
            <div className="bg-[#0a1a2a]/60 rounded-sm p-4 mb-6 border border-[#2a475e]/20">
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-steam-text">Total charged:</span>
                <span className="text-steam-green-light font-medium text-lg">${total.toFixed(2)}</span>
              </div>
            </div>
            <div className="flex gap-3 justify-center">
              <button className="bg-steam-accent hover:bg-steam-accent-hover text-white text-[13px] font-medium px-6 py-2 rounded-sm transition-colors duration-200">
                Install Now
              </button>
              <Link
                to="/"
                className="bg-[#2a475e]/50 hover:bg-[#2a475e] border border-[#2a475e] text-steam-text hover:text-white text-[13px] px-6 py-2 rounded-sm transition-all duration-200"
              >
                Return to Store
              </Link>
            </div>
          </div>
        </div>
        <SteamFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen steam-gradient">
      <SteamHeader />

      <div className="max-w-[940px] mx-auto py-6">
        {/* Page title */}
        <div className="mb-6 animate-fadeIn">
          <h1 className="text-[22px] text-white font-light tracking-wide">Your Shopping Cart</h1>
          <div className="h-[1px] bg-gradient-to-r from-steam-blue-light/50 to-transparent mt-2" />
        </div>

        <div className="flex gap-6">
          {/* Left column - Cart items + Payment */}
          <div className="flex-1 min-w-0">
            {/* Cart items */}
            <div className="space-y-2 mb-6 animate-slideIn">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#1b2838]/60 border border-[#2a475e]/30 rounded-sm overflow-hidden hover:border-[#2a475e]/60 transition-colors duration-200"
                >
                  <div className="flex items-center p-3 gap-4">
                    {/* Game image */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-[184px] h-[69px] object-cover rounded-sm shrink-0"
                    />

                    {/* Game info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white text-[14px] font-normal mb-1">{item.name}</h3>
                      <div className="flex items-center gap-2 text-[11px] text-steam-text-dark">
                        <span className="bg-[#2a475e]/40 px-1.5 py-0.5 rounded-sm">{item.platform}</span>
                      </div>
                    </div>

                    {/* Price + Remove */}
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="text-white text-[15px] font-medium">${item.price.toFixed(2)}</span>
                      <Link
                        to="/"
                        className="text-[11px] text-steam-text-dark hover:text-steam-negative transition-colors duration-200 cursor-pointer"
                      >
                        Remove
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Continue shopping */}
            <div className="mb-6">
              <Link
                to="/"
                className="text-[12px] text-steam-blue-light hover:text-white transition-colors duration-200 flex items-center gap-1"
              >
                ← Continue Shopping
              </Link>
            </div>

            {/* Payment methods */}
            <div className="animate-slideIn" style={{ animationDelay: '0.15s' }}>
              <h2 className="text-sm text-white font-normal mb-3">Payment Method</h2>
              <div className="grid grid-cols-2 gap-2">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setSelectedPayment(method.id)}
                    className={`flex items-center gap-3 p-3 rounded-sm border transition-all duration-200 text-left ${
                      selectedPayment === method.id
                        ? 'bg-[#1a3a5c]/60 border-steam-blue-light/50 text-white shadow-md shadow-steam-blue-light/10'
                        : 'bg-[#1b2838]/40 border-[#2a475e]/30 text-steam-text-dark hover:bg-[#1b2838]/60 hover:border-[#2a475e]/50 hover:text-steam-text'
                    }`}
                  >
                    <span className="text-xl">{method.icon}</span>
                    <span className="text-[13px]">{method.label}</span>
                  </button>
                ))}
              </div>

              {/* Credit card form */}
              {selectedPayment === 'card' && (
                <div className="mt-4 bg-[#1b2838]/40 border border-[#2a475e]/20 rounded-sm p-4 animate-fadeIn">
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[11px] text-steam-text-dark mb-1">Card Number</label>
                      <input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        className="w-full bg-steam-input border border-steam-input-border text-steam-text text-[13px] px-3 py-2 rounded-sm focus:outline-none focus:border-steam-blue-light/50 placeholder:text-steam-text-dark/40 transition-all duration-200"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-steam-text-dark mb-1">Expiration</label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="w-full bg-steam-input border border-steam-input-border text-steam-text text-[13px] px-3 py-2 rounded-sm focus:outline-none focus:border-steam-blue-light/50 placeholder:text-steam-text-dark/40 transition-all duration-200"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-steam-text-dark mb-1">CVV</label>
                        <input
                          type="text"
                          placeholder="123"
                          className="w-full bg-steam-input border border-steam-input-border text-steam-text text-[13px] px-3 py-2 rounded-sm focus:outline-none focus:border-steam-blue-light/50 placeholder:text-steam-text-dark/40 transition-all duration-200"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] text-steam-text-dark mb-1">Name on Card</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        className="w-full bg-steam-input border border-steam-input-border text-steam-text text-[13px] px-3 py-2 rounded-sm focus:outline-none focus:border-steam-blue-light/50 placeholder:text-steam-text-dark/40 transition-all duration-200"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-steam-text-dark mb-1">Billing Address</label>
                      <input
                        type="text"
                        placeholder="123 Main St, City, Country"
                        className="w-full bg-steam-input border border-steam-input-border text-steam-text text-[13px] px-3 py-2 rounded-sm focus:outline-none focus:border-steam-blue-light/50 placeholder:text-steam-text-dark/40 transition-all duration-200"
                      />
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <input
                        type="checkbox"
                        id="saveCard"
                        className="w-3.5 h-3.5 rounded-sm bg-steam-input border-steam-input-border accent-steam-blue-light cursor-pointer"
                      />
                      <label htmlFor="saveCard" className="text-[11px] text-steam-text-dark cursor-pointer">
                        Save this payment method for future purchases
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {selectedPayment === 'paypal' && (
                <div className="mt-4 bg-[#1b2838]/40 border border-[#2a475e]/20 rounded-sm p-4 text-center animate-fadeIn">
                  <p className="text-steam-text-dark text-[13px] mb-3">
                    You will be redirected to PayPal to complete your purchase.
                  </p>
                  <div className="text-3xl">🅿️</div>
                </div>
              )}

              {selectedPayment === 'wallet' && (
                <div className="mt-4 bg-[#1b2838]/40 border border-[#2a475e]/20 rounded-sm p-4 animate-fadeIn">
                  <div className="flex items-center justify-between text-[13px] mb-2">
                    <span className="text-steam-text-dark">Current Wallet Balance:</span>
                    <span className="text-steam-green-light font-medium">$50.00</span>
                  </div>
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="text-steam-text-dark">After Purchase:</span>
                    <span className="text-steam-text">${(50 - total).toFixed(2)}</span>
                  </div>
                </div>
              )}

              {selectedPayment === 'ideal' && (
                <div className="mt-4 bg-[#1b2838]/40 border border-[#2a475e]/20 rounded-sm p-4 animate-fadeIn">
                  <div>
                    <label className="block text-[11px] text-steam-text-dark mb-1">Select your bank</label>
                    <select className="w-full bg-steam-input border border-steam-input-border text-steam-text text-[13px] px-3 py-2 rounded-sm focus:outline-none focus:border-steam-blue-light/50 transition-all duration-200">
                      <option>ABN AMRO</option>
                      <option>ING</option>
                      <option>Rabobank</option>
                      <option>SNS Bank</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right column - Order summary */}
          <div className="w-[300px] shrink-0">
            <div className="bg-[#1b2838]/60 border border-[#2a475e]/30 rounded-sm p-4 sticky top-[120px] animate-slideIn" style={{ animationDelay: '0.2s' }}>
              <h2 className="text-sm text-white font-normal mb-4 pb-2 border-b border-[#2a475e]/30">
                Order Summary
              </h2>

              {/* Item list */}
              <div className="space-y-2 mb-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-[12px]">
                    <span className="text-steam-text truncate mr-3">{item.name}</span>
                    <span className="text-steam-text shrink-0">${item.price.toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="h-[1px] bg-[#2a475e]/30 mb-3" />

              {/* Subtotal */}
              <div className="space-y-1.5 text-[12px] mb-3">
                <div className="flex justify-between">
                  <span className="text-steam-text-dark">Subtotal</span>
                  <span className="text-steam-text">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-steam-text-dark">Estimated Tax</span>
                  <span className="text-steam-text">${tax.toFixed(2)}</span>
                </div>
              </div>

              {/* Total */}
              <div className="h-[1px] bg-[#2a475e]/30 mb-3" />
              <div className="flex justify-between items-center mb-4">
                <span className="text-white text-[14px] font-medium">Total</span>
                <span className="text-steam-green-light text-[18px] font-medium">${total.toFixed(2)}</span>
              </div>

              {/* Agreement */}
              <div className="mb-4">
                <label className="flex items-start gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="w-3.5 h-3.5 mt-0.5 rounded-sm bg-steam-input border-steam-input-border accent-steam-blue-light cursor-pointer shrink-0"
                  />
                  <span className="text-[10px] text-steam-text-dark group-hover:text-steam-text transition-colors duration-200 leading-relaxed">
                    I agree that this purchase is subject to the{' '}
                    <a href="#" className="text-steam-blue-light hover:text-white transition-colors duration-200">
                      Steam Subscriber Agreement
                    </a>
                    . My payment method will be charged ${total.toFixed(2)}.
                  </span>
                </label>
              </div>

              {/* Purchase button */}
              <button
                onClick={handlePurchase}
                disabled={!agreed || isProcessing}
                className={`w-full py-2.5 rounded-sm text-[14px] font-medium transition-all duration-300 ${
                  agreed && !isProcessing
                    ? 'bg-steam-accent hover:bg-steam-accent-hover text-white cursor-pointer animate-pulse-glow'
                    : 'bg-[#2a475e]/40 text-steam-text-dark cursor-not-allowed'
                }`}
              >
                {isProcessing ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Processing...
                  </span>
                ) : (
                  'Purchase'
                )}
              </button>

              {/* Security note */}
              <div className="mt-3 flex items-center gap-1.5 justify-center">
                <svg className="w-3 h-3 text-steam-text-dark" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/>
                </svg>
                <span className="text-[10px] text-steam-text-dark">Secured by SSL encryption</span>
              </div>
            </div>

            {/* Gift option */}
            <div className="mt-3 bg-[#1b2838]/40 border border-[#2a475e]/20 rounded-sm p-3">
              <button className="flex items-center gap-2 text-[12px] text-steam-text-dark hover:text-steam-blue-light transition-colors duration-200 w-full">
                <span>🎁</span>
                <span>Purchase as a gift</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <SteamFooter />
    </div>
  );
}
