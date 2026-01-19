import React, { useState } from 'react';

export const Gallery = () => {
  const images = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1653246577296-3b047aabd8e5',
      title: 'Traditional Performance',
      category: 'Performance',
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1653246458437-fd78a9265711',
      title: 'Classical Music',
      category: 'Practice',
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1764176269321-6d14f4af09c7',
      title: 'Group Performance',
      category: 'Performance',
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1761229661006-541274889388',
      title: 'Cultural Event',
      category: 'Events',
    },
    {
      id: 5,
      url: 'https://images.unsplash.com/photo-1568219656418-15c329312bf1',
      title: 'Practice Session',
      category: 'Practice',
    },
    {
      id: 6,
      url: 'https://images.pexels.com/photos/34195649/pexels-photo-34195649.jpeg',
      title: 'Learning Together',
      category: 'Practice',
    },
  ];

  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', 'Performance', 'Practice', 'Events'];

  const filteredImages =
    selectedCategory === 'All'
      ? images
      : images.filter((img) => img.category === selectedCategory);

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom duration-500">
          <span className="text-orange-600 font-semibold text-sm uppercase tracking-wide">Gallery</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
            Moments & Memories
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Glimpses of our vibrant community, performances, and the joy of learning
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-orange-600 text-white shadow-lg scale-105'
                  : 'bg-orange-100 text-orange-700 hover:bg-orange-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 animate-in fade-in slide-in-from-bottom"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h4 className="text-white font-bold text-lg mb-1">{image.title}</h4>
                  <span className="inline-block px-3 py-1 bg-orange-600 text-white text-xs rounded-full">
                    {image.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 text-lg">
            Want to be part of our artistic community? Join us today!
          </p>
        </div>
      </div>
    </section>
  );
};