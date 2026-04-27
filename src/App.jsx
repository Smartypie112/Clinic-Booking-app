import { useState } from "react";
import html2canvas from "html2canvas";
import { useRef } from "react";

export default function App() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const receiptRef = useRef();

  const [form, setForm] = useState({
    name: "",
    age: "",
    phone: "",
    problem: "",
  });

  const [timeSlot, setTimeSlot] = useState("10:30 AM");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const downloadReceipt = async () => {
  const canvas = await html2canvas(receiptRef.current);
  const image = canvas.toDataURL("image/png");

  const a = document.createElement("a");
  a.href = image;
  a.download = `receipt-CLINIC-${Date.now()}.png`;
  a.click();

  setShowReceipt(true);
};

  const StepIndicator = () => (
    <div className="flex justify-between mb-6 text-xs font-medium">
      {["Details", "Confirm", "Done"].map((label, i) => (
        <div
          key={i}
          className={`flex-1 text-center py-1 rounded-full mx-1 ${
            step === i + 1
              ? "bg-blue-500 text-white"
              : step > i + 1
              ? "bg-green-500 text-white"
              : "bg-gray-200 text-gray-600"
          }`}
        >
          {label}
        </div>
      ))}
    </div>
  );

  const inputStyle =
    "w-full p-3 mb-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition";

  const buttonStyle =
    "w-full py-3 rounded-xl font-semibold transition";

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-2xl rounded-2xl p-6 w-full max-w-md">

        <StepIndicator />

        {/* STEP 1 */}
        {step === 1 && (
          <div>
            <h2 className="text-2xl font-bold mb-1">Patient Details</h2>
            <p className="text-sm text-gray-500 mb-4">
              Fill your information to continue
            </p>

            <input
              name="name"
              placeholder="Full Name"
              className={inputStyle}
              onChange={handleChange}
            />

            <input
              name="age"
              placeholder="Age"
              className={inputStyle}
              onChange={handleChange}
            />

            <input
              name="phone"
              placeholder="Phone Number"
              className={inputStyle}
              onChange={handleChange}
            />

            <textarea
              name="problem"
              placeholder="Describe your problem"
              className={inputStyle}
              rows={3}
              onChange={handleChange}
            />

            <button
              className={`${buttonStyle} bg-blue-600 text-white hover:bg-blue-700`}
              onClick={() => setStep(2)}
            >
              Continue
            </button>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div>
            <h2 className="text-2xl font-bold mb-1">Confirm Booking</h2>
            <p className="text-sm text-gray-500 mb-4">
              Check details before payment
            </p>

            <div className="bg-gray-50 p-4 rounded-xl mb-4 text-sm space-y-1">
              <p><b>Name:</b> {form.name}</p>
              <p><b>Age:</b> {form.age}</p>
              <p><b>Phone:</b> {form.phone}</p>
              <p><b>Problem:</b> {form.problem}</p>
            </div>

            <label className="text-sm font-medium">Select Time Slot</label>
            <select
              className={inputStyle}
              onChange={(e) => setTimeSlot(e.target.value)}
            >
              <option>10:30 AM</option>
              <option>11:00 AM</option>
              <option>12:00 PM</option>
            </select>

            <div className="flex justify-between items-center bg-blue-50 p-3 rounded-xl mb-4">
              <span className="font-medium">Consultation Fee</span>
              <span className="font-bold text-blue-700">₹200</span>
            </div>

            {/* PAYMENT BUTTON */}
            <button
              className={`${buttonStyle} ${
                loading ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"
              } text-white flex items-center justify-center gap-2`}
              disabled={loading}
              onClick={() => {
                setLoading(true);

                setTimeout(() => {
                  setLoading(false);
                  setStep(3);
                }, 2000);
              }}
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Processing Payment...
                </>
              ) : (
                "Pay & Book"
              )}
            </button>

            <button
              className="w-full mt-2 text-sm text-gray-500"
              onClick={() => setStep(1)}
            >
              ← Back
            </button>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="text-center">
            <div className="text-5xl mb-3">🎉</div>

            <h2 className="text-2xl font-bold text-green-600 mb-2">
              Booking Confirmed
            </h2>

            <p className="text-gray-600 mb-4">
              Thank you <b>{form.name}</b>
            </p>

            <div className="bg-gray-50 p-4 rounded-xl text-sm text-left space-y-1">
              <p><b>Time:</b> {timeSlot}</p>
              <p><b>Fee:</b> ₹200</p>
              <p><b>Status:</b> Confirmed</p>
            </div>

            {/* RECEIPT UI */}
            {showReceipt && (
              <div className="bg-white border rounded-2xl p-4 mt-4 shadow text-left">
                <h3 className="font-bold mb-2">📄 Receipt Generated</h3>
                <p className="text-sm text-gray-600">
                  Your receipt is ready to download
                </p>
              </div>
            )}
{/* HIDDEN / STYLED RECEIPT */}
<div
  ref={receiptRef}
  className="bg-white p-6 rounded-xl mt-4 text-left border shadow-md"
>
  <h2 className="text-lg font-bold text-center mb-4">
    🏥 Clinic Appointment Receipt
  </h2>

  <div className="space-y-2 text-sm">
    <p><b>Name:</b> {form.name}</p>
    <p><b>Age:</b> {form.age}</p>
    <p><b>Phone:</b> {form.phone}</p>
    <p><b>Problem:</b> {form.problem}</p>

    <hr className="my-2" />

    <p><b>Time Slot:</b> {timeSlot}</p>
    <p><b>Fee:</b> ₹200</p>
    <p><b>Status:</b> CONFIRMED</p>

    <p className="mt-2">
      <b>Booking ID:</b> CLINIC-{Math.floor(100000 + Math.random() * 900000)}
    </p>
  </div>

  <p className="text-center text-xs text-gray-500 mt-4">
    Thank you for booking ❤️
  </p>
</div>
            {/* DOWNLOAD BUTTON */}
<button
  className="mt-4 bg-gray-800 text-white w-full py-3 rounded-xl hover:bg-gray-900"
  onClick={downloadReceipt}
>
  ⬇ Download Receipt 
</button>
          </div>
        )}
      </div>
    </div>
  );
}