import { usePaystackPayment } from "react-paystack";
import "./App.css";
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import USDPage from "./pages/USDPage";
import KESPage from "./pages/KESPage";

// // Default config, amount will be set dynamically
// const baseConfig = {
//   reference: new Date().getTime().toString(),
//   email: "juniorindike017@gmail.com",
//   publicKey: "pk_live_b5eaea9e181402ddce9aa518e6d3472fcfa12ec0",
// };

// // you can call this function anything
// const onSuccess = (reference) => {
//   // Implementation for whatever you want to do with reference and after success call.
//   console.log(reference);
// };

// // you can call this function anything
// const onClose = () => {
//   // implementation for  whatever you want to do when the Paystack dialog closed.
//   console.log("closed");
// };

// import { useState } from "react";

// const PaystackHookExample = () => {
//   const [amount, setAmount] = useState(0);
//   const [email, setEmail] = useState("");
//   const [currency, setCurrency] = useState("KES");

//   const initializePayment = usePaystackPayment({
//     ...baseConfig,
//     amount: Number(amount) * 100, // Convert to lowest denomination
//     email: email || baseConfig.email,
//     currency,
//     reference: new Date().getTime().toString(),
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!amount || amount <= 0) {
//       alert("Please enter a valid amount");
//       return;
//     }
//     initializePayment(onSuccess, onClose);
//   };

//   return (
//     <form onSubmit={handleSubmit} style={{ marginTop: 20 }}>
//       <div>
//         <label>
//           Email:
//           <input
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Enter your email"
//             required
//           />
//         </label>
//       </div>
//       <div style={{ marginTop: 10 }}>
//         <label>
//           Amount:
//           <input
//             type="number"
//             value={amount}
//             onChange={(e) => setAmount(e.target.value)}
//             placeholder={
//               currency === "USD" ? "Enter amount in USD" : "Enter amount in Ksh"
//             }
//             min="1"
//             required
//           />
//         </label>
//       </div>
//       <div style={{ marginTop: 10 }}>
//         <label>
//           Currency:
//           <select
//             value={currency}
//             onChange={(e) => setCurrency(e.target.value)}
//           >
//             <option value="KES">KES (Kenyan Shilling)</option>
//             <option value="USD">USD (US Dollar)</option>
//           </select>
//         </label>
//       </div>
//       <button type="submit" style={{ marginTop: 15 }}>
//         Pay with Paystack
//       </button>
//     </form>
//   );
// };

function App() {
  return (
    // <div className="App">
    //   <header className="App-header">
    //     {/* <img src={logo} className="App-logo" alt="logo" /> */}
    //     <p>
    //       Edit <code>src/App.js</code> and save to reload.
    //     </p>
    //     <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //   </header>
    //   <PaystackHookExample />
    // </div>
    <>
      <Navbar />
      <Routes>
        <Route path="/usd" element={<USDPage />} />
        <Route path="/kes" element={<KESPage />} />
      </Routes>
    </>
  );
}

export default App;
