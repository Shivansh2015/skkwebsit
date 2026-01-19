import React from 'react';
import { Target, Users, Award, Calendar } from 'lucide-react';
import { Card, CardContent } from './ui/card';

export const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Users,
      title: 'Personalized Attention',
      description: 'Small batch sizes ensure every student receives individual guidance and mentorship tailored to their learning pace.',
    },
    {
      icon: Calendar,
      title: 'Performance Opportunities',
      description: 'Regular concerts, annual day celebrations, and cultural events provide platforms to showcase your talent.',
    },
    {
      icon: Target,
      title: 'Cultural Immersion',
      description: 'Deep dive into the rich heritage of Indian arts with a curriculum that balances tradition and contemporary expression.',
    },
    {
      icon: Award,
      title: 'Balanced Learning',
      description: 'Our approach combines rigorous technique training with creative expression, nurturing well-rounded artists.',
    },
  ];

  return (
    <section id="why-choose" className="py-24 bg-gradient-to-br from-orange-50 via-white to-amber-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom duration-500">
          <span className="text-orange-600 font-semibold text-sm uppercase tracking-wide">Why Choose Us</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
            Your Journey with Us
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join a community where tradition, learning, and artistic expression come together
          </p>
        </div>

        {/* Journey Steps */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-orange-200 -translate-y-1/2"></div>
            
            {/* Steps */}
            <div className="grid md:grid-cols-4 gap-8 relative">
              {['Join', 'Learn', 'Perform', 'Grow'].map((step, index) => (
                <div key={index} className="text-center">
                  <div className="relative inline-block mb-4">
                    <div className="w-16 h-16 bg-orange-600 text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg relative z-10">
                      {index + 1}
                    </div>
                    <div className="absolute inset-0 bg-orange-400 rounded-full animate-ping opacity-20"></div>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{step}</h4>
                  <p className="text-gray-600 text-sm">
                    {index === 0 && 'Begin your artistic journey with us'}
                    {index === 1 && 'Master techniques from expert gurus'}
                    {index === 2 && 'Showcase your talents on stage'}
                    {index === 3 && 'Evolve into a confident artist'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <Card
                key={index}
                className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white"
              >
                <CardContent className="p-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-4 shadow-md">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">{reason.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{reason.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};