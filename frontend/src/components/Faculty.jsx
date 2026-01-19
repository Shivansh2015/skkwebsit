import React from 'react';
import { Award, BookOpen, Heart } from 'lucide-react';
import { Card, CardContent } from './ui/card';

export const Faculty = () => {
  return (
    <section id="faculty" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom duration-500">
          <span className="text-orange-600 font-semibold text-sm uppercase tracking-wide">Our Team</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
            Meet Our Gurus
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Learn from experienced mentors dedicated to nurturing your artistic journey
          </p>
        </div>

        {/* Faculty Content */}
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Image */}
            <div className="relative animate-in fade-in slide-in-from-left duration-700">
              <div className="relative rounded-3xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1653246458437-fd78a9265711"
                  alt="Faculty"
                  className="w-full h-[450px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-orange-900/40 to-transparent"></div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6 flex flex-col justify-center">
              <h3 className="text-3xl font-bold text-gray-900">
                Expert <span className="text-orange-600">Guidance</span>
              </h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                Our faculty comprises dedicated artists and educators with years of experience in their respective fields. 
                Each guru brings a unique blend of traditional knowledge and modern teaching techniques.
              </p>
              <p className="text-gray-700 leading-relaxed">
                They are not just teachers but mentors who guide students through their artistic journey with 
                patience, encouragement, and deep understanding of each student's individual potential.
              </p>
            </div>
          </div>

          {/* Faculty Qualities */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-orange-50">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-orange-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Experienced</h4>
                <p className="text-gray-600">
                  Years of teaching and performing experience in classical and contemporary arts
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-orange-50">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-orange-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Knowledgeable</h4>
                <p className="text-gray-600">
                  Deep understanding of traditional techniques and contemporary teaching methods
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-orange-50">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-orange-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Passionate</h4>
                <p className="text-gray-600">
                  Dedicated to preserving cultural heritage and nurturing the next generation of artists
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};