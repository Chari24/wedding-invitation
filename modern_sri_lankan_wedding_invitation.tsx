import React, { useState, useEffect, useMemo } from 'react';
import {
  Heart, Calendar, Clock, MapPin, Share2, CheckCircle, XCircle,
  ChevronLeft, X, Download, Search, Lock, Trash2, Copy, Check,
  ExternalLink, Sparkles
} from 'lucide-react';

// ==========================================
// SINHALA CONTENT (100% SINHALA)
// ==========================================
const TEXT = {
  groomName: "කවිඳු පෙරේරා",
  brideName: "නෙත්මි ජයවර්ධන",
  title: "මංගල ආරාධනය",
  welcomeSub: "අපගේ දෙමාපියන් සමඟින්, අපගේ සුබ මංගල උත්සවය සැමරීමට ඔබට ආදරයෙන් හා ගෞරවයෙන් ආරාධනා කරමු.",
  openBtn: "ආරාධනා පත්‍රය විවෘත කරන්න",
  dateDisplay: "2027 පෙබරවාරි 13 වන සෙනසුරාදා",
  timeCeremony: "පෙ.ව. 08:42 (සුබ නැකතට)",
  timeReception: "පෙ.ව. 11:30 සිට",
  venueName: "ෂැංග්‍රි-ලා හෝටලය, කොළඹ",
  venueAddress: "1 ගෝල් ෆේස්, කොළඹ 02, ශ්‍රී ලංකාව",
  dressCode: "දේශීය සාම්ප්‍රදායික / විධිමත් ඇඳුම්",
  countdownTitle: "අපේ සුබ දවසට තව",
  days: "දින", hours: "පැය", minutes: "මිනිත්තු", seconds: "තත්පර",
  eventsTitle: "මංගල කාලසටහන",
  galleryTitle: "අපේ සොඳුරු මතකයන්",
  venueTitle: "උත්සව ශාලාව සහ ගමන් මාර්ගය",
  getDirections: "Google Maps හරහා මග පෙන්වීම්",
  shareTitle: "ආරාධනා පත්‍රය බෙදාගන්න",
  copyLink: "ලින්ක් එක කොපි කරන්න",
  copied: "කොපි විය!",
  shareWhatsApp: "WhatsApp හරහා යවන්න",
  rsvpTitle: "ඔබ අප හා එක්වනවාද?",
  rsvpDesc: "ඔබගේ පැමිණීම අපගේ විශේෂ දිනය තවත් අර්ථවත් කරනු ඇත. කරුණාකර පහත පෝරමය පුරවා දැනුම් දෙන්න.",
  fullName: "සම්පූර්ණ නම",
  phone: "දුරකථන අංකය (වෛකල්පිතයි)",
  attendingQ: "ඔබ මංගල උත්සවයට සහභාගී වනවාද?",
  yesAttend: "ඔව්, මම පැමිණෙනවා",
  noAttend: "කණගාටුයි, පැමිණීමට නොහැක",
  guestsCount: "සහභාගී වන පුද්ගලයින් ගණන",
  message: "යුවළට සුබ පැතුම් පණිවිඩයක් (වෛකල්පිතයි)",
  submitRsvp: "තහවුරු කරන්න (Submit)",
  successMsg: "ඔබගේ ප්‍රතිචාරයට බොහොම ස්තූතියි! ඔබව පිළිගැනීමට අපි ආදරයෙන් බලා සිටිමු.",
  declineMsg: "දැනුම් දීමට ස්තූතියි. ඔබ නැති අඩුව අපට දැනෙනු ඇත!",
  footerMsg: "ආදරය හා ආශිර්වාදය සමඟින්",
  adminBtn: "පාලන පුවරුව",
  events: [
    { time: "පෙ.ව. 08:15", title: "අමුත්තන් පිළිගැනීම", desc: "පොල්තෙල් පහන දැල්වීම සහ සුහද පිළිගැනීම" },
    { time: "පෙ.ව. 08:42", title: "පෝරුවේ චාරිත්‍ර", desc: "උඩරට සම්ප්‍රදායික ආශිර්වාද හා චාරිත්‍ර" },
    { time: "පෙ.ව. 09:45", title: "ලියාපදිංචිය සහ කිරිබත් මේසය", desc: "විවාහය ලියාපදිංචි කිරීම" },
    { time: "පෙ.ව. 10:30", title: "ඡායාරූප ගැනීම", desc: "පවුලේ අය සහ මිතුරන් සමඟ" },
    { time: "පෙ.ව. 11:30", title: "දිවා භෝජන සංග්‍රහය", desc: "ප්‍රධාන භෝජන සංග්‍රහය සහ විනෝදාස්වාදය" },
    { time: "ප.ව. 04:00", title: "පිටත්වීම", desc: "අලුත් ගමනක් ආරම්භ කිරීම" }
  ]
};

const INITIAL_RSVPS = [
  { id: '1', name: 'කසුන් සිල්වා', phone: '077 123 4567', attending: true, count: 2, message: 'සුබ මංගලම්! සදාකාලික සතුට ප්‍රාර්ථනා කරමි.', date: '2026-10-01' },
  { id: '2', name: 'අමායා ප්‍රනාන්දු', phone: '071 987 6543', attending: true, count: 4, message: 'පෝරුවේ චාරිත්‍ර බලන්න ගොඩක් ආසාවෙන් ඉන්නවා!', date: '2026-10-03' },
  { id: '3', name: 'දිනේෂ් රාජපක්ෂ', phone: '076 555 8899', attending: false, count: 0, message: 'මම ඒ දවස්වල රට ඉන්නේ. සුබ පැතුම්!', date: '2026-10-05' },
];

const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=800&q=80"
];

// ==========================================
// ATTACHED 3D KANDYAN COUPLE CHARACTER IMAGE
// ==========================================
const KandyanCoupleIllustration = ({ className = "" }) => (
  <div className={`relative flex items-center justify-center select-none ${className}`}>
    <div className="relative p-1.5 rounded-[2rem] bg-gradient-to-tr from-[#3a6b28]/30 via-white to-[#5c8d45]/30 shadow-xl animate-float-slow border border-[#dce8d5]">
      <img
        src="/Gemini_Generated_Image_0f25a812a633e4a8.png"
        alt="මනාල යුවළ සහ ඔවුන්ගේ පවුල"
        className="w-56 sm:w-64 md:w-72 h-auto rounded-[1.7rem] object-cover"
      />
    </div>
  </div>
);

const LotusDivider = ({ className = "" }) => (
  <div className={`flex items-center justify-center gap-3 my-6 ${className}`}>
    <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-r from-transparent to-[#5a7d4a]"></div>
    <svg className="w-6 h-6 text-[#3b6628] animate-pulse" viewBox="0 0 100 100" fill="currentColor">
      <path d="M50 15 C42 35, 30 50, 50 75 C70 50, 58 35, 50 15 Z" />
      <path d="M50 75 C30 70, 15 55, 22 35 C35 45, 42 58, 50 75 Z" opacity="0.75" />
      <path d="M50 75 C70 70, 85 55, 78 35 C65 45, 58 58, 50 75 Z" opacity="0.75" />
    </svg>
    <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-l from-transparent to-[#5a7d4a]"></div>
  </div>
);

const FallingPetals = () => (
  <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
    {[...Array(14)].map((_, i) => (
      <div
        key={i}
        className="absolute animate-petal-fall opacity-75"
        style={{
          left: `${(i * 7.5) % 100}%`,
          animationDuration: `${7 + (i % 6) * 2}s`,
          animationDelay: `${i * 0.7}s`,
          top: '-24px'
        }}
      >
        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#6b8e58]/60" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C9 6 6 9 6 14C6 18 9 22 12 22C15 22 18 18 18 14C18 9 15 6 12 2Z" />
        </svg>
      </div>
    ))}
  </div>
);

// ==========================================
// MAIN APPLICATION
// ==========================================
export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [rsvps, setRsvps] = useState(INITIAL_RSVPS);
  const [showAdmin, setShowAdmin] = useState(false);
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [adminError, setAdminError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    attending: 'yes',
    count: 1,
    message: ''
  });
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
  const [rsvpStatus, setRsvpStatus] = useState(null);

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    let isActive = true;
    let minimumDelayTimer: number | undefined;
    let completionTimer: number | undefined;
    const loadingStartedAt = Date.now();
    const loadingIllustration = new Image();
    loadingIllustration.src = '/wedding-loading-couple.png';

    const progressTimer = window.setInterval(() => {
      const elapsed = Date.now() - loadingStartedAt;
      setLoadingProgress(Math.min(90, Math.floor((elapsed / 1400) * 90)));
    }, 40);

    const illustrationReady = loadingIllustration.decode().catch(error => {
      console.error('Unable to load the wedding loading illustration.', error);
    });
    const minimumDisplayTime = new Promise(resolve => {
      minimumDelayTimer = window.setTimeout(resolve, 1200);
    });

    Promise.all([document.fonts.ready, illustrationReady, minimumDisplayTime]).then(() => {
      if (!isActive) return;
      window.clearInterval(progressTimer);
      setLoadingProgress(100);
      completionTimer = window.setTimeout(() => {
        if (isActive) setIsPageLoading(false);
      }, 350);
    });

    return () => {
      isActive = false;
      window.clearInterval(progressTimer);
      if (minimumDelayTimer !== undefined) window.clearTimeout(minimumDelayTimer);
      if (completionTimer !== undefined) window.clearTimeout(completionTimer);
    };
  }, []);

  useEffect(() => {
    const targetDate = new Date("2027-02-13T08:42:00+05:30").getTime();
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;
      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleRsvpSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    const isAttending = formData.attending === 'yes';
    const newEntry = {
      id: Date.now().toString(),
      name: formData.name.trim(),
      phone: formData.phone.trim() || 'ලබා දී නැත',
      attending: isAttending,
      count: isAttending ? Number(formData.count) : 0,
      message: formData.message.trim(),
      date: new Date().toISOString().split('T')[0]
    };
    setRsvps([newEntry, ...rsvps]);
    setRsvpStatus(isAttending ? 'yes' : 'no');
    setRsvpSubmitted(true);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleWhatsAppShare = () => {
    const shareText = `${TEXT.groomName} & ${TEXT.brideName} ගේ මංගල උත්සවයට ඔබට ආදරයෙන් ආරාධනා! ❤️\nඅපගේ ඩිජිටල් ආරාධනා පත්‍රය බලා ඔබගේ පැමිණීම තහවුරු කරන්න:\n${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank');
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminPassword === '1234') {
      setIsAdminAuth(true);
      setAdminError('');
    } else {
      setAdminError('මුරපදය වැරදියි.');
    }
  };

  const handleExportCSV = () => {
    const headers = ['නම', 'දුරකථන අංකය', 'පැමිණීම', 'පුද්ගලයින් ගණන', 'සුබ පැතුම', 'දිනය'];
    const rows = rsvps.map(r => [
      `"${r.name}"`, `"${r.phone}"`, r.attending ? 'ඔව්' : 'නැත', r.count, `"${r.message}"`, r.date
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "wedding_rsvp_list.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDeleteRsvp = (id) => setRsvps(rsvps.filter(r => r.id !== id));

  const stats = useMemo(() => {
    const totalResponses = rsvps.length;
    const attendingResponses = rsvps.filter(r => r.attending).length;
    const declinedResponses = rsvps.filter(r => !r.attending).length;
    const totalGuests = rsvps.reduce((sum, r) => sum + (r.attending ? r.count : 0), 0);
    return { totalResponses, attendingResponses, declinedResponses, totalGuests };
  }, [rsvps]);

  const filteredRsvps = useMemo(() => {
    return rsvps.filter(r => {
      const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) || r.phone.includes(searchQuery);
      const matchesFilter = filterStatus === 'all' || (filterStatus === 'yes' && r.attending) || (filterStatus === 'no' && !r.attending);
      return matchesSearch && matchesFilter;
    });
  }, [rsvps, searchQuery, filterStatus]);

  const pieData = [
    { name: 'පැමිණෙනවා', value: stats.attendingResponses, color: '#059669' },
    { name: 'නොපැමිණේ', value: stats.declinedResponses, color: '#E11D48' }
  ];
  const attendingPercent = stats.totalResponses
    ? (stats.attendingResponses / stats.totalResponses) * 100
    : 0;

  // ==========================================
  // RENDER: BOTANICAL WHITE & GREEN INVITATION
  // ==========================================
  return (
    <div
      className="min-h-screen bg-[#FFFFFF] text-stone-800 relative overflow-x-hidden"
      style={{ fontFamily: 'var(--font-sinhala-body)' }}
      aria-busy={isPageLoading}
    >
      {isPageLoading && (
        <div className="page-loader" role="status" aria-live="polite">
          <div className="page-loader-content">
            <div className="loader-illustration">
              <img src="/wedding-loading-couple.png" alt="" />
            </div>
            <p className="page-loader-title">මංගල ආරාධනය</p>
            <p className="page-loader-caption">{loadingProgress === 100 ? 'සූදානම්!' : 'සූදානම් වෙමින්...'}</p>
            <div
              className="loader-progress"
              role="progressbar"
              aria-label="පිටුව පූරණය"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={loadingProgress}
            >
              <div className="loader-progress-fill" style={{ width: `${loadingProgress}%` }} />
            </div>
            <p className="loader-progress-label" aria-hidden="true">{loadingProgress}%</p>
            <div className="loader-spinner" aria-hidden="true" />
          </div>
          <span className="sr-only">පිටුව පූරණය වෙමින් පවතී</span>
        </div>
      )}

      {/* Inline Motion Keyframes */}
      <style>{`
        @keyframes petalFall {
          0% { transform: translateY(-20px) rotate(0deg) translateX(0px); opacity: 0; }
          15% { opacity: 0.85; }
          85% { opacity: 0.85; }
          100% { transform: translateY(105vh) rotate(360deg) translateX(45px); opacity: 0; }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes swayLeft {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(3px); }
        }
        @keyframes swayRight {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-petal-fall { animation: petalFall linear infinite; }
        .animate-float-slow { animation: floatSlow 4.5s ease-in-out infinite; }
        .animate-sway-left { animation: swayLeft 6s ease-in-out infinite; }
        .animate-sway-right { animation: swayRight 6s ease-in-out infinite; }
        .animate-fade-up { animation: fadeUp 0.9s ease-out forwards; }
      `}</style>

      {/* Falling Soft Green Leaves */}
      <FallingPetals />

      {isOpened && (
        <div className="fixed inset-0 z-[5] overflow-hidden pointer-events-none" aria-hidden="true">
          <img
            src="/wedding-family-background.png"
            alt=""
            className="w-full h-full object-contain opacity-20"
          />
        </div>
      )}

      {/* WELCOME / OPENING SCREEN (Clean White Card with Botanical Border) */}
      {!isOpened && (
        <div className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-white">
          <img
            src="/welcome-floral-frame.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover sm:object-contain"
          />
          <div className="relative z-10 flex-1 flex items-center justify-center p-5 text-center">
            <div className="max-w-lg w-full py-4 animate-fade-up">
              <p className="text-stone-600 italic text-sm sm:text-base mb-1">
                අපගේ දෙමාපියන් සමඟින්
              </p>
              <h1
                className="text-3xl sm:text-5xl font-bold text-[#2F5D1E] leading-[1.45] mb-3"
                style={{ fontFamily: 'var(--font-sinhala-display)', wordSpacing: '0.15em' }}
              >
                {TEXT.groomName}
                <span className="text-[#4d7a36] text-3xl sm:text-4xl block my-0.5">&amp;</span>
                {TEXT.brideName}
              </h1>
              <p className="text-stone-700 text-xs sm:text-sm font-semibold tracking-wide my-4">
                {TEXT.welcomeSub}
              </p>
              <button
                onClick={() => setIsOpened(true)}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#2F5D1E] text-white font-bold rounded-full shadow-lg hover:bg-[#234716] transition-all transform hover:scale-105 active:scale-95"
              >
                <Sparkles className="w-4 h-4" />
                {TEXT.openBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAIN INVITATION CONTENT */}
      <main className={`relative z-20 transition-all duration-1000 ${isOpened ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        {/* Hero Section matching the attached invitation card layout */}
        <section className="max-w-4xl mx-auto px-6 pt-2 pb-16 text-center animate-fade-up">
          <p className="text-stone-600 italic text-base sm:text-lg mb-2">
            අපගේ දෙමාපියන් සමඟින්
          </p>
          <h1
            className="text-4xl sm:text-6xl font-bold text-[#2F5D1E] leading-tight"
            style={{ fontFamily: 'var(--font-sinhala-display)' }}
          >
            {TEXT.groomName}
            <span className="inline-block mx-3 text-[#4d7a36] text-3xl sm:text-5xl">&amp;</span>
            {TEXT.brideName}
          </h1>

          <p className="text-xs sm:text-sm font-bold tracking-wider text-stone-800 uppercase mt-5 mb-2">
            {TEXT.title}
          </p>
          <div className="w-48 h-[1.5px] bg-stone-800 mx-auto my-4"></div>
          <p className="text-xs sm:text-sm font-semibold text-stone-700 max-w-md mx-auto leading-relaxed mb-10">
            {TEXT.welcomeSub}
          </p>

          {/* Side-by-Side Card Layout: Character on Left, Date & Venue on Right */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-3xl mx-auto">
            <div className="flex justify-center">
              <KandyanCoupleIllustration />
            </div>

            <div className="text-center flex flex-col items-center justify-center space-y-2">
              <p className="text-sm sm:text-base font-bold tracking-widest text-stone-800">
                පෙබරවාරි
              </p>
              <div className="flex items-center justify-center gap-3 sm:gap-4 w-full max-w-xs">
                <div className="border-t border-b border-stone-800 py-1.5 px-2 text-xs sm:text-sm font-semibold text-stone-700">
                  සෙනසුරාදා
                </div>
                <div className="text-5xl sm:text-6xl font-bold text-stone-900 leading-none" style={{ fontFamily: 'var(--font-sinhala-display)' }}>
                  13
                </div>
                <div className="border-t border-b border-stone-800 py-1.5 px-2 text-[11px] sm:text-xs font-semibold text-stone-700 leading-tight">
                  පෙ.ව. 08:42<br />සිට
                </div>
              </div>
              <p className="text-sm sm:text-base font-bold tracking-widest text-stone-800 pt-1">
                2027
              </p>

              <p className="text-lg font-bold text-[#2F5D1E] pt-3">@</p>
              <p className="text-base sm:text-lg font-bold text-stone-900 leading-snug">
                {TEXT.venueName}
              </p>
              <p className="text-xs sm:text-sm text-stone-600">
                {TEXT.venueAddress}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[#2F5D1E] pt-3">
                ( පෝරුවේ චාරිත්‍ර {TEXT.timeCeremony} )
              </p>
            </div>
          </div>
        </section>

        {/* Live Countdown Section */}
        <section className="py-10 px-4 max-w-4xl mx-auto">
          <div className="bg-[#f6faf4] rounded-3xl shadow-sm border border-[#d6e4ce] p-8 text-center">
            <h2 className="text-sm sm:text-base text-[#2F5D1E] font-bold mb-6">{TEXT.countdownTitle}</h2>
            <div className="grid grid-cols-4 gap-3 sm:gap-6">
              {[
                { val: timeLeft.days, label: TEXT.days },
                { val: timeLeft.hours, label: TEXT.hours },
                { val: timeLeft.minutes, label: TEXT.minutes },
                { val: timeLeft.seconds, label: TEXT.seconds }
              ].map((item, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-3 sm:p-5 border border-[#dce8d5] shadow-sm transform hover:scale-105 transition">
                  <div
                    key={`${item.label}-${item.val}`}
                    className="animate-countdown-flip text-2xl sm:text-4xl font-bold text-[#2F5D1E]"
                  >
                    {String(item.val).padStart(2, '0')}
                  </div>
                  <div className="text-[11px] sm:text-xs text-stone-500 mt-1 font-medium">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Wedding Event Timeline */}
        <section className="py-14 px-6 max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2F5D1E]" style={{ fontFamily: 'var(--font-sinhala-display)' }}>
              {TEXT.eventsTitle}
            </h2>
            <LotusDivider />
          </div>
          <div className="relative border-l-2 border-[#a3c293] ml-4 sm:ml-10 space-y-6 pl-7">
            {TEXT.events.map((ev, idx) => (
              <div key={idx} className="relative bg-white p-5 rounded-2xl shadow-sm border border-[#dce8d5] hover:shadow-md hover:translate-x-1 transition duration-300">
                <span className="absolute -left-[37px] top-6 w-4 h-4 rounded-full bg-[#3b6628] border-4 border-white shadow"></span>
                <span className="text-xs font-bold text-[#3b6628] flex items-center gap-1.5 mb-1">
                  <Clock className="w-3.5 h-3.5" /> {ev.time}
                </span>
                <h3 className="text-lg font-bold text-stone-800">{ev.title}</h3>
                <p className="text-sm text-stone-500 mt-0.5">{ev.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Photo Gallery */}
        <section className="py-14 px-6 max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2F5D1E]" style={{ fontFamily: 'var(--font-sinhala-display)' }}>
              {TEXT.galleryTitle}
            </h2>
            <LotusDivider />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {GALLERY_IMAGES.map((src, idx) => (
              <button
                key={idx}
                onClick={() => setLightboxIdx(idx)}
                className="overflow-hidden rounded-2xl shadow-sm border border-[#dce8d5] group aspect-[3/4] relative focus:outline-none"
              >
                <img
                  src={src}
                  alt={`ඡායාරූපය ${idx + 1}`}
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                />
              </button>
            ))}
          </div>
        </section>

        {/* Venue & Directions */}
        <section className="py-10 px-6 max-w-4xl mx-auto text-center">
          <div className="bg-[#f6faf4] rounded-3xl p-8 shadow-sm border border-[#dce8d5]">
            <MapPin className="w-10 h-10 text-[#2F5D1E] mx-auto mb-3 animate-bounce" style={{ animationDuration: '3s' }} />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#2F5D1E] mb-2" style={{ fontFamily: 'var(--font-sinhala-display)' }}>
              {TEXT.venueTitle}
            </h2>
            <p className="font-bold text-stone-800">{TEXT.venueName}</p>
            <p className="text-stone-500 text-sm mb-2">{TEXT.venueAddress}</p>
            <p className="text-xs text-[#2F5D1E] mb-6 font-medium">ඇඳුම් විලාසිතාව: {TEXT.dressCode}</p>
            <a
              href="https://maps.google.com/?q=Shangri-La+Colombo"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#2F5D1E] text-white rounded-full text-sm font-semibold hover:bg-[#234716] transition shadow-md"
            >
              <ExternalLink className="w-4 h-4" /> {TEXT.getDirections}
            </a>
          </div>
        </section>

        {/* RSVP FORM (Single Clean Submit Button) */}
        <section id="rsvp" className="py-16 px-6 max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl shadow-lg border border-[#d6e4ce] p-8 sm:p-10">
            <div className="text-center mb-8">
              <Heart className="w-9 h-9 text-[#3b6628] mx-auto mb-2 animate-pulse" />
              <h2 className="text-3xl sm:text-4xl font-bold text-[#2F5D1E]" style={{ fontFamily: 'var(--font-sinhala-display)' }}>
                {TEXT.rsvpTitle}
              </h2>
              <p className="text-sm text-stone-500 mt-2">{TEXT.rsvpDesc}</p>
            </div>

            {rsvpSubmitted ? (
              <div className="text-center py-8 space-y-4 animate-fade-up">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto ${rsvpStatus === 'yes' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-600'}`}>
                  {rsvpStatus === 'yes' ? <CheckCircle className="w-10 h-10" /> : <XCircle className="w-10 h-10" />}
                </div>
                <h3 className="text-xl font-bold text-[#2F5D1E]">
                  {rsvpStatus === 'yes' ? TEXT.successMsg : TEXT.declineMsg}
                </h3>
              </div>
            ) : (
              <form onSubmit={handleRsvpSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1.5">{TEXT.fullName} *</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#dce8d5] focus:outline-none focus:ring-2 focus:ring-[#5a7d4a] bg-[#fafcf9]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1.5">{TEXT.phone}</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#dce8d5] focus:outline-none focus:ring-2 focus:ring-[#5a7d4a] bg-[#fafcf9]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-2">{TEXT.attendingQ} *</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, attending: 'yes' })}
                      className={`p-3 rounded-xl border text-sm font-medium transition ${formData.attending === 'yes' ? 'bg-[#2F5D1E] text-white border-[#2F5D1E] shadow' : 'bg-[#fafcf9] text-stone-700 border-[#dce8d5] hover:border-[#5a7d4a]'}`}
                    >
                      {TEXT.yesAttend}
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, attending: 'no' })}
                      className={`p-3 rounded-xl border text-sm font-medium transition ${formData.attending === 'no' ? 'bg-rose-500 text-white border-rose-500 shadow' : 'bg-[#fafcf9] text-stone-700 border-[#dce8d5] hover:border-rose-400'}`}
                    >
                      {TEXT.noAttend}
                    </button>
                  </div>
                </div>

                {formData.attending === 'yes' && (
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5">{TEXT.guestsCount}</label>
                    <select
                      value={formData.count}
                      onChange={e => setFormData({ ...formData, count: Number(e.target.value) })}
                      className="w-full px-4 py-3 rounded-xl border border-[#dce8d5] focus:outline-none focus:ring-2 focus:ring-[#5a7d4a] bg-[#fafcf9]"
                    >
                      {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n} දෙනෙක්</option>)}
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1.5">{TEXT.message}</label>
                  <textarea
                    rows="3"
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#dce8d5] focus:outline-none focus:ring-2 focus:ring-[#5a7d4a] bg-[#fafcf9]"
                  ></textarea>
                </div>

                {/* Single Clean Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 bg-[#2F5D1E] text-white rounded-xl font-bold text-base shadow-lg hover:bg-[#234716] transition transform hover:scale-[1.01] active:scale-[0.99]"
                >
                  {TEXT.submitRsvp}
                </button>
              </form>
            )}
          </div>
        </section>

        {/* Clean Botanical Footer */}
        <footer className="bg-white text-center pt-6">
          <div className="px-6 pb-4">
            <p className="text-2xl font-bold text-[#2F5D1E] mb-1" style={{ fontFamily: 'var(--font-sinhala-display)' }}>
              {TEXT.groomName} &amp; {TEXT.brideName}
            </p>
            <p className="text-xs text-stone-500 mb-4">{TEXT.footerMsg}</p>
            <button
              onClick={() => setShowAdmin(true)}
              className="inline-flex items-center gap-1.5 text-xs text-[#2F5D1E] bg-[#f6faf4] hover:bg-[#eaf2e6] border border-[#dce8d5] px-4 py-1.5 rounded-full transition shadow-sm"
            >
              <Lock className="w-3 h-3" /> {TEXT.adminBtn}
            </button>
          </div>
        </footer>
      </main>

      {showAdmin && (
        <div
          className="fixed inset-0 z-[60] bg-stone-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setShowAdmin(false)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-title"
            className="relative w-full max-w-6xl max-h-[94vh] overflow-y-auto rounded-3xl bg-[#f7faf5] shadow-2xl"
            style={{ fontFamily: 'var(--font-sinhala-admin)' }}
            onClick={event => event.stopPropagation()}
          >
            {!isAdminAuth ? (
              <div className="min-h-[420px] flex items-center justify-center p-6">
                <button
                  type="button"
                  onClick={() => setShowAdmin(false)}
                  aria-label="වසන්න"
                  className="absolute right-4 top-4 rounded-full p-2 text-stone-500 hover:bg-stone-100"
                >
                  <X className="h-5 w-5" />
                </button>
                <form onSubmit={handleAdminLogin} className="w-full max-w-sm rounded-3xl border border-[#dce8d5] bg-white p-8 text-center shadow-sm">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf4e9] text-[#2F5D1E]">
                    <Lock className="h-7 w-7" />
                  </div>
                  <h2 id="admin-title" className="text-2xl font-bold text-[#2F5D1E]">පාලන පුවරුව</h2>
                  <p className="mt-2 text-sm text-stone-500">ඉදිරියට යාමට මුරපදය ඇතුළත් කරන්න.</p>
                  <input
                    type="password"
                    value={adminPassword}
                    onChange={event => setAdminPassword(event.target.value)}
                    placeholder="මුරපදය"
                    aria-label="මුරපදය"
                    autoComplete="current-password"
                    className="mt-6 w-full rounded-xl border border-[#dce8d5] bg-[#fafcf9] px-4 py-3 outline-none focus:ring-2 focus:ring-[#5a7d4a]"
                  />
                  {adminError && <p role="alert" className="mt-3 text-sm text-rose-600">{adminError}</p>}
                  <button type="submit" className="mt-5 w-full rounded-xl bg-[#2F5D1E] py-3 font-bold text-white transition hover:bg-[#234716]">
                    ඇතුළු වන්න
                  </button>
                </form>
              </div>
            ) : (
              <div>
                <header className="flex flex-col gap-4 border-b border-[#e1eadc] bg-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#66845a]">Wedding RSVP</p>
                    <h2 id="admin-title" className="mt-1 text-2xl font-bold text-[#2F5D1E] sm:text-3xl">පාලන පුවරුව</h2>
                    <p className="mt-1 text-sm text-stone-500">අමුත්තන්ගේ ප්‍රතිචාර සහ පැමිණීමේ තොරතුරු</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleExportCSV}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#dce8d5] bg-white px-4 py-2.5 text-sm font-semibold text-[#2F5D1E] hover:bg-[#f4f8f1]"
                    >
                      <Download className="h-4 w-4" /> CSV බාගන්න
                    </button>
                    <button
                      type="button"
                      onClick={() => { setIsAdminAuth(false); setAdminPassword(''); setShowAdmin(false); }}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#2F5D1E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#234716]"
                    >
                      <Lock className="h-4 w-4" /> පිටවන්න
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAdmin(false)}
                      aria-label="වසන්න"
                      className="rounded-xl border border-[#dce8d5] p-2.5 text-stone-500 hover:bg-stone-50"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                </header>

                <div className="space-y-6 p-5 sm:p-8">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {[
                      { label: 'මුළු ප්‍රතිචාර', value: stats.totalResponses, tone: 'text-[#2F5D1E]', icon: <Share2 className="h-5 w-5" /> },
                      { label: 'පැමිණෙන අමුත්තන්', value: stats.attendingResponses, tone: 'text-emerald-700', icon: <CheckCircle className="h-5 w-5" /> },
                      { label: 'පැමිණෙන පුද්ගලයින්', value: stats.totalGuests, tone: 'text-sky-700', icon: <Heart className="h-5 w-5" /> },
                      { label: 'පැමිණිය නොහැකි', value: stats.declinedResponses, tone: 'text-rose-600', icon: <XCircle className="h-5 w-5" /> }
                    ].map(card => (
                      <div key={card.label} className="rounded-2xl border border-[#e1eadc] bg-white p-5 shadow-sm">
                        <div className={`mb-3 inline-flex rounded-xl bg-[#f4f8f1] p-2.5 ${card.tone}`}>{card.icon}</div>
                        <p className="text-sm text-stone-500">{card.label}</p>
                        <p className={`mt-1 text-3xl font-bold ${card.tone}`}>{card.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)]">
                    <section className="rounded-2xl border border-[#e1eadc] bg-white p-5 shadow-sm sm:p-6">
                      <h3 className="font-bold text-stone-800">ප්‍රතිචාර සාරාංශය</h3>
                      <div className="mt-4 flex h-56 items-center justify-center">
                        {stats.totalResponses > 0 ? (
                          <div
                            className="flex h-48 w-48 items-center justify-center rounded-full"
                            style={{ background: `conic-gradient(#059669 0% ${attendingPercent}%, #E11D48 ${attendingPercent}% 100%)` }}
                            role="img"
                            aria-label={`පැමිණෙනවා ${stats.attendingResponses}, නොපැමිණේ ${stats.declinedResponses}`}
                          >
                            <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white">
                              <span className="text-3xl font-bold text-[#2F5D1E]">{stats.totalResponses}</span>
                              <span className="text-xs text-stone-500">ප්‍රතිචාර</span>
                            </div>
                          </div>
                        ) : (
                          <div className="flex h-full items-center justify-center text-sm text-stone-400">තවම ප්‍රතිචාර නැත</div>
                        )}
                      </div>
                      <div className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-stone-600">
                        {pieData.map(entry => (
                          <span key={entry.name} className="inline-flex items-center gap-2">
                            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
                            {entry.name}: {entry.value}
                          </span>
                        ))}
                      </div>
                    </section>

                    <section className="min-w-0 rounded-2xl border border-[#e1eadc] bg-white p-5 shadow-sm sm:p-6">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <h3 className="font-bold text-stone-800">අමුත්තන්ගේ ලැයිස්තුව</h3>
                          <p className="mt-1 text-sm text-stone-500">පෙන්වන්නේ {filteredRsvps.length} / {rsvps.length}</p>
                        </div>
                        <label className="relative block w-full sm:max-w-xs">
                          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                          <input
                            type="search"
                            value={searchQuery}
                            onChange={event => setSearchQuery(event.target.value)}
                            placeholder="නම හෝ දුරකථන අංකය සොයන්න"
                            aria-label="අමුත්තන් සොයන්න"
                            className="w-full rounded-xl border border-[#dce8d5] py-2.5 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-[#5a7d4a]"
                          />
                        </label>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {[
                          { value: 'all', label: 'සියල්ල' },
                          { value: 'yes', label: 'පැමිණෙනවා' },
                          { value: 'no', label: 'පැමිණෙන්නේ නැහැ' }
                        ].map(option => (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => setFilterStatus(option.value)}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${filterStatus === option.value ? 'bg-[#2F5D1E] text-white' : 'bg-[#f1f5ee] text-stone-600 hover:bg-[#e6eee1]'}`}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>

                      <div className="mt-4 max-h-[430px] space-y-3 overflow-y-auto pr-1">
                        {filteredRsvps.length === 0 ? (
                          <div className="rounded-xl border border-dashed border-[#dce8d5] px-4 py-10 text-center text-sm text-stone-400">
                            ගැළපෙන ප්‍රතිචාර හමු නොවීය.
                          </div>
                        ) : filteredRsvps.map(rsvp => (
                          <article key={rsvp.id} className="rounded-xl border border-[#e8eee4] bg-[#fcfdfb] p-4">
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <h4 className="font-bold text-stone-800">{rsvp.name}</h4>
                                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${rsvp.attending ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                                    {rsvp.attending ? 'පැමිණෙනවා' : 'පැමිණෙන්නේ නැහැ'}
                                  </span>
                                </div>
                                <p className="mt-1 text-sm text-stone-500">{rsvp.phone} · {rsvp.date}</p>
                                {rsvp.attending && <p className="mt-1 text-sm text-stone-600">අමුත්තන්: {rsvp.count}</p>}
                                {rsvp.message && <p className="mt-2 break-words text-sm text-stone-600">“{rsvp.message}”</p>}
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  if (window.confirm(`${rsvp.name} ගේ ප්‍රතිචාරය ඉවත් කරන්නද?`)) handleDeleteRsvp(rsvp.id);
                                }}
                                aria-label={`${rsvp.name} ගේ ප්‍රතිචාරය ඉවත් කරන්න`}
                                className="self-end rounded-lg p-2 text-rose-500 transition hover:bg-rose-50 sm:self-start"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </article>
                        ))}
                      </div>
                    </section>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxIdx !== null && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <button onClick={() => setLightboxIdx(null)} className="absolute top-5 right-5 text-white p-2 bg-white/20 rounded-full">
            <X className="w-6 h-6" />
          </button>
          <img src={GALLERY_IMAGES[lightboxIdx]} alt="ඡායාරූපය" className="max-h-[85vh] max-w-full rounded-2xl shadow-2xl border-4 border-white" />
        </div>
      )}
    </div>
  );
}