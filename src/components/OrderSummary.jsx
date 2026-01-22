const OrderSummary = () => {
  const orderDetails = {
    customerName: "Prasad Naik",
    phone: "9999999999",
    orderNumber: "Order12312",
    orderValue: 500000.00,
    discount: 2000.00,
    savingPercent: 0.4
  };

  const payableAmount = orderDetails.orderValue - orderDetails.discount;

  const formatCurrency = (amount) => {
    return `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">
          Hi {orderDetails.customerName},
        </h2>
        <p className="text-gray-600 font-medium mt-1">{orderDetails.phone}</p>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-gray-400">
            Order <span className="text-gray-600">{orderDetails.orderNumber}</span> orderNumber
          </span>
          <button className="text-gray-400 flex items-center gap-1 hover:text-gray-600">
            View order
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Inner card for order details */}
      <div className="bg-gray-50 rounded-xl p-5">
        <div className="space-y-3 mb-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-700">Order Value</span>
            <span className="text-gray-900 font-semibold">{formatCurrency(orderDetails.orderValue)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-700">Discount</span>
            <span className="text-gray-900 font-semibold">{formatCurrency(orderDetails.discount)}</span>
          </div>
        </div>

        <div className="bg-orange-50 rounded-lg p-3 mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-orange-500 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 11H9v-2h2v2zm0-4H9V5h2v4z"/>
          </svg>
          <span className="text-orange-700 text-sm">
            Total saving of {orderDetails.savingPercent}% on this order
          </span>
        </div>

        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
          <span className="text-gray-900 font-semibold text-lg">Payable Amount</span>
          <span className="text-gray-900 font-bold text-xl">{formatCurrency(payableAmount)}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
