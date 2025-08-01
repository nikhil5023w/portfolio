import { useState } from "react";
import {
  UserIcon,
  PhoneIcon,
  EnvelopeIcon,
  ChatBubbleLeftRightIcon,
} from "@heroicons/react/24/outline";

export default function ContactForm({ isModal = false, onClose }) {
  const [formData, setFormData] = useState({
    FullName: "",
    Phone: "",
    Email: "",
    Message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [phoneTouched, setPhoneTouched] = useState(false);

  const isValidPhone = (phone) => /^[0-9]{10}$/.test(phone);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value.trimStart() });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isValidPhone(formData.Phone)) {
      setPhoneTouched(true);
      return;
    }

    try {
      setLoading(true);

      const scriptURL =
        "https://script.google.com/macros/s/AKfycby_-86FID06DseqIKPBLSBarxV_orhoEfdEXqB0SUxlK0tTW-xviG1CIkGWMP4VC0Xw/exec"; // ← Update with actual URL

      const response = await fetch(scriptURL, {
        method: "POST",
        body: new URLSearchParams(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({
          FullName: "",
          Phone: "",
          Email: "",
          Message: "",
        });
        setLoading(false);

        setTimeout(() => {
          setIsSubmitted(false);
          if (onClose) onClose(); // Close modal if applicable
        }, 5000);
      } else {
        setLoading(false);
        console.error("Submission failed!");
      }
    } catch (error) {
      setLoading(false);
      console.error("Submission Error!", error.message);
    }
  };

  const inputStyle =
    "w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500";
  const inputGroup = "relative";
  const iconStyle = "absolute left-3 top-2.5 h-5 w-5 text-gray-400";

  const formContent = (
    <form
      onSubmit={handleSubmit}
      className="w-full bg-[#B6B09F] rounded-lg shadow-lg p-6 space-y-4"
    >
      <h2 className="text-xl md:text-3xl font-bold text-white mb-2 font-serif uppercase tracking-wide drop-shadow-[4px_4px_6px_rgba(0,0,0,0.9)]">
        <span className="text-2xl md:text-5xl">L</span>et’s start a{" "}
        <br className="text-lg md:text-xl" />
        conversation!
      </h2>

      {/* Full Name */}
      <div className={inputGroup}>
        <UserIcon className={iconStyle} />
        <input
          type="text"
          name="FullName"
          value={formData.FullName}
          onChange={handleChange}
          placeholder="Your full name"
          className={inputStyle}
          required
        />
      </div>

      {/* Phone */}
      <div className={inputGroup}>
        <PhoneIcon className={iconStyle} />
        <input
          type="text"
          name="Phone"
          maxLength="10"
          value={formData.Phone}
          onChange={(e) => {
            const onlyNums = e.target.value.replace(/[^0-9]/g, "");
            setFormData({ ...formData, Phone: onlyNums });
          }}
          onPaste={(e) => e.preventDefault()}
          onBlur={() => setPhoneTouched(true)}
          placeholder="Mobile number"
          className={inputStyle}
          required
        />
        {!isValidPhone(formData.Phone) && phoneTouched && (
          <p className="text-red-500 text-sm">Enter a valid 10-digit number.</p>
        )}
      </div>

      {/* Email */}
      <div className={inputGroup}>
        <EnvelopeIcon className={iconStyle} />
        <input
          type="email"
          name="Email"
          value={formData.Email}
          onChange={handleChange}
          placeholder="Email address"
          className={inputStyle}
          required
        />
      </div>

      {/* Message */}
      <div className={inputGroup}>
        <ChatBubbleLeftRightIcon className={iconStyle} />
        <textarea
          name="Message"
          value={formData.Message}
          onChange={handleChange}
          placeholder="Write any message (Optional)..."
          rows={4}
          className="w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-all"
      >
        {loading ? "Submitting..." : "Submit"}
      </button>
    </form>
  );

  const thankYouMessage = (
    <div className="w-full bg-[#B6B09F] rounded-lg shadow-lg p-6 text-center text-white text-lg">
      <p className="mb-4 font-semibold">
        ✅ Thank you! <br />
        Your message has been sent. <br />
        We'll contact you soon!
      </p>
    </div>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center">
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-0 right-2 text-3xl text-black hover:text-white font-bold"
          >
            &times;
          </button>
          {isSubmitted ? thankYouMessage : formContent}
        </div>
      </div>
    );
  }

  return isSubmitted ? thankYouMessage : formContent;
}

// import { useState } from "react";
// import {
//   UserIcon,
//   PhoneIcon,
//   EnvelopeIcon,
//   ChatBubbleLeftRightIcon,
// } from "@heroicons/react/24/outline";

// export default function ContactForm({ isModal = false, onClose }) {
//   const [formData, setFormData] = useState({
//     FullName: "",
//     Phone: "",
//     Email: "",
//     Message: "",
//   });
//   const [isSubmitted, setIsSubmitted] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [phoneTouched, setPhoneTouched] = useState(false);

//   const isValidPhone = (phone) => /^[0-9]{10}$/.test(phone);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value.trimStart() });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!isValidPhone(formData.Phone)) {
//       setPhoneTouched(true);
//       return;
//     }

//     try {
//       setLoading(true);

//       const scriptURL =
//         "https://script.google.com/macros/s/AKfycby_-86FID06DseqIKPBLSBarxV_orhoEfdEXqB0SUxlK0tTW-xviG1CIkGWMP4VC0Xw/exec";

//       const response = await fetch(scriptURL, {
//         method: "POST",
//         body: new URLSearchParams(formData),
//       });

//       if (response.ok) {
//         setIsSubmitted(true);
//         setLoading(false);
//         setTimeout(() => {
//           setIsSubmitted(false);
//           onClose();
//         }, 5000);
//       } else {
//         setLoading(false);
//       }
//     } catch (error) {
//       setLoading(false);
//       console.error("Submission Error!", error.message);
//     }
//   };

//   const inputStyle =
//     "w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500";
//   const inputGroup = "relative";
//   const iconStyle = "absolute left-3 top-2.5 h-5 w-5 text-gray-400";

//   const formContent = (
//     <form
//       onSubmit={handleSubmit}
//       className="w-full bg-[#B6B09F] rounded-lg shadow-lg p-6 space-y-4"
//     >
//       <h2 className="text-xl md:text-3xl font-bold text-white mb-2 font-serif uppercase tracking-wide drop-shadow-[4px_4px_6px_rgba(0,0,0,0.9)]">
//         <span className="text-2xl md:text-5xl">L</span>et’s start a{" "}
//         <br className="text-lg md:text-xl" />
//         conversation!
//       </h2>

//       {/* Full Name */}
//       <div className={inputGroup}>
//         <UserIcon className={iconStyle} />
//         <input
//           type="text"
//           name="FullName"
//           value={formData.FullName}
//           onChange={handleChange}
//           placeholder="Your full name"
//           className={inputStyle}
//           required
//         />
//       </div>

//       {/* Phone */}
//       <div className={inputGroup}>
//         <PhoneIcon className={iconStyle} />
//         <input
//           type="text"
//           name="Phone"
//           maxLength="10"
//           value={formData.Phone}
//           onChange={(e) => {
//             const onlyNums = e.target.value.replace(/[^0-9]/g, "");
//             setFormData({ ...formData, Phone: onlyNums });
//           }}
//           onPaste={(e) => e.preventDefault()}
//           onBlur={() => setPhoneTouched(true)}
//           placeholder="Mobile number"
//           className={inputStyle}
//           required
//         />
//         {!isValidPhone(formData.Phone) && phoneTouched && (
//           <p className="text-red-500 text-sm">Enter a valid 10-digit number.</p>
//         )}
//       </div>

//       {/* Email */}
//       <div className={inputGroup}>
//         <EnvelopeIcon className={iconStyle} />
//         <input
//           type="email"
//           name="Email"
//           value={formData.Email}
//           onChange={handleChange}
//           placeholder="Email address"
//           className={inputStyle}
//           required
//         />
//       </div>

//       {/* Message */}
//       <div className={inputGroup}>
//         <ChatBubbleLeftRightIcon className={iconStyle} />
//         <textarea
//           name="Message"
//           value={formData.Message}
//           onChange={handleChange}
//           placeholder="Write any message (Optional)..."
//           rows={4}
//           className="w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//       </div>

//       {/* Submit */}
//       <button
//         type="submit"
//         disabled={loading}
//         className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-all"
//       >
//         {loading ? "Submitting..." : "Submit"}
//       </button>

//       {isSubmitted && (
//         <p className="text-green-600 text-sm text-center mt-2">
//           Thank you! <br />
//           Your form has been submitted. <br />
//           We'll contact you soon!
//         </p>
//       )}
//     </form>
//   );

//   if (isModal) {
//     return (
//       <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center">
//         <div className="relative">
//           <button
//             onClick={onClose}
//             className="absolute top-0 right-2 text-3xl text-black hover:text-white font-bold"
//           >
//             &times;
//           </button>
//           {formContent}
//         </div>
//       </div>
//     );
//   }

//   return formContent;
// }
