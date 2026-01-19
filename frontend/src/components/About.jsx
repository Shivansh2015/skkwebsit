import React from 'react';
import { Heart, Target, Award, Sparkles } from 'lucide-react';
import { Card, CardContent } from './ui/card';

export const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Sadhbhava',
      description: 'Inner expression, sincerity, and devotion to art form the foundation of our teaching philosophy.',
    },
    {
      icon: Target,
      title: 'Our Vision',
      description: 'To create a nurturing space where traditional Indian arts flourish and students discover their artistic voice.',
    },
    {
      icon: Award,
      title: 'Our Mission',
      description: 'To preserve and promote Indian classical and contemporary arts through dedicated mentorship and authentic learning.',
    },
    {
      icon: Sparkles,
      title: 'Our Philosophy',
      description: 'We believe in balancing discipline with creativity, allowing each student to grow at their own pace.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom duration-500">
          <span className="text-orange-600 font-semibold text-sm uppercase tracking-wide">About Us</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
            Nurturing Art, Music & Culture
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A journey of artistic excellence rooted in tradition and guided by passion
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 mb-16 items-center">
          {/* Image */}
          <div className="relative animate-in fade-in slide-in-from-left duration-700">
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1568219656418-15c329312bf1"
                alt="Traditional Music Practice"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-900/40 to-transparent"></div>
            </div>
            {/* Decorative element */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-orange-100 rounded-full -z-10"></div>
            <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-yellow-100 rounded-full -z-10"></div>
          </div>

          {/* Text Content */}
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-700">
            <h3 className="text-3xl font-bold text-gray-900">
              Understanding <span className="text-orange-600">Sadhbhava</span>
            </h3>
            <p className="text-gray-700 leading-relaxed text-lg">
              The word <strong>Sadhbhava</strong> embodies the essence of sincere expression and devotion to one's art. 
              It represents the inner feeling, the emotional truth that transforms technique into soulful performance.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg">
              At Sadhbhava Kala Kendra, we nurture this spirit in every student, creating an environment where 
              traditional arts are not just learned but deeply felt and authentically expressed.
            </p>
            <div className="pt-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
                <p className="text-gray-700">Founded on the principles of respect for tradition and innovation in teaching</p>
              </div>
              <div className="flex items-start space-x-3 mt-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
                <p className="text-gray-700">Guided by experienced mentors passionate about preserving Indian heritage</p>
              </div>
              <div className="flex items-start space-x-3 mt-3">
                <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
                <p className="text-gray-700">Creating opportunities for students to perform, learn, and grow together</p>
              </div>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card
                key={index}
                className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-gradient-to-br from-white to-orange-50"
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-orange-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};