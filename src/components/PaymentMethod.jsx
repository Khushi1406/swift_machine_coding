import { useState } from 'react';
import PaymentOption from './PaymentOption';

const PaymentMethod = () => {
  const [expandedOption, setExpandedOption] = useState(null);

  const paymentOptions = [
    {
      id: 'upi',
      label: 'UPI',
      icon: (
        <svg viewBox="0 0 32 32" className="w-full h-full">
          <rect width="32" height="32" rx="4" fill="#5F259F"/>
          <path d="M8 12h16M8 16h16M8 20h12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      id: 'wallet',
      label: 'Wallet',
      icon: (
        <svg viewBox="0 0 32 32" className="w-full h-full">
          <rect x="4" y="8" width="24" height="16" rx="2" fill="none" stroke="#666" strokeWidth="2"/>
          <rect x="20" y="13" width="6" height="6" rx="1" fill="#666"/>
        </svg>
      )
    },
    {
      id: 'card',
      label: 'Debit / Credit Card',
      icon: (
        <svg viewBox="0 0 32 32" className="w-full h-full">
          <rect x="3" y="8" width="26" height="16" rx="2" fill="none" stroke="#666" strokeWidth="2"/>
          <rect x="3" y="11" width="26" height="4" fill="#666"/>
          <rect x="6" y="18" width="8" height="2" rx="1" fill="#666"/>
        </svg>
      )
    },
    {
      id: 'netbanking',
      label: 'Net Banking',
      icon: (
        <svg viewBox="0 0 32 32" className="w-full h-full">
          <path d="M4 14h24M16 6L4 14v12h24V14L16 6z" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <rect x="12" y="18" width="8" height="8" fill="#666"/>
        </svg>
      )
    }
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-gray-500 text-sm mb-3">Select Payment Method</h3>
      {paymentOptions.map((option) => (
        <PaymentOption
          key={option.id}
          icon={option.icon}
          label={option.label}
          isExpanded={expandedOption === option.id}
          onClick={() => setExpandedOption(expandedOption === option.id ? null : option.id)}
        />
      ))}
    </div>
  );
};

export default PaymentMethod;
