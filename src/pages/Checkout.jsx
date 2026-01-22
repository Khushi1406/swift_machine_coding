import OrderSummary from '../components/OrderSummary';
import PaymentMethod from '../components/PaymentMethod';

const Checkout = () => {
  const handleProceedToPay = () => {
    alert('Processing payment...');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-700 to-gray-800 py-8 px-4">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="mb-6">
          <p className="text-gray-400 text-sm mb-1">Paying to</p>
          <h1 className="text-red-500 text-3xl font-bold">homefood</h1>
        </div>

        {/* Main Card with Order Summary and Payment Methods */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-4">
          <OrderSummary />
          
          <div className="mt-6 pt-6">
            <PaymentMethod />
          </div>
          
          {/* Footer inside card */}
          <div className="text-center mt-8 pt-4 pb-2">
            <p className="text-gray-500 text-sm">
              Powered by{' '}
              <span className="inline-flex items-center gap-1">
                <svg className="w-4 h-4 text-green-500" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
                </svg>
                <span className="font-semibold text-gray-800">SWIFT PAY</span>
              </span>
            </p>
          </div>
        </div>

        {/* Proceed to Pay Button */}
        <button
          onClick={handleProceedToPay}
          className="w-full bg-gray-600 hover:bg-gray-700 text-white font-semibold py-4 rounded-lg transition-colors mt-4"
        >
          PROCEED TO PAY
        </button>
      </div>
    </div>
  );
};

export default Checkout;
