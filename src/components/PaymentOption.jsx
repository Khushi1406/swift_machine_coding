const PaymentOption = ({ icon, label, onClick, isExpanded }) => {
  return (
    <div 
      onClick={onClick}
      className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-50 transition-all"
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 flex items-center justify-center">
          {icon}
        </div>
        <span className="text-gray-700 font-medium">{label}</span>
      </div>
      <svg 
        className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  );
};

export default PaymentOption;
