import { Mail, Phone, MapPin } from "lucide-react";

function Contact() {
  return (
    <section id="contact" className="py-24 bg-green-50">

      <div className="max-w-6xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center">
          Contact Us
        </h2>

        <p className="text-center text-gray-500 mt-3">
          We'd love to hear from you.
        </p>

        <div className="grid md:grid-cols-2 gap-10 mt-12">

          <div className="space-y-6">

            <div className="flex gap-4">
              <Mail className="text-green-600"/>
              support@ecoverse.com
            </div>

            <div className="flex gap-4">
              <Phone className="text-green-600"/>
              +91 XXXXX XXXXX
            </div>

            <div className="flex gap-4">
              <MapPin className="text-green-600"/>
              India
            </div>

          </div>

          <form className="space-y-5">

            <input
              placeholder="Your Name"
              className="w-full border rounded-xl p-4"
            />

            <input
              placeholder="Email"
              className="w-full border rounded-xl p-4"
            />

            <textarea
              rows="5"
              placeholder="Message"
              className="w-full border rounded-xl p-4"
            />

            <button className="bg-green-600 text-white px-8 py-3 rounded-xl">
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;