import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    dates: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    setSubmitted(true);
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', dates: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-20 px-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-primary mb-12 relative pb-4 before:content-[''] before:absolute before:bottom-0 before:left-0 before:w-16 before:h-1 before:bg-primary before:rounded-full">
        Contact & Enquiry
      </h2>

      <div className="grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-800 text-lg mb-4">Our Address</h3>
            <p className="text-slate-600 leading-relaxed">
              HOTEL GURUKRUPA SWEETS AND RESTAURANT<br />
              Plot no 1 Vrindavan Colony,<br />
              Opposite Tapti Mill,<br />
              Burhanpur, Madhya Pradesh 450331
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-800 text-lg mb-4">Quick Contact</h3>
            <p className="text-slate-600 mb-2">
              <strong className="text-slate-700 w-20 inline-block">Phone:</strong> 
              <a href="tel:+917694040728" className="text-primary font-semibold hover:underline">+91 76940 40728</a>
            </p>
            <p className="text-slate-600">
              <strong className="text-slate-700 w-20 inline-block">Email:</strong> 
              <span className="text-primary font-semibold">info@gurukrupahotel.com</span>
            </p>
          </div>

          <a 
            href="https://maps.app.goo.gl/uhVbHqR26pv351nF7" 
            target="_blank" 
            rel="noopener"
            className="block bg-slate-800 text-white p-4 rounded-xl text-center font-bold hover:bg-slate-700 transition-colors shadow-lg"
          >
            Open in Google Maps →
          </a>
        </div>

        <div className="lg:col-span-3">
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-50 relative overflow-hidden">
            {submitted && (
              <div className="absolute inset-0 bg-white/95 z-10 flex flex-col items-center justify-center text-center p-6 animate-in fade-in duration-500">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl mb-4">
                  ✓
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Thank You!</h3>
                <p className="text-slate-600">Your enquiry has been received. We'll get back to you soon.</p>
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-poppins"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-1">Phone Number</label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    placeholder="+91 00000 00000"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-poppins"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="dates" className="block text-sm font-semibold text-slate-700 mb-1">Dates / Guest Count</label>
                <input
                  id="dates"
                  type="text"
                  placeholder="E.g., Oct 12 - Oct 14, 2 Guests"
                  value={formData.dates}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-poppins"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-1">Your Enquiry</label>
                <textarea
                  id="message"
                  rows="4"
                  required
                  placeholder="I would like to know the availability and pricing..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-poppins resize-none"
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-primary-hover transform hover:-translate-y-1 transition-all shadow-lg hover:shadow-primary/20 active:scale-95"
              >
                Send Enquiry
              </button>
            </form>
            <p className="mt-4 text-xs text-center text-slate-400 italic">
              Note: This form demonstration tracks input states and confirms submission.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
