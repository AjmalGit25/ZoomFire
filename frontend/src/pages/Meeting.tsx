import { useEffect, useRef, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  BsMicFill, BsMicMuteFill,
  BsCameraVideoFill, BsCameraVideoOffFill,
  BsDisplayFill, BsChatDotsFill,
  BsClipboard, BsCheckLg,
} from 'react-icons/bs';
import { FaUser, FaHome, FaCalendar, FaBell, FaVideo } from "react-icons/fa";
import { MdCallEnd } from 'react-icons/md';
import { FaGear } from 'react-icons/fa6';

const MEETING_ID = 'ABC-1234-XYZ';

export default function Meeting() {
  const navigate = useNavigate();

  // 1. First, create a local video reference
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [mic, setMic] = useState(true);
  const [camera, setCamera] = useState(true);
  const [screen, setScreen] = useState(false);
  const [chat, setChat] = useState(false);
  const [copied, setCopied] = useState(false);

  // 2. Ask the browser for Camera + Microphone
  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });

        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error("Failed to access camera/microphone:", error);
      }
    };

    startCamera();
  }, []);

  const copyId = () => {
    navigator.clipboard.writeText(MEETING_ID);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleMic = () => {
    const stream = streamRef.current;

    if (!stream) return;

    const audioTrack = stream.getAudioTracks()[0];

    if (audioTrack) {
      audioTrack.enabled = !audioTrack.enabled;
      setMic(audioTrack.enabled);
    }
  };

  const toggleCamera = () => {
    const stream = streamRef.current;

    if (!stream) return;

    const videoTrack = stream.getVideoTracks()[0];

    if (videoTrack) {
      videoTrack.enabled = !videoTrack.enabled;
      setCamera(videoTrack.enabled);
    }
  };

  // Leave the Meeting
  const handleLeave = () => {
    // 1. Stop camera + microphone
    streamRef.current?.getTracks().forEach((track) => {
      track.stop();
    });

    // 2. Disconnect Socket.IO
    // socket.disconnect();

    // 3. Navigate away
    navigate("/");
  };

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: FaUser },
    { name: 'Meeting', path: '/meeting', icon: FaVideo },
    { name: 'Calendar', path: '/calendar', icon: FaCalendar },
    { name: 'Settings', path: '/settings', icon: FaGear },
    { name: 'Home', path: '/', icon: FaHome },
  ]

  return (
    <div className="min-h-screen grid grid-cols-[10%_60%_30%] bg-linear-to-br from-neutral-950 via-neutral-900 to-neutral-950 text-white overflow-hidden">

      {/* ============================ Vertical Navbar ============================ */}
      <section className='flex flex-col items-center justify-evenly p-2 sm:p-4 bg-linear-to-t from-gray-900 to-gray-950 bg-white/40 border-r border-white/50'>
        {/* Logo */}
        <div className="flex-1 flex items-center justify-center w-full">
          <img src="/favicon.png" alt="Logo" className="w-8 h-8" />
        </div>

        {/* Navbar */}
        <nav className="flex-3 flex flex-col items-center justify-center gap-8 w-full">
          {navLinks.map((navLink) => {
            const Icon = navLink.icon;
            return (
              <NavLink
                key={navLink.name}
                to={navLink.path}
                className={({ isActive }) => `flex flex-col items-center justify-center w-full
                ${isActive ? 'border-r-4' : ''} 
                `}
              >
                <Icon size={20} />
              </NavLink>
            );
          })}
        </nav>

        {/* Account */}
        <div className='flex-1 flex items-center justify-center w-full'>
          <div className='shrink-0 rounded-full h-auto w-10 sm:w-12 border overflow-hidden'>
            <img src="https://assets.leetcode.com/users/AjmalAlgo/avatar_1796394378.png" alt="" />
          </div>
        </div>
      </section>

      {/* Meeting ID pill */}
      {/* <button
        onClick={copyId}
        className="flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/15 px-4 py-1.5 rounded-full text-sm text-orange-200 transition-colors cursor-pointer"
      >
        {copied ? <BsCheckLg className="text-green-400" /> : <BsClipboard className="text-orange-400" />}
        <span className="font-mono tracking-widest">{MEETING_ID}</span>
        <span className="text-orange-300/50 text-xs">{copied ? 'Copied!' : 'Copy'}</span>
      </button> */}

      {/* =================== Video area ====================== */}
      <main className="flex items-center justify-center p-3">
        <div className="relative h-full rounded-lg overflow-hidden shadow-lg shadow-black/40">

          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className="w-full h-full object-cover"
          />

          {/* Camera off overlay */}
          {!camera && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <div className="w-16 h-16 rounded-full bg-red-400/10 border border-red-500/30 flex items-center justify-center">
                <BsCameraVideoOffFill size={28} className="text-red-400" />
              </div>
              <span className="text-red-300 text-sm font-medium">Camera is off</span>
            </div>
          )}

          {/* Name tag */}
          {/* <div className="absolute bottom-3 left-4 flex items-center gap-1.5 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-orange-200">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
            You
          </div> */}

          {/* Mic indicator */}
          {!mic && (
            <div className="absolute top-3 right-3 bg-red-500/80 backdrop-blur-sm p-1.5 rounded-full">
              <BsMicMuteFill size={12} />
            </div>
          )}

          {/* Bottom controls */}
          <div className="absolute bottom-5 left-0 right-0 flex items-center justify-center gap-5">
            <CtrlBtn
              icon={mic ? <BsMicFill size={15} /> : <BsMicMuteFill size={15} />}
              active={mic}
              onClick={toggleMic}
            />
            <CtrlBtn
              icon={camera ? <BsCameraVideoFill size={15} /> : <BsCameraVideoOffFill size={15} />}
              active={camera}
              onClick={toggleCamera}
            />

            <button
              onClick={() => handleLeave()}
              className="flex items-center justify-center bg-red-500 hover:bg-red-600 text-white p-5 rounded-full transition-colors cursor-pointer"
            >
              <MdCallEnd size={22} />
            </button>

            <CtrlBtn
              icon={<BsDisplayFill size={15} />}
              active={screen}
              onClick={() => setScreen((p) => !p)}
            />
            <CtrlBtn
              icon={<BsChatDotsFill size={15} />}
              active={chat}
              onClick={() => setChat((p) => !p)}
            />
          </div>
        </div>
      </main>


      {/* ======================= Chat Panel ============================= */}
      <section className='flex flex-col bg-white/10'>

      </section>
    </div>
  );
}

function CtrlBtn({
  icon, active, onClick,
}: {
  icon: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center p-3 rounded-full transition-all cursor-pointer
        ${active
          ? 'bg-sky-500/80 hover:bg-sky-500/60 border border-transparent hover:border-white text-white'
          : 'bg-gray-900/80 hover:bg-gray-900/60 border border-transparent hover:border-white'
        }`}
    >
      {icon}
    </button>
  );
}
