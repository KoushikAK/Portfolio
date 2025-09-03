import { Mail, Github, Linkedin, Phone } from 'lucide-react';
import React from 'react';

const ContactPage = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen flex items-center justify-center p-4 sm:p-8">
      <div className="max-w-4xl w-full mx-auto animate-fade-in-down">
        <section className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-purple-400 to-indigo-500 bg-clip-text text-transparent mb-4">
            Contact Me
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of an amazing team.
          </p>
        </section>

        <div className="grid md:grid-cols-2 gap-10 bg-gray-800 border border-gray-700 rounded-lg p-8 shadow-2xl">
          <div className="flex flex-col justify-center space-y-6">
            <ContactInfo
              icon={<Mail className="w-6 h-6 text-indigo-400" />}
              title="Email"
              value="koushikvishnuvajjula@gmail.com"
              href="mailto:koushikvishnuvajjula@gmail.com"
            />
            <ContactInfo
              icon={<Phone className="w-6 h-6 text-indigo-400" />}
              title="Phone"
              value="+91-7382463372"
              href="tel:+917382463372"
            />
            <ContactInfo
              icon={<Github className="w-6 h-6 text-purple-400" />}
              title="GitHub"
              value="KoushikAK"
              href="https://github.com/KoushikAK"
            />
            <ContactInfo
              icon={<Linkedin className="w-6 h-6 text-purple-400" />}
              title="LinkedIn"
              value="koushik-v-a205a7259"
              href="https://linkedin.com/in/koushik-v-a205a7259/"
            />
          </div>

          <div>
             <form className="space-y-4">
                <h3 className="text-2xl font-semibold text-white">Send a Message</h3>
                <div>
                    <label htmlFor="name" className="sr-only">Name</label>
                    <input type="text" id="name" placeholder="Your Name" className="w-full bg-gray-700 text-white p-3 rounded-md border border-gray-600 focus:ring-2 focus:ring-indigo-500 transition" />
                </div>
                <div>
                    <label htmlFor="email" className="sr-only">Email</label>
                    <input type="email" id="email" placeholder="Your Email" className="w-full bg-gray-700 text-white p-3 rounded-md border border-gray-600 focus:ring-2 focus:ring-indigo-500 transition" />
                </div>
                 <div>
                    <label htmlFor="message" className="sr-only">Message</label>
                    <textarea id="message" rows={5} placeholder="Your Message" className="w-full bg-gray-700 text-white p-3 rounded-md border border-gray-600 focus:ring-2 focus:ring-indigo-500 transition"></textarea>
                </div>
                <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-md transition-all duration-300 transform hover:scale-105">
                    Send
                </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

const ContactInfo = ({ icon, title, value, href }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center group">
    <div className="bg-gray-900 p-3 rounded-full group-hover:bg-indigo-500 transition-colors duration-300">
      {icon}
    </div>
    <div className="ml-4">
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="text-gray-400 group-hover:text-indigo-300 transition-colors duration-300">{value}</p>
    </div>
  </a>
);

export default ContactPage;
