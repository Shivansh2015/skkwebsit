import React from 'react';
import { Music2, Piano, Clock, Users, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';

export const Courses = () => {
  const courses = [
    {
      id: 1,
      title: 'Bhava Geeta',
      subtitle: 'Indian Vocal Music',
      description: 'Learn the art of Indian classical and devotional singing, exploring ragas, bhajans, and expressive vocal techniques.',
      image: 'https://images.unsplash.com/photo-1714592050983-a71197ed8e24',
      icon: Music2,
      features: [
        'Classical & Contemporary Styles',
        'Raga & Tala Training',
        'Voice Modulation & Expression',
        'Performance Techniques',
      ],
      levels: ['Beginners', 'Intermediate', 'Advanced'],
      duration: 'Flexible Schedule',
      mode: 'Online & Offline',
    },
    {
      id: 2,
      title: 'Piano',
      subtitle: 'Keyboard & Piano',
      description: 'Master the piano with comprehensive training in both Western classical and contemporary music styles.',
      image: 'https://images.unsplash.com/photo-1599494009395-5b43c783a2d5',
      icon: Piano,
      features: [
        'Basic to Advanced Techniques',
        'Music Theory & Notation',
        'Classical & Modern Repertoire',
        'Performance Skills',
      ],
      levels: ['Beginners', 'Intermediate', 'Advanced'],
      duration: 'Flexible Schedule',
      mode: 'Online & Offline',
    },
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="courses" className="py-24 bg-gradient-to-br from-orange-50 via-amber-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom duration-500">
          <span className="text-orange-600 font-semibold text-sm uppercase tracking-wide">Our Programs</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
            Explore Our Courses
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose from our carefully designed programs that cater to all age groups and skill levels
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {courses.map((course, index) => {
            const Icon = course.icon;
            return (
              <Card
                key={course.id}
                className="overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-white"
              >
                {/* Course Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white">{course.title}</h3>
                        <p className="text-orange-200 text-sm">{course.subtitle}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <CardContent className="p-6 space-y-6">
                  {/* Description */}
                  <p className="text-gray-700 leading-relaxed">{course.description}</p>

                  {/* Features */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">What You'll Learn:</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {course.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start space-x-2">
                          <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Course Details */}
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                    <div className="text-center">
                      <Users className="w-5 h-5 text-orange-600 mx-auto mb-1" />
                      <div className="text-xs text-gray-600">All Levels</div>
                    </div>
                    <div className="text-center">
                      <Clock className="w-5 h-5 text-orange-600 mx-auto mb-1" />
                      <div className="text-xs text-gray-600">{course.duration}</div>
                    </div>
                    <div className="text-center">
                      <Music2 className="w-5 h-5 text-orange-600 mx-auto mb-1" />
                      <div className="text-xs text-gray-600">{course.mode}</div>
                    </div>
                  </div>

                  {/* Levels */}
                  <div className="flex flex-wrap gap-2">
                    {course.levels.map((level, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium"
                      >
                        {level}
                      </span>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Button
                    onClick={scrollToContact}
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white transition-colors duration-200"
                  >
                    Enroll Now
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-12">
          <Card className="inline-block border-none shadow-lg bg-white">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Flexible Learning Options</h3>
              <p className="text-gray-700 mb-6 max-w-2xl">
                We offer both online and offline classes to suit your schedule. Whether you're a beginner or 
                looking to advance your skills, our personalized approach ensures every student gets the attention they deserve.
              </p>
              <Button
                onClick={scrollToContact}
                variant="outline"
                className="border-2 border-orange-600 text-orange-600 hover:bg-orange-50"
              >
                Get In Touch
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};