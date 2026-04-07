// import React from 'react';

// const Banner = () => {
//   return (
//     <div>
//       <div className="hero bg-gray-200 rounded-4xl min-h-[70vh] my-8 max-w-7xl mx-auto  px-4 sm:px-6 lg:px-10">
//   <div className="hero-content flex-col lg:flex-row-reverse w-full justify-between gap-12">
//     <img
//       src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
//       className="max-w-sm rounded-lg shadow-2xl"
//     />
//     <div>
//       <h1 className="text-7xl font-bold">Books to freshen up <br /> your bookshelf</h1>
     
//       <button className="btn btn-success mt-10">Get Started</button>
//     </div>
//   </div>
// </div>
//     </div>
//   );
// };

// export default Banner;






import { useState } from "react";

const BookBanner = () => {
  const [hovered, setHovered] = useState(false);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,800&display=swap');
        .banner-root * { font-family: 'Plus Jakarta Sans', sans-serif; }

        .book-float {
          filter: drop-shadow(0 40px 60px rgba(0,0,0,0.25));
        }
        @keyframes bookFloat {
          0%, 100% { transform: translateY(0px) rotate(-3deg); }
          50%       { transform: translateY(-16px) rotate(-3deg); }
        }
        @keyframes bookEntrance {
          from { opacity: 0; transform: translateX(60px) rotate(-3deg); }
          to   { opacity: 1; transform: translateX(0) rotate(-3deg); }
        }
        .book-anim {
          animation: bookEntrance 0.8s 0.2s cubic-bezier(.4,0,.2,1) both,
                     bookFloat 4s 1s ease-in-out infinite;
        }

        .btn-view {
          position: relative;
          overflow: hidden;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .btn-view::after {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(255,255,255,0.18);
          transform: translateX(-110%) skewX(-15deg);
          transition: transform 0.4s cubic-bezier(.4,0,.2,1);
        }
        .btn-view:hover::after { transform: translateX(120%) skewX(-15deg); }
        .btn-view:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 36px rgba(34,197,94,0.45);
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-1 { animation: fadeUp 0.6s 0.05s both; }
        .fade-2 { animation: fadeUp 0.6s 0.18s both; }
        .fade-3 { animation: fadeUp 0.6s 0.32s both; }
      `}</style>

      <div className="banner-root w-full bg-white px-4 sm:px-6 lg:px-8 py-6">
        <div
          className="relative max-w-7xl mx-auto rounded-2xl overflow-hidden min-h-[70vh] flex items-center"
          style={{ background: 'linear-gradient(135deg, #efefef 0%, #e5e5e5 100%)' }}
        >
          {/* Background glow blobs */}
          <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.7) 0%, transparent 70%)' }} />
          <div className="absolute bottom-0 right-1/3 w-80 h-80 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.07) 0%, transparent 70%)' }} />

          <div className="relative w-full flex flex-col md:flex-row items-center justify-between px-10 sm:px-16 lg:px-20 py-16 gap-12">

            {/* LEFT — Text */}
            <div className="flex-1">
              {/* Badge */}
              <div className="fade-1 inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-green-200 rounded-full px-4 py-1.5 mb-8">
                <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
                <span className="text-sm font-semibold text-green-700 tracking-widest uppercase">Fresh Picks</span>
              </div>

              {/* Headline */}
              <h2 className="fade-2 text-6xl leading-tight text-gray-900 mb-8"
                style={{ fontWeight: 800, letterSpacing: '-1.5px', lineHeight: 1.1 }}>
                Books to freshen up<br />
                <span className="italic" style={{ color: '#16a34a' }}>your bookshelf</span>
              </h2>

              {/* CTA */}
              <button
                className="btn-view fade-3 inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white rounded-xl px-8 py-4 text-base"
                style={{ fontWeight: 700 }}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
              >
                View The List
                <svg
                  className="w-5 h-5 transition-transform duration-200"
                  style={{ transform: hovered ? 'translateX(4px)' : 'translateX(0)' }}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>

            {/* RIGHT — Big Book */}
            <div className="shrink-0 flex items-center justify-center">
              <div className="book-anim">
                <svg width="280" height="380" viewBox="0 0 280 380" xmlns="http://www.w3.org/2000/svg">
                  {/* Shadow */}
                  <ellipse cx="148" cy="372" rx="96" ry="10" fill="rgba(0,0,0,0.15)" />

                  {/* Spine */}
                  <rect x="14" y="12" width="36" height="340" rx="4" fill="#1a1a1a" />
                  <rect x="14" y="12" width="36" height="340" rx="4" fill="url(#spineGrad)" />
                  <rect x="14" y="12" width="6" height="340" rx="3" fill="rgba(255,255,255,0.07)" />

                  {/* Cover */}
                  <rect x="48" y="10" width="210" height="344" rx="4" fill="#111111" />
                  <rect x="48" y="10" width="210" height="344" rx="4" fill="url(#coverGrad)" opacity="0.7" />

                  {/* Top subtitle */}
                  <rect x="68" y="26" width="170" height="42" rx="2" fill="rgba(255,255,255,0.05)" />
                  <text x="153" y="42" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="8" fontFamily="serif">A Proven 7-Step System To Go From</text>
                  <text x="153" y="55" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="8" fontFamily="serif">Single To The Woman Of Your Dreams</text>

                  {/* Red accent lines */}
                  <line x1="80" y1="90" x2="226" y2="90" stroke="#cc1111" strokeWidth="1.5" />
                  <line x1="80" y1="94" x2="226" y2="94" stroke="#cc1111" strokeWidth="0.5" opacity="0.4" />

                  {/* THE */}
                  <text x="153" y="120" textAnchor="middle" fill="white" fontSize="18"
                    fontFamily="serif" letterSpacing="12" style={{ fontWeight: 300 }}>THE</text>

                  {/* DATING */}
                  <text x="153" y="184" textAnchor="middle" fill="#dd1111" fontSize="52"
                    fontFamily="serif" style={{ fontWeight: 900 }}>DATING</text>

                  {/* PLAYBOOK */}
                  <text x="153" y="222" textAnchor="middle" fill="white" fontSize="26"
                    fontFamily="serif" letterSpacing="3" style={{ fontWeight: 600 }}>PLAYBOOK</text>

                  {/* FOR MEN */}
                  <text x="153" y="258" textAnchor="middle" fill="white" fontSize="22"
                    fontFamily="serif" letterSpacing="8" style={{ fontWeight: 400 }}>FOR MEN</text>

                  {/* Bottom accent lines */}
                  <line x1="80" y1="274" x2="226" y2="274" stroke="#cc1111" strokeWidth="0.5" opacity="0.4" />
                  <line x1="80" y1="278" x2="226" y2="278" stroke="#cc1111" strokeWidth="1.5" />

                  {/* Author */}
                  <text x="153" y="306" textAnchor="middle" fill="rgba(255,255,255,0.55)"
                    fontSize="9" fontFamily="serif" letterSpacing="4">ANDREW FEREBEE</text>
                  <text x="153" y="322" textAnchor="middle" fill="rgba(255,255,255,0.3)"
                    fontSize="8" fontFamily="sans-serif">Founder of KnowledgeForMen.com</text>

                  {/* Page edges */}
                  <rect x="256" y="12" width="6" height="340" rx="1" fill="url(#pageEdge)" />

                  <defs>
                    <linearGradient id="spineGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#2a2a2a" />
                      <stop offset="100%" stopColor="#111" />
                    </linearGradient>
                    <linearGradient id="coverGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.14)" />
                      <stop offset="55%" stopColor="transparent" />
                      <stop offset="100%" stopColor="rgba(0,0,0,0.25)" />
                    </linearGradient>
                    <linearGradient id="pageEdge" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#ddd" />
                      <stop offset="100%" stopColor="#bbb" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default BookBanner;