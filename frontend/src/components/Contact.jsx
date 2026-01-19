import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Card, CardContent } from './ui/card';

export const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['Sadhbhava Kala Kendra', 'Location details to be added'],
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['Phone: +91 XXXXX XXXXX', 'WhatsApp: +91 XXXXX XXXXX'],
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['info@sadhbhavakalakendra.com', 'We respond within 24 hours'],
    },
    {
      icon: Clock,
      title: 'Class Timings',
      details: ['Flexible schedule available', 'Weekend & Weekday batches'],
    },
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-orange-50 via-amber-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom duration-500">
          <span className="text-orange-600 font-semibold text-sm uppercase tracking-wide">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
            Start Your Journey Today
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Reach out and let's discuss your artistic aspirations.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <Card
                key={index}
                className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white"
              >
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-3">{info.title}</h4>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600 text-sm">
                      {detail}
                    </p>
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="max-w-4xl mx-auto">
          <Card className="border-none shadow-2xl bg-gradient-to-br from-orange-600 to-orange-700 overflow-hidden">
            <CardContent className="p-12 text-center relative">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500 rounded-full blur-3xl opacity-30"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-500 rounded-full blur-3xl opacity-30"></div>
              
              <div className="relative z-10">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Ready to Begin Your Artistic Journey?
                </h3>
                <p className="text-orange-100 text-lg mb-8 max-w-2xl mx-auto">
                  Whether you're a beginner exploring your passion or looking to deepen your skills, 
                  Sadhbhava Kala Kendra welcomes you. Book a trial class or get in touch with us today.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <a
                    href="tel:+91XXXXXXXXXX"
                    className="px-8 py-4 bg-white text-orange-600 rounded-lg font-semibold hover:bg-orange-50 transition-colors duration-200 shadow-lg hover:shadow-xl inline-block"
                  >
                    Call Now
                  </a>
                  <a
                    href="mailto:info@sadhbhavakalakendra.com"
                    className="px-8 py-4 bg-orange-800 text-white rounded-lg font-semibold hover:bg-orange-900 transition-colors duration-200 shadow-lg hover:shadow-xl inline-block"
                  >
                    Send Email
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};