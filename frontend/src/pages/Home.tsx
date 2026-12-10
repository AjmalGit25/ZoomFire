import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.tsx';
import { BiSolidVideoPlus } from "react-icons/bi";
import { FaArrowRight } from "react-icons/fa";

export default function Home() {
  const navigate = useNavigate();
  const [meetingId, setMeetingId] = useState('');
  const [name, setName] = useState('');
  const [cardOpen, setCardOpen] = useState(false);

  const handleJoin = () => {
    if (meetingId.trim()) navigate('/meeting');
  };

  const handleCreate = () => navigate('/meeting');

  return (
    <div className="min-h-screen bg-linear-to-br from-neutral-950 via-neutral-900 to-neutral-950 text-white overflow-hidden relative">

      {/* ============================ Navbar ============================ */}
      <Navbar />

      {/* ======================== Background Graph Pattern ======================== */}
      <div className='absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[50px_50px]'>
      </div>

      {/* <div className='absolute inset-0 overflow-hidden px-4 md:px-6 pointer-events-none z-10'>
        <div
          className='absolute -top-40 -left-40 w-96 h-96 bg-linear-to-br from-blue-500 to-cyan-500 rounded-full blur-3xl animate-pulse'
          style={{ transform: "translate(-1.48942px, 6.10778px) translateY(0px)", transition: "transform 0.3s ease-out", animationDelay: "0s" }}
        ></div>
        <div
          className='absolute top-1/2 -right-40 w-96 h-96 bg-linear-to-bl from-purple-500/30 to-pink-500/20 rounded-full blur-3xl animate-pulse'
          style={{ transform: "translate(0.893649px, -3.66467px) translateY(0px)", transition: "transform 0.3s ease-out", animationDelay: "1s" }}
        ></div>
        <div
          className='absolute bottom-0 left-1/2 w-96 h-96 bg-linear-to-t from-teal-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse'
          style={{ animationDelay: "2s" }}
        ></div>
        <div className='absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[50px_50px]'></div>
      </div> */}

      {/* ==================== Hero Section ==================== */}
      <div className='relative flex items-center overflow-hidden px-4'>

        <div className='relative z-10 flex flex-col md:flex-row gap-8 w-full h-full container mx-auto pt-20 sm:pt-32'>
          {/* Left */}
          <div className='w-full h-full space-y-6 md:space-y-8'>
            <div className='inline-flex items-center gap-2 border border-gray-600/50 bg-gray-500/20 rounded-full w-fit px-4 py-1.5 text-xs sm:text-sm'>
              <span className='h-2 w-2 bg-white rounded-full'></span>
              <span className='font-mono text-transparent bg-clip-text bg-linear-to-r from-sky-500 to-sky-200'>Next-Gen Real-time Communication</span>
            </div>
            <h1 className='text-5xl sm:text-6xl font-extrabold text-white leading-tight max-w-2xl tracking-tight'>
              <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-400 to-amber-300">Zevia</span> for Everyone
            </h1>
            <p className='text-white/80 text-lg max-w-md font-light'>
              Experience seamless video conferencing with crystal clear audio, screen sharing, real-time chat and HD video —
              <span className='text-violet-400'> all in one place</span> — <span className='text-cyan-400'>all for free</span>.
            </p>

            {/* Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleCreate}
                className="relative flex items-center justify-center gap-2 overflow-hidden border border-gray-600/50 text-white px-3 sm:px-5 py-2 rounded-lg cursor-pointer hover:border-gray-500 transition-colors duration-300 group"
              >
                <span className='absolute inset-0 w-full h-full bg-slate-900'></span>
                <span className='absolute top-8 w-56 h-56 rounded-full bg-radial from-slate-800 via-slate-500/50 group-hover:-top-20 transition-all duration-500'></span>
                <span className="relative font-medium text-xs sm:text-base">Start a New Meeting</span>
                <FaArrowRight className="relative" size={12} />
              </button>

              <button
                onClick={() => setCardOpen(true)}
                className="relative flex items-center justify-center gap-2 overflow-hidden border border-gray-600/50 text-white px-3 sm:px-5 py-2 rounded-lg cursor-pointer hover:border-gray-500 transition-colors duration-300 group"
              >
                <BiSolidVideoPlus size={15} />
                <span className='font-medium text-xs sm:text-base'>Join a Meeting</span>
              </button>
            </div>
          </div>

          {/* Right */}
          <div className='flex items-center justify-center w-auto h-full'>
            <img src='./hero2.png' className='w-auto h-96 object-contain' />
          </div>
        </div>
      </div>

      {/* ============================ Join Card Modal ============================ */}
      {cardOpen &&
        <div
          onClick={() => setCardOpen(false)}
          className='absolute inset-0 z-50 bg-black/50 backdrop-blur-sm min-h-screen flex items-center justify-center px-5'
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-linear-to-br from-neutral-950 via-neutral-900 to-neutral-950 border-2 border-white/60 rounded-lg p-4 fade-up">
            <h1 className='text-center text-2xl font-semibold mb-5'>Join Meeting</h1>

            <div className='space-y-3'>
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-gray-800 border border-gray-600/50 text-white tracking-wider font-medium placeholder-gray-300 rounded-lg px-3 sm:px-5 py-2 text-sm shadow-[inset_0px_0px_5px_rgba(0,0,0,0.5)] outline-none focus:border-gray-300 focus:ring-2 focus:ring-slate-700 transition"
              />

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter meeting ID"
                  value={meetingId}
                  onChange={(e) => setMeetingId(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleJoin()}
                  className="flex-1 bg-gray-800 border border-gray-600/50 text-white tracking-wider font-medium placeholder-gray-300 rounded-lg px-3 sm:px-5 py-2 text-sm shadow-[inset_0px_0px_5px_rgba(0,0,0,0.5)] outline-none focus:border-gray-300 focus:ring-2 focus:ring-slate-700"
                />
              </div>

              <button
                onClick={handleJoin}
                // disabled={!meetingId.trim()}
                className="relative flex items-center justify-center gap-2 overflow-hidden w-full bg-slate-900 border border-gray-600/50 text-white px-3 sm:px-5 py-2 rounded-lg cursor-pointer hover:border-gray-500 transition-colors duration-300 group"
              >
                <span className='absolute inset-0 w-full h-full bg-slate-900'></span>
                <span className='absolute top-8 w-[450px] h-[450px] rounded-full bg-radial from-slate-800 via-slate-500/50 group-hover:-top-20 transition-all duration-500'></span>
                <span className='relative font-medium text-xs sm:text-base'>Join</span>
              </button>
            </div>
          </div>
        </div>
      }

      {/* Footer */}
      < footer className="absolute bottom-0 w-full text-center py-5 text-white/40 text-xs" >
        &copy; {new Date().getFullYear()} ZoomFire. Built by <b>Ajmal Hussain</b> with ❤️ and 🔥
      </footer >
    </div >
  );
}
