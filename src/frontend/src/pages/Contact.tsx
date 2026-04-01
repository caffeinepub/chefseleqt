import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { CheckeredStrip } from "../components/CheckeredBorder";

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F6F2EA]">
      {/* Header */}
      <div className="bg-stone-900 text-white">
        <CheckeredStrip color1="#D98B5B" color2="#FFF8F0" height={8} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center">
          <p className="text-stone-400 text-xs tracking-[0.25em] uppercase mb-2">
            Get In Touch
          </p>
          <h1 className="font-serif text-4xl font-bold">Contact Us</h1>
          <p className="text-stone-400 mt-3 max-w-xl mx-auto">
            We'd love to hear from you. Whether you have a question about our
            products, need help with an order, or simply want to say hello.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Info */}
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-xl font-bold text-stone-800 mb-6">
                Contact Information
              </h2>
              {[
                { icon: Mail, label: "Email", value: "hello@chefseleqt.com" },
                { icon: Phone, label: "Phone", value: "+91 8602696053" },
                {
                  icon: MapPin,
                  label: "Address",
                  value:
                    "Vinayak Solitaire, AB Road, Basant Puri Colony, Krishi Mandi, Opp. Food Street, Indore, M.P. 452012",
                },
                {
                  icon: Clock,
                  label: "Hours",
                  value: "Mon–Fri: 9am–6pm IST\nSat: 10am–4pm IST",
                },
              ].map((item) => (
                <div key={item.label} className="flex gap-4 mb-5">
                  <div className="w-10 h-10 bg-stone-800 rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.icon size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-stone-400 uppercase tracking-wider mb-1">
                      {item.label}
                    </div>
                    <div className="text-stone-700 text-sm whitespace-pre-line">
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl overflow-hidden">
              <div
                className="h-3"
                style={{
                  background:
                    "repeating-conic-gradient(#6E8FA4 0% 25%, #ffffff 0% 50%) 0 0 / 12px 12px",
                }}
              />
              <div className="bg-white p-6">
                <h3 className="font-serif font-bold text-stone-800 mb-2">
                  Visit Our Showroom
                </h3>
                <p className="text-stone-500 text-sm leading-relaxed">
                  Experience our full range of products in person. Our
                  knowledgeable staff are on hand to help you find the perfect
                  pieces for your kitchen and table.
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
                <div className="text-5xl mb-4">✉️</div>
                <h2 className="font-serif text-2xl font-bold text-stone-800 mb-3">
                  Message Received!
                </h2>
                <p className="text-stone-500 mb-6">
                  Thank you for reaching out. We'll get back to you within 24
                  hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="border border-stone-800 text-stone-800 px-8 py-3 rounded-xl font-semibold hover:bg-stone-800 hover:text-white transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <h2 className="font-serif text-2xl font-bold text-stone-800 mb-6">
                  Send Us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs text-stone-500 uppercase tracking-wider mb-2"
                      >
                        Your Name *
                      </label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, name: e.target.value }))
                        }
                        id="contact-name"
                        data-ocid="contact.input"
                        className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-stone-300"
                        placeholder="Jane Smith"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs text-stone-500 uppercase tracking-wider mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, email: e.target.value }))
                        }
                        id="contact-email"
                        className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-stone-300"
                        placeholder="jane@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs text-stone-500 uppercase tracking-wider mb-2"
                    >
                      Subject
                    </label>
                    <select
                      id="contact-subject"
                      value={form.subject}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, subject: e.target.value }))
                      }
                      className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-stone-300 bg-white"
                    >
                      <option value="">Select a subject...</option>
                      <option>Product Enquiry</option>
                      <option>Order Support</option>
                      <option>Returns & Exchanges</option>
                      <option>Wholesale / Trade</option>
                      <option>General Enquiry</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs text-stone-500 uppercase tracking-wider mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      required
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, message: e.target.value }))
                      }
                      className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-stone-300 resize-none"
                      placeholder="Tell us how we can help..."
                    />
                  </div>
                  <button
                    type="submit"
                    data-ocid="contact.submit_button"
                    className="w-full bg-stone-800 text-white py-3 rounded-xl font-semibold tracking-wider hover:bg-stone-700 transition-colors"
                  >
                    SEND MESSAGE
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
