import React, { useState } from "react";

const BookingModal = ({ setModalOpen }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSubmitting(true);
    setStatus("");

    const formData = new FormData(form);
    const payload = {
      access_key: process.env.REACT_APP_WEB3FORMS_ACCESS_KEY,
      subject: "New Wedding Bliss booking request",
      from_name: "Wedding Bliss Website",
      name: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      service: formData.get("service"),
    };

    if (!payload.access_key) {
      setStatus("Booking could not be sent because the Web3Forms access key is not configured.");
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (response.ok && result.success) {
        form.reset();
        setStatus("Thank you! Your booking request has been sent.");
      } else {
        setStatus(result.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      setStatus("Unable to send your booking request. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white w-96 p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-pink-600 mb-4">Book Your Wedding</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700">Full Name</label>
            <input
              type="text"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-pink-600"
              name="name"
              placeholder="Enter your name"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Phone</label>
            <input
              type="tel"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-pink-600"
              name="phone"
              placeholder="Enter your phone number"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Email</label>
            <input
              type="email"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-pink-600"
              name="email"
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Preferred Service</label>
            <select className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-pink-600" name="service">
              <option>Venue Selection</option>
              <option>Catering Services</option>
              <option>Photography</option>
            </select>
          </div>
          <div className="flex justify-between items-center">
            <button
              type="button"
              className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-lg"
              onClick={() => setModalOpen(false)} // Close the modal
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Book Now"}
            </button>
          </div>
          {status && (
            <p
              className={`mt-4 text-sm ${
                status.startsWith("Thank you") ? "text-green-600" : "text-red-600"
              }`}
              role="status"
            >
              {status}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
