import React, { useState, useEffect } from 'react';
import {
  Plane, DollarSign, Calendar, Shield, Headphones, Menu, X,
  Facebook, Linkedin, Youtube, Instagram, Search, ArrowRightLeft, ChevronLeft, ChevronRight
} from 'lucide-react';
import logo from '../assets/AAJ Travels Logo.svg';
import sliderIcon1 from '../assets/slider icon1.svg';
import sliderIcon2 from '../assets/slider icon2.svg';
import sliderIcon3 from '../assets/slider icon3.svg';

const slider1 = 'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&w=1600&q=80';
const slider2 = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80';
const slider3 = 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=1600&q=80';
import topIcon1 from '../assets/top section1.svg';
import VisaPage from './VisaPage';
import topIcon2 from '../assets/top section2.svg';
import topIcon3 from '../assets/top section3.svg';
import topIcon4 from '../assets/top section4.svg';
import sslCommerz from '../assets/sslcommerze.svg';
import companyName from '../assets/company name.svg';
import airlineLogo from '../assets/air_line_logo.png';
import partner1 from '../assets/partner1.png';
import partner2 from '../assets/partner2.png';
import partner3 from '../assets/partner3.png';
import ChinaSection from './china_section';

export default function AAJTravels() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tripType, setTripType] = useState('one-way');
  const [slider, setSlider] = useState(0);
  const [activeTab, setActiveTab] = useState('flight');
  const [page, setPage] = useState('home');

  const handleOpenVisa = () => setPage('visa');
  const handleBackHome = () => {
    setPage('home');
    setActiveTab('flight');
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSlider((prevSlider) => (prevSlider + 1) % 3);
    }, 3000);
    return () => clearInterval(intervalId);
  }, []);

  const airlines = [
    { name: 'Biman Bangladesh Airlines', color: '#c41e3a' },
    { name: 'Qatar Airways', color: '#5c0a1e' },
    { name: 'Emirates Airline', color: '#d71a21' },
    { name: 'Thai Airways', color: '#2e2f7c' },
    { name: 'Malaysia Airlines', color: '#0f4c81' },
    { name: 'US-Bangla Airlines', color: '#00a651' },
    { name: 'Cathay Pacific Airline', color: '#006564' },
    { name: 'Turkish Airlines', color: '#c70b1f' },
    { name: 'Air Astra', color: '#1e4d8c' },
    { name: 'Novoair', color: '#f47920' },
    { name: 'Saudi Airlines', color: '#006c35' },
    { name: 'Indigo', color: '#0f3a99' }
  ];

  if (page === 'visa') {
    return <VisaPage onBack={handleBackHome} />;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <div className="flex items-center gap-2">
              <img src={logo} alt="AAJ Travels" className="w-16 h-16" />
              <img src={companyName} alt="AAJ Travels" className="h-6 sm:h-8" />
            </div>
            <div className="hidden md:flex items-center gap-3">
              <button className="px-5 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors">Sign In</button>
              <button className="px-5 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors">Sign Up</button>
            </div>
            <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2 border-t pt-4">
              <button className="w-full px-4 py-2.5 text-sm font-medium text-gray-700 border border-gray-300 rounded-full">Sign In</button>
              <button className="w-full px-4 py-2.5 text-sm font-medium text-gray-700 border border-gray-300 rounded-full">Sign Up</button>
            </div>
          )}
        </div>
      </header>

      {/* Hero */}
      <section className="relative h-[280px] sm:h-[360px] lg:h-[500px] overflow-hidden" style={{ width: '100vw', marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)' }}>
        {/* Slider Background Images */}
        {[slider1, slider2, slider3].map((src, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
            style={{
              backgroundImage: `url("${src}")`,
              backgroundPosition: 'center center',
              backgroundSize: 'cover',
              backgroundRepeat: 'no-repeat',
              width: '100%',
              height: '100%',
              opacity: slider === i ? 1 : 0,
            }}
          />
        ))}
        <div className="absolute inset-0 bg-black/30" />

        {/* Slider Navigation Arrows */}
        <button
          onClick={() => setSlider((prev) => (prev - 1 + 3) % 3)}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={() => setSlider((prev) => (prev + 1) % 3)}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white transition-colors"
        >
          <ChevronRight size={20} />
        </button>

        {/* Dot Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {[0, 1, 2].map((i) => (
            <button
              key={i}
              onClick={() => setSlider(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${slider === i ? 'bg-white w-6' : 'bg-white/50 hover:bg-white/70'}`}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20 h-full flex flex-col justify-center">
          <div className="bg-[#f5f5f0] rounded-xl p-3 sm:p-5 lg:p-6">
            {/* Tabs */}
            <div className="flex justify-center gap-1 sm:gap-2 mb-3">
              {[
                {id:'flight',label:'Flight',icon:sliderIcon1},
                {id:'visa',label:'Visa',icon:sliderIcon2},
                {id:'hotel',label:'Hotel',icon:sliderIcon3}
              ].map(t => (
                <button
                  key={t.id}
                  onClick={() => {
                    setActiveTab(t.id);
                    if (t.id === 'visa') handleOpenVisa();
                  }}
                  className={`flex flex-col items-center gap-1 px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${activeTab===t.id?'bg-white text-gray-900 shadow-sm':'text-gray-500 hover:bg-white/60'}`}
                >
                  <img src={t.icon} alt={t.label} className="w-5 h-5" />
                  <span>{t.label}</span>
                </button>
              ))}
            </div>
            {/* Trip Type */}
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-3">
              {['one-way','round-trip','multi-city'].map((t) => (
                <label key={t} className="flex items-center gap-2 cursor-pointer text-sm text-gray-700">
                  <span className={`w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center ${tripType===t?'border-amber-500':''}`}>
                    {tripType===t && <span className="w-2 h-2 rounded-full bg-amber-500" />}
                  </span>
                  <input type="radio" name="trip" checked={tripType===t} onChange={()=>setTripType(t)} className="hidden" />
                  <span>{t==='one-way'?'One Way':t==='round-trip'?'Round Trip':'Multi City'}</span>
                </label>
              ))}
            </div>
            {/* Search Form */}
            <div className="bg-white rounded-lg p-2 sm:p-3 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2 sm:gap-2.5 items-end">
                <div className="lg:col-span-2">
                  <label className="block text-[10px] font-medium text-gray-400 mb-1">From</label>
                  <div className="text-sm font-medium text-gray-900">Dhaka</div>
                  <div className="text-[10px] text-gray-400">DAC, Hazrat Shahjalal...</div>
                </div>
                <div className="hidden lg:flex justify-center pb-2">
                  <button className="w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center text-white hover:bg-amber-500 transition-colors">
                    <ArrowRightLeft size={14} />
                  </button>
                </div>
                <div className="lg:col-span-2">
                  <label className="block text-[10px] font-medium text-gray-400 mb-1">To</label>
                  <div className="text-sm font-medium text-gray-900">Cox's Bazar</div>
                  <div className="text-[10px] text-gray-400">CXB, Cox's Bazar Airp...</div>
                </div>
                <div className="lg:col-span-2">
                  <label className="block text-[10px] font-medium text-gray-400 mb-1">Departure</label>
                  <div className="text-sm font-medium text-gray-900">22 Mar, 2025</div>
                  <div className="text-[10px] text-gray-400">Saturday</div>
                </div>
                <div className="lg:col-span-3">
                  <label className="block text-[10px] font-medium text-gray-400 mb-1">Return</label>
                  <div className="text-sm font-medium text-gray-900">Bigger saving on</div>
                  <div className="text-[10px] text-gray-400">return flight</div>
                </div>
                <div className="lg:col-span-2 flex items-center gap-3">
                  <div className="flex-1">
                    <label className="block text-[10px] font-medium text-gray-400 mb-1">Traveller, Class</label>
                    <div className="text-sm font-medium text-gray-900">1 Traveller</div>
                    <div className="text-[10px] text-gray-400">Economy</div>
                  </div>
                  <button className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-gray-700 flex-shrink-0">
                    <Search size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ChinaSection />

      {/* Features Section */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <img src={topIcon1} alt="Best Price Guarantee" className="w-10 h-10" />
              </div>
              <h3 className="font-bold text-base text-gray-900 mb-1">Best Price Guarantee</h3>
              <p className="text-xs text-gray-500 leading-relaxed">Our Price Guarantee is valid for purchases made within 30 days</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <img src={topIcon2} alt="Booking Easy & Quick" className="w-10 h-10" />
              </div>
              <h3 className="font-bold text-base text-gray-900 mb-1">Booking Easy & Quick</h3>
              <p className="text-xs text-gray-500 leading-relaxed">Book with us today, and let us take care of the details</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <img src={topIcon3} alt="Reliable & Safest" className="w-10 h-10" />
              </div>
              <h3 className="font-bold text-base text-gray-900 mb-1">Reliable & Safest</h3>
              <p className="text-xs text-gray-500 leading-relaxed">Our 24/7 support team is here to assist you every step of the way</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <img src={topIcon4} alt="24/7 Support" className="w-10 h-10" />
              </div>
              <h3 className="font-bold text-base text-gray-900 mb-1">24/7 Support</h3>
              <p className="text-xs text-gray-500 leading-relaxed">Our 24/7 support team is here to assist you every step of the way</p>
            </div>
          </div>
        </div>
      </section>

      {/* Airlines Partners */}
      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-center text-gray-900 mb-2">Experience the Best with Our Airlines Partner</h2>
          <p className="text-center text-sm text-gray-500 mb-8 sm:mb-10 max-w-2xl mx-auto">
            Fly with confidence and comfort, knowing that AAJ Travels Connects you with the best airlines in the skies
          </p>
          
          <div className="flex justify-center">
            <div className="w-full max-w-5xl rounded-2xl border border-gray-100 bg-white p-3 sm:p-5 shadow-sm flex items-center justify-center min-h-[140px] sm:min-h-[180px]">
              <img src={airlineLogo} alt="Airline partner logo" className="max-w-full max-h-full object-contain" />
            </div>
          </div>
        </div>
      </section>

      {/* Authorized By */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-center text-gray-900 mb-8 sm:mb-10">Authorized by</h2>
          <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-10">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center p-3 overflow-hidden">
              <img src={partner1} alt="CAAB" className="w-full h-full object-contain" />
            </div>
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center p-3 overflow-hidden">
              <img src={partner2} alt="IATA" className="w-full h-full object-contain" />
            </div>
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center p-3 overflow-hidden">
              <img src={partner3} alt="ATAB" className="w-full h-full object-contain" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 pt-12 pb-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src={logo} alt="AAJ Travels" className="w-12 h-12" />
                <img src={companyName} alt="AAJ Travels" className="h-6 sm:h-8" />
              </div>
              <p className="text-xs text-gray-500 leading-relaxed mb-4">AAJ Travels is a privately owned start up Travel Agency in Dhaka, Bangladesh.We are doing Business in Travel & Tourism Sector. AAJ Travels is committed to provide the best possible assistance in realizing your dreams of traveling anywhere in the world.Govt. Approved Travel Agent License No: 12777</p>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-gray-500">Follow us:</span>
                <a href="https://www.facebook.com/share/1HXcoRTNvu/" target="_blank" rel="noreferrer" className="w-6 h-6 rounded-full bg-[#1877F2] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity">
                  <Facebook size={14} className="text-white" />
                </a>
                <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity">
                  <span className="text-white text-xs font-bold">𝕏</span>
                </div>
                <div className="w-6 h-6 rounded-full bg-[#0A66C2] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity">
                  <Linkedin size={14} className="text-white" />
                </div>
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity">
                  <Instagram size={14} className="text-white" />
                </div>
                <div className="w-6 h-6 rounded-full bg-[#FF0000] flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity">
                  <Youtube size={14} className="text-white" />
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-sm text-gray-900 mb-4">Explore</h3>
              <ul className="space-y-2 text-xs text-gray-500">
                <li className="hover:text-gray-900 cursor-pointer">Flights</li>
                <li className="hover:text-gray-900 cursor-pointer">Hotel</li>
                <li
                  className="hover:text-gray-900 cursor-pointer"
                  onClick={handleOpenVisa}
                  role="button"
                  tabIndex={0}
                >
                  Visa
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-sm text-gray-900 mb-4">Useful Links</h3>
              <ul className="space-y-2 text-xs text-gray-500">
                <li className="hover:text-gray-900 cursor-pointer">About Us</li>
                <li className="hover:text-gray-900 cursor-pointer">Visa Guide & Application</li>
                <li className="hover:text-gray-900 cursor-pointer">Terms & Conditions</li>
                <li className="hover:text-gray-900 cursor-pointer">Privacy Policy</li>
                <li className="hover:text-gray-900 cursor-pointer">Refund & Cancellation</li>
                <li className="hover:text-gray-900 cursor-pointer">Void & Rescheduling Policy</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-sm text-gray-900 mb-4">Contact Us</h3>
              <div className="space-y-2 text-xs text-gray-500 leading-relaxed">
                <p>Ka-1/1 (2nd Floor), Jagannathpur<br/>Bashundhara Road, Vatara<br/>Dhaka-1229</p>
                <p className="pt-2">+88028418262, +8801711907262</p>
                <p>aajtravelsbd@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="border-t border-gray-200 py-8">
            <h3 className="font-bold text-sm text-gray-900 text-center mb-4">Payment Method</h3>
            <div className="flex justify-center">
              <img src={sslCommerz} alt="SSLCommerz Payment Methods" className="h-12 sm:h-16 lg:h-20 w-auto max-w-full object-contain" />
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="bg-amber-400 py-3">
          <p className="text-center text-xs text-gray-900 font-medium">Copyright 2018-2025 AAJ Travels. All Rights Reserved</p>
        </div>
      </footer>
    </div>
  );
}