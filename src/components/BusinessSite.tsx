'use client';

import { BusinessData } from '@/types/business';
import { StarRating } from './StarRating';
import { useState } from 'react';

interface BusinessSiteProps {
  data: BusinessData;
}

function getInitials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

function getMapEmbedUrl(data: BusinessData) {
  if (data.placeId?.startsWith('http')) {
    // Extract query from maps URL
    const encoded = encodeURIComponent(data.address || data.name);
    return `https://maps.google.com/maps?q=${encoded}&output=embed`;
  }
  if (data.lat && data.lng) {
    return `https://maps.google.com/maps?q=${data.lat},${data.lng}&z=15&output=embed`;
  }
  const query = encodeURIComponent(`${data.name} ${data.address}`);
  return `https://maps.google.com/maps?q=${query}&output=embed`;
}

function isOpenNow(hours: BusinessData['hours']) {
  if (!hours?.length) return null;
  const now = new Date();
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const today = dayNames[now.getDay()];
  const todayHours = hours.find((h) => h.day.toLowerCase() === today.toLowerCase());
  if (!todayHours) return null;
  if (todayHours.hours.toLowerCase() === 'closed') return false;
  return true; // Simplified
}

export function BusinessSite({ data }: BusinessSiteProps) {
  const [activePhoto, setActivePhoto] = useState<string | null>(null);
  const openStatus = isOpenNow(data.hours);
  const mapEmbedUrl = getMapEmbedUrl(data);

  // Generate a color accent based on business name
  const colors = ['from-blue-600 to-indigo-700', 'from-emerald-600 to-teal-700', 'from-violet-600 to-purple-700', 'from-rose-600 to-pink-700', 'from-amber-600 to-orange-700'];
  const colorIdx = data.name.charCodeAt(0) % colors.length;
  const accentGradient = colors[colorIdx];

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${accentGradient} flex items-center justify-center`}>
                <span className="text-white text-xs font-bold">{getInitials(data.name)}</span>
              </div>
              <span className="font-semibold text-gray-900 text-lg">{data.name}</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              {['About', 'Services', 'Reviews', 'Gallery', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
            {data.phone && (
              <a
                href={`tel:${data.phone.replace(/\D/g, '')}`}
                className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${accentGradient} text-white text-sm font-medium shadow-md hover:shadow-lg transition-all`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
                </svg>
                {data.phone}
              </a>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="relative pt-16 min-h-screen flex items-center overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${accentGradient} opacity-5`} />
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
          <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            {data.category && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-sm font-medium mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                {data.category}
              </div>
            )}
            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 leading-tight mb-4">
              {data.name}
            </h1>
            <p className="text-xl text-gray-500 mb-6 leading-relaxed">
              {data.description || `Welcome to ${data.name}. We're dedicated to providing exceptional service and outstanding results for every customer.`}
            </p>

            {data.rating && (
              <div className="flex items-center gap-3 mb-8">
                <StarRating rating={data.rating} size="lg" />
                <span className="text-2xl font-bold text-gray-900">{data.rating}</span>
                {data.reviewCount && (
                  <span className="text-gray-500">({data.reviewCount.toLocaleString()} reviews)</span>
                )}
                {openStatus !== null && (
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${openStatus ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {openStatus ? 'Open Now' : 'Closed'}
                  </span>
                )}
              </div>
            )}

            <div className="flex flex-wrap gap-4">
              {data.phone && (
                <a
                  href={`tel:${data.phone.replace(/\D/g, '')}`}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r ${accentGradient} text-white font-semibold shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
                  </svg>
                  Call Now
                </a>
              )}
              <a
                href="#contact"
                className="flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-gray-200 text-gray-700 font-semibold hover:border-gray-300 transition-all hover:-translate-y-0.5"
              >
                Get Directions
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>

          {/* Hero photo or placeholder */}
          <div className="relative hidden lg:block">
            {data.photos && data.photos.length > 0 ? (
              <div className="relative">
                <div className={`absolute inset-0 bg-gradient-to-br ${accentGradient} rounded-3xl translate-x-4 translate-y-4 opacity-20`} />
                <img
                  src={data.photos[0].url}
                  alt={data.photos[0].alt || data.name}
                  className="relative w-full h-96 object-cover rounded-3xl shadow-2xl"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              </div>
            ) : (
              <div className={`relative bg-gradient-to-br ${accentGradient} rounded-3xl h-96 flex items-center justify-center shadow-2xl`}>
                <div className="text-center text-white">
                  <div className="text-8xl font-bold opacity-30">{getInitials(data.name)}</div>
                  <div className="mt-4 text-xl font-medium opacity-70">{data.category || 'Local Business'}</div>
                </div>
              </div>
            )}
            {/* Stats overlay */}
            {data.rating && (
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${accentGradient} flex items-center justify-center`}>
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">{data.rating}</div>
                  <div className="text-xs text-gray-500">{data.reviewCount ? `${data.reviewCount.toLocaleString()} reviews` : 'Rating'}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features / Services Section */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className={`inline-block text-sm font-semibold uppercase tracking-wider bg-gradient-to-r ${accentGradient} bg-clip-text text-transparent mb-3`}>
              Why Choose Us
            </div>
            <h2 className="text-4xl font-bold text-gray-900">What Sets Us Apart</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: 'Trusted Quality',
                desc: `With a ${data.rating || '5'}-star rating from${data.reviewCount ? ` over ${data.reviewCount.toLocaleString()}` : ' many'} satisfied customers, our commitment to quality speaks for itself.`,
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: 'Convenient Hours',
                desc: data.hours?.length
                  ? `We're open ${data.hours.filter((h) => h.hours !== 'Closed').length} days a week to serve you at your convenience.`
                  : 'Flexible scheduling to accommodate your busy lifestyle.',
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                ),
                title: 'Expert Team',
                desc: 'Our experienced professionals are dedicated to delivering exceptional service and results tailored to your needs.',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${accentGradient} text-white flex items-center justify-center mb-5 shadow-md`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      {data.reviews && data.reviews.length > 0 && (
        <section id="reviews" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className={`inline-block text-sm font-semibold uppercase tracking-wider bg-gradient-to-r ${accentGradient} bg-clip-text text-transparent mb-3`}>
                Customer Reviews
              </div>
              <h2 className="text-4xl font-bold text-gray-900">What People Are Saying</h2>
              {data.rating && (
                <div className="flex items-center justify-center gap-3 mt-4">
                  <StarRating rating={data.rating} size="lg" />
                  <span className="text-3xl font-bold text-gray-900">{data.rating}</span>
                  <span className="text-gray-500">out of 5</span>
                </div>
              )}
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.reviews.map((review, i) => (
                <div key={i} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-gray-200 transition-all hover:shadow-md">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      {review.avatar ? (
                        <img src={review.avatar} alt={review.author} className="w-10 h-10 rounded-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                      ) : (
                        <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${accentGradient} flex items-center justify-center text-white text-sm font-bold`}>
                          {review.author.charAt(0)}
                        </div>
                      )}
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">{review.author}</div>
                        <div className="text-gray-400 text-xs">{review.time}</div>
                      </div>
                    </div>
                    <StarRating rating={review.rating} size="sm" />
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-4">{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Gallery Section */}
      {data.photos && data.photos.length > 1 && (
        <section id="gallery" className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className={`inline-block text-sm font-semibold uppercase tracking-wider bg-gradient-to-r ${accentGradient} bg-clip-text text-transparent mb-3`}>
                Our Gallery
              </div>
              <h2 className="text-4xl font-bold text-gray-900">See For Yourself</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {data.photos.slice(0, 8).map((photo, i) => (
                <div
                  key={i}
                  className={`relative overflow-hidden rounded-2xl cursor-pointer group ${i === 0 ? 'col-span-2 row-span-2' : ''}`}
                  onClick={() => setActivePhoto(photo.url)}
                >
                  <img
                    src={photo.url}
                    alt={photo.alt || `${data.name} photo ${i + 1}`}
                    className={`w-full object-cover group-hover:scale-105 transition-transform duration-300 ${i === 0 ? 'h-72' : 'h-36'}`}
                    onError={(e) => { e.currentTarget.parentElement!.style.display = 'none'; }}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <svg className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Hours & Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className={`inline-block text-sm font-semibold uppercase tracking-wider bg-gradient-to-r ${accentGradient} bg-clip-text text-transparent mb-3`}>
              Visit Us
            </div>
            <h2 className="text-4xl font-bold text-gray-900">Location & Hours</h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 h-96">
              <iframe
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${data.name} location map`}
                className="w-full h-full"
              />
            </div>

            {/* Info */}
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${accentGradient} flex items-center justify-center flex-shrink-0 shadow-md`}>
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">Address</div>
                  <div className="text-gray-600">{data.address}</div>
                </div>
              </div>

              {data.phone && (
                <div className="flex gap-4">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${accentGradient} flex items-center justify-center flex-shrink-0 shadow-md`}>
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Phone</div>
                    <a href={`tel:${data.phone.replace(/\D/g, '')}`} className="text-gray-600 hover:text-gray-900 transition-colors">{data.phone}</a>
                  </div>
                </div>
              )}

              {data.hours && data.hours.length > 0 && (
                <div className="flex gap-4">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${accentGradient} flex items-center justify-center flex-shrink-0 shadow-md`}>
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 mb-3">Business Hours</div>
                    <div className="space-y-1.5">
                      {data.hours.map((h, i) => {
                        const isToday = new Date().toLocaleDateString('en', { weekday: 'long' }) === h.day;
                        return (
                          <div key={i} className={`flex justify-between text-sm ${isToday ? 'font-semibold text-gray-900' : 'text-gray-600'}`}>
                            <span className="w-28">{h.day}</span>
                            <span className={h.hours === 'Closed' ? 'text-red-500' : ''}>{h.hours || 'Closed'}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {data.website && data.website !== window?.location?.href && (
                <a
                  href={data.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r ${accentGradient} text-white font-semibold shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5`}
                >
                  Visit Website
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-24 bg-gradient-to-br ${accentGradient}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-white/80 mb-10">
            Join hundreds of satisfied customers who trust {data.name} for their needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {data.phone && (
              <a
                href={`tel:${data.phone.replace(/\D/g, '')}`}
                className="flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-gray-900 font-bold text-lg shadow-xl hover:shadow-2xl transition-all hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
                </svg>
                {data.phone}
              </a>
            )}
            <a
              href="#contact"
              className="flex items-center gap-2 px-8 py-4 rounded-xl bg-white/10 backdrop-blur border border-white/30 text-white font-bold text-lg hover:bg-white/20 transition-all hover:-translate-y-0.5"
            >
              Get Directions
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${accentGradient} flex items-center justify-center`}>
                <span className="text-white text-xs font-bold">{getInitials(data.name)}</span>
              </div>
              <span className="text-white font-semibold">{data.name}</span>
            </div>
            <div className="text-sm text-center">
              {data.address && <div>{data.address}</div>}
              {data.phone && <div className="mt-1">{data.phone}</div>}
            </div>
            <div className="text-sm">
              © {new Date().getFullYear()} {data.name}. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      {/* Photo Lightbox */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setActivePhoto(null)}
        >
          <button className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img src={activePhoto} alt="Gallery photo" className="max-w-full max-h-full object-contain rounded-lg" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
}
