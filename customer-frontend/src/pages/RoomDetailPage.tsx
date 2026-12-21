import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { roomsData } from '../data/rooms';
import { BookingModal } from '../components/BookingModal';
import { Check, Star, Calendar, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export const RoomDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedImgIndex, setSelectedImgIndex] = useState(0);

  const room = roomsData.find((r) => r.id === id) || roomsData[0];
  const galleryImages = room.gallery && room.gallery.length > 0 ? room.gallery : [room.image];

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#101614] flex flex-col">
      <Navbar onOpenBooking={() => setBookingModalOpen(true)} />

      <main className="flex-1 pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Breadcrumb */}
        <div className="mb-7">
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#176B50] hover:text-[#062D26] uppercase tracking-wider transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to All Rooms &amp; Suites
          </Link>
        </div>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-[#E8DDCB]">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E8DDCB] text-xs font-bold text-[#B88646] mb-3 tracking-wider uppercase">
              {room.tagline}
            </span>
            <h1
              className="font-display font-bold text-[#062D26] leading-tight mb-2"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
            >
              {room.name}
            </h1>
            <div className="flex items-center gap-4 text-xs text-[#062D26]/60">
              <span className="flex items-center gap-1 text-[#B88646]">
                <Star className="w-4 h-4 fill-[#D4AF76] text-[#D4AF76]" />
                {room.rating.toFixed(2)} ({room.reviewsCount} verified reviews)
              </span>
              <span>•</span>
              <span>{room.capacity}</span>
              <span>•</span>
              <span>{room.size}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="text-xs text-[#062D26]/50 block uppercase tracking-wider">From</span>
              <span className="text-3xl font-display font-bold text-[#176B50]">${room.pricePerNight}</span>
              <span className="text-xs text-[#062D26]/50"> / night</span>
            </div>
            <button
              onClick={() => setBookingModalOpen(true)}
              className="btn-primary px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer shadow-lg"
            >
              Reserve Suite
            </button>
          </div>
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14">
          <div className="lg:col-span-8 rounded-3xl overflow-hidden border border-[#E8DDCB] shadow-md h-[360px] sm:h-[460px]">
            <motion.img
              key={selectedImgIndex}
              src={galleryImages[selectedImgIndex]}
              alt={room.name}
              className="w-full h-full object-cover"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            />
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3 flex-1">
              {galleryImages.map((img, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedImgIndex(i)}
                  className={`h-32 rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                    selectedImgIndex === i
                      ? 'border-[#D4AF76] ring-2 ring-[#D4AF76]/30 shadow-sm'
                      : 'border-[#E8DDCB] opacity-70 hover:opacity-100 hover:border-[#D4AF76]/50'
                  }`}
                >
                  <img src={img} alt="thumb" className="w-full h-full object-cover" loading="lazy" />
                </div>
              ))}
            </div>

            <div className="bg-[#E8DDCB]/40 p-5 rounded-2xl border border-[#D4AF76]/20">
              <h3 className="section-label-dark mb-3">Suite Highlights</h3>
              <ul className="space-y-2 text-xs text-[#062D26]/70 font-medium">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#176B50]" /> Italian high-thread linens</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#176B50]" /> Marble bathroom with soaking tub</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#176B50]" /> High-speed Wi-Fi 7</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#176B50]" /> 24/7 In-suite dining</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Detail Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-9">
            <div>
              <h3 className="text-2xl font-display font-bold text-[#062D26] mb-4">Suite Overview</h3>
              <p className="text-base text-[#062D26]/65 font-light leading-relaxed mb-4">{room.description}</p>
              <p className="text-sm text-[#062D26]/50 font-light leading-relaxed">
                Designed by renowned architectural masters, this space pairs traditional understated opulence with futuristic convenience. Enjoy automated mood lighting, ultra-silent climate regulation, and panoramic skyline vistas from sunrise to starlight.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-display font-bold text-[#062D26] mb-4">Privileges &amp; Amenities</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {room.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-[#E8DDCB] shadow-sm">
                    <div className="w-6 h-6 rounded-full gradient-royal-emerald flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-sm text-[#062D26]/75 font-medium">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Booking Card */}
          <div className="lg:col-span-4">
            <div className="bg-white p-7 rounded-3xl border border-[#E8DDCB] shadow-[0_8px_40px_rgba(6,45,38,0.08)] sticky top-28 space-y-5">
              <h3 className="text-xl font-display font-bold text-[#062D26]">Reserve {room.name}</h3>

              <div className="space-y-2 text-xs">
                {[
                  { label: 'Capacity', value: room.capacity },
                  { label: 'Bedding', value: room.bedType },
                  { label: 'Floor Space', value: room.size },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between py-2.5 border-b border-[#E8DDCB]">
                    <span className="text-[#062D26]/50 font-medium">{label}</span>
                    <span className="font-bold text-[#062D26]">{value}</span>
                  </div>
                ))}
                <div className="flex justify-between py-2.5 border-b border-[#E8DDCB] text-[#176B50]">
                  <span className="font-semibold">Direct Booking Perk</span>
                  <span className="font-bold">10% Spa Discount</span>
                </div>
              </div>

              <button
                onClick={() => setBookingModalOpen(true)}
                className="btn-primary w-full py-4 rounded-xl text-sm font-bold tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <Calendar className="w-4 h-4" />
                Book This Room
              </button>

              <p className="text-[11px] text-center text-[#062D26]/40 font-light">
                Guaranteed best rate · Flexible check-in terms
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} selectedRoom={room} />
    </div>
  );
};
