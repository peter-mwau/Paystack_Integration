import { usePaystackPayment } from "react-paystack";
import React from "react";

const items = [
  {
    id: 1,
    name: "Premium Headphones",
    description: "High quality wireless headphones.",
    amount: 50,
  },
  {
    id: 2,
    name: "Smart Watch",
    description: "Track your fitness and notifications.",
    amount: 120,
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    description: "Portable and powerful sound.",
    amount: 80,
  },
];

const baseConfig = {
  publicKey: "pk_live_b5eaea9e181402ddce9aa518e6d3472fcfa12ec0", // Replace with your live public key
  email: "juniorindike017@gmail.com",
  currency: "USD",
};

const onSuccess = (reference) => {
  console.log(reference);
};

const onClose = () => {
  console.log("closed");
};

const USDPage = () => {
  const [selectedItem, setSelectedItem] = React.useState(null);
  const [paymentConfig, setPaymentConfig] = React.useState(null);
  const initializePayment = paymentConfig
    ? usePaystackPayment(paymentConfig)
    : null;

  const pay = (item) => {
    setPaymentConfig({
      ...baseConfig,
      amount: item.amount * 100, // USD cents
      reference: new Date().getTime().toString(),
    });
    setSelectedItem(item);
  };

  React.useEffect(() => {
    if (initializePayment && selectedItem) {
      initializePayment(onSuccess, onClose);
      setSelectedItem(null);
      setPaymentConfig(null);
    }
  }, [initializePayment, selectedItem]);

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      {items.map((item) => (
        <div
          key={item.id}
          className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center"
        >
          <h2 className="text-xl font-bold mb-2">{item.name}</h2>
          <p className="mb-4 text-gray-600">{item.description}</p>
          <span className="text-lg font-semibold mb-4">${item.amount}</span>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            onClick={() => pay(item)}
          >
            Pay with Paystack
          </button>
        </div>
      ))}
    </div>
  );
};

export default USDPage;
