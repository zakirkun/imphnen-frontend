import { useState } from 'react';
import { FaTwitter, FaSearch, FaUserCircle, FaCog, FaSignOutAlt, FaHashtag, FaHeart, FaRegComment, FaShareAlt, FaFire, FaImage, FaLink, FaSmile, FaCheckCircle } from 'react-icons/fa';
import { FaThreads } from 'react-icons/fa6';
import URLPreviewCard from '../components/URLPreviewCard';
import { detectUrlsInText, isValidUrl } from '../utils/urlPreview';

const dummyProfile = {
  name: 'Muhammad Zakir Ramadhan',
  username: '@zakir',
  avatar: '',
  bio: 'AI yapping Profesional',
  coverPhoto: './src/assets/auth-bg.jpg',
  isVerified: true,
};

const dummyMenu = [
  { icon: <FaCog />, label: 'Pengaturan', link: '#' },
  { icon: <FaUserCircle />, label: 'Profil Saya', link: '/profile' },
  { icon: <FaFire />, label: 'Trending', link: '#' },
  { icon: <FaSignOutAlt />, label: 'Keluar', link: '#' },
];

const dummyThreads = [
  {
    id: 1,
    user: { name: 'Jane Smith', avatar: '', username: '@janesmith' },
    time: '2m',
    content: 'Check out my new project! #react #webdev',
    image: '',
    linkPreview: 'https://react.dev',
    views: 120,
    likes: 10,
    comments: 2,
    hashtags: ['#react', '#webdev'],
  },
  {
    id: 2,
    user: { name: 'Alex', avatar: '', username: '@alex99' },
    time: '10m',
    content: 'No image, but here is a cool link!',
    image: '',
    linkPreview: 'https://github.com',
    views: 80,
    likes: 5,
    comments: 1,
    hashtags: ['#opensource'],
  },
  {
    id: 3,
    user: { name: 'John Doe', avatar: '', username: '@johndoe' },
    time: '2m',
    content: 'Check out my new project! #react #webdev',
    image: '',
    linkPreview: 'https://react.dev', 
    views: 120,
    likes: 10,
    comments: 2,
    hashtags: ['#react', '#webdev'],
  },
  {
    id: 4,
    user: { name: 'John Doe', avatar: '', username: '@johndoe' },
    time: '2m',
    content: 'Check out my new project! #react #webdev',
    image: '',
    linkPreview: 'https://react.dev',
    views: 120,
    likes: 10,
    comments: 2,
    hashtags: ['#react', '#webdev'],
  }
];

const trendingTopics = [
  'ReactJS',
  'OpenAI',
  'TailwindCSS',
  'Web3',
  'Next.js',
  'TypeScript',
  'AI Tools',
  'Frontend',
  'Node.js',
  'UI/UX',
];

const suggestUsers = [
  { name: 'Alice', username: '@alice', avatar: '' },
  { name: 'Bob', username: '@bob', avatar: '' },
  { name: 'Charlie', username: '@charlie', avatar: '' },
  { name: 'Diana', username: '@diana', avatar: '' },
  { name: 'Eve', username: '@eve', avatar: '' },
];

function Navbar() {
  const [dropdown, setDropdown] = useState(false);
  return (
    <nav className="w-full sticky top-0 left-0 z-30 bg-white/90 backdrop-blur border-b border-gray-200 shadow-sm">
      <div className="flex items-center justify-between px-4 sm:px-8 py-3">
        <div className="flex items-center gap-2 sm:gap-3">
          <FaThreads className="text-blue-500 text-2xl" />
          <span className="font-bold text-xl text-gray-800 tracking-tight">Imphnen</span>
        </div>
        <div className="flex-1 flex justify-center max-w-lg mx-2">
          <div className="relative w-full">
            <input type="text" placeholder="Cari thread, user, hashtag..." className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 bg-white/95 text-gray-800 shadow-sm transition" />
            <FaSearch className="absolute left-3 top-3 -translate-y-1/2 text-gray-400" />
          </div>
        </div>
        <div className="relative ml-2">
          <button onClick={() => setDropdown(v => !v)} className="flex items-center gap-2 focus:outline-none">
            <FaUserCircle className="text-3xl text-gray-600" />
          </button>
          {dropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg py-2 z-40 border border-gray-100 animate-fade-in">
              <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg">Profile</a>
              <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg">Settings</a>
              <a href="#" className="block px-4 py-2 text-red-600 hover:bg-blue-50 rounded-lg">Logout</a>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

function ProfileCard() {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
      {/* Cover Photo Background */}
      <div 
        className="relative h-24 bg-gradient-to-r from-blue-500 to-purple-600"
        style={{
          backgroundImage: `url(${dummyProfile.coverPhoto})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
      </div>
      
      {/* Profile Content */}
      <div className="relative px-6 pb-6 pt-4">
        {/* Avatar positioned over cover photo */}
        <div className="flex justify-center -mt-8 mb-3">
          <div className="relative">
            <FaUserCircle className="text-6xl text-blue-400 bg-white rounded-full border-4 border-white shadow-lg" />
          </div>
        </div>
        
        {/* User Info */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <div className="font-bold text-lg text-gray-800">{dummyProfile.name}</div>
            {dummyProfile.isVerified && (
              <FaCheckCircle className="text-blue-500 text-lg" title="Akun Terverifikasi" />
            )}
          </div>
          <div className="text-blue-500 text-sm">{dummyProfile.username}</div>
          <div className="text-gray-500 text-xs mt-2">{dummyProfile.bio}</div>
        </div>
      </div>
    </div>
  );
}

function MenuCard() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 mt-4 border border-gray-100">
      <ul className="space-y-2">
        {dummyMenu.map((item, idx) => (
          <li key={idx}>
            <a href={item.link} className="flex items-center gap-3 text-gray-700 hover:text-blue-600 font-medium py-2 px-2 rounded-lg hover:bg-blue-50 transition-all">
              <span className="text-xl">{item.icon}</span> {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ThreadCard({ thread }) {
  // Detect URLs in thread content
  const urlsInContent = detectUrlsInText(thread.content);
  const hasUrlInContent = urlsInContent.length > 0;
  const previewUrl = thread.linkPreview || (hasUrlInContent ? urlsInContent[0] : null);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-100 transition hover:shadow-xl">
      <div className="flex items-center gap-3 mb-2">
        <FaUserCircle className="text-3xl text-blue-400" />
        <div>
          <div className="flex items-center gap-2">
            <div className="font-semibold text-gray-800">{thread.user.name}</div>
            {thread.user.isVerified && (
              <FaCheckCircle className="text-blue-500 text-sm" title="Akun Terverifikasi" />
            )}
          </div>
          <div className="text-xs text-gray-500">{thread.time} • {thread.user.username}</div>
        </div>
      </div>
      
      {/* Thread Image */}
      {thread.image && (
        <img src={thread.image} alt="thread" className="rounded-lg w-full max-h-60 object-cover mb-3" />
      )}
      
      {/* Thread Content */}
      <div className="prose max-w-none text-gray-800 mb-3 text-base leading-relaxed">{thread.content}</div>
      
      {/* URL Preview */}
      {previewUrl && isValidUrl(previewUrl) && (
        <URLPreviewCard url={previewUrl} className="mb-3" />
      )}
      
      {/* Hashtags */}
      <div className="flex flex-wrap gap-2 mb-2">
        {thread.hashtags.map((tag, idx) => (
          <span key={idx} className="text-blue-500 text-xs font-semibold">{tag}</span>
        ))}
      </div>
      
      {/* Thread Actions */}
      <div className="flex items-center gap-6 text-gray-500 text-sm mt-2">
        <span className="flex items-center gap-1"><FaFire /> {thread.views} tayang</span>
        <span className="flex items-center gap-1"><FaHeart /> {thread.likes} suka</span>
        <span className="flex items-center gap-1"><FaRegComment /> {thread.comments} komentar</span>
        <span className="flex items-center gap-1"><FaShareAlt /> Bagikan</span>
      </div>
    </div>
  );
}

function TrendingCard() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 mb-6 border border-gray-100">
      <div className="font-bold text-lg mb-3 flex items-center gap-2"><FaHashtag className="text-blue-500" /> Trending Topics</div>
      <ul className="space-y-1">
        {trendingTopics.map((topic, idx) => (
          <li key={idx} className="text-gray-700 hover:text-blue-600 cursor-pointer">#{topic}</li>
        ))}
      </ul>
    </div>
  );
}

function SuggestUserCard() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 mb-6 border border-gray-100">
      <div className="font-bold text-lg mb-3">Suggested Users</div>
      <ul className="space-y-2">
        {suggestUsers.map((user, idx) => (
          <li key={idx} className="flex items-center gap-3">
            <FaUserCircle className="text-2xl text-blue-400" />
            <div>
              <div className="font-semibold text-gray-800">{user.name}</div>
              <div className="text-xs text-gray-500">{user.username}</div>
            </div>
            <button className="ml-auto px-3 py-1 rounded-full bg-blue-500 text-white text-xs font-semibold hover:bg-blue-600 transition">Follow</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterCard() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 text-center text-xs text-gray-500 border border-gray-100">
      &copy; {new Date().getFullYear()} Kenalin. All rights reserved.
    </div>
  );
}

function CreateThreadForm({ onAddThread }) {
  const [content, setContent] = useState('');
  const [link, setLink] = useState('');
  const [showLinkInput, setShowLinkInput] = useState(false);

  // Auto-detect URLs in content
  const urlsInContent = detectUrlsInText(content);
  const hasUrlInContent = urlsInContent.length > 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    // Extract hashtags from content
    const hashtags = content.match(/#\w+/g) || [];
    
    // Use manual link input or auto-detected URL
    const finalLinkPreview = link || (hasUrlInContent ? urlsInContent[0] : '');
    
    const newThread = {
      id: Date.now(),
      user: { 
        name: dummyProfile.name, 
        avatar: dummyProfile.avatar, 
        username: dummyProfile.username,
        isVerified: dummyProfile.isVerified 
      },
      time: 'sekarang',
      content: content,
      image: '',
      linkPreview: finalLinkPreview,
      views: 0,
      likes: 0,
      comments: 0,
      hashtags: hashtags,
    };

    onAddThread(newThread);
    setContent('');
    setLink('');
    setShowLinkInput(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-100">
      <div className="flex items-start gap-3 mb-4">
        <FaUserCircle className="text-3xl text-blue-400 mt-1" />
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <div className="font-semibold text-gray-800">Apa yang sedang Anda pikirkan?</div>
            {dummyProfile.isVerified && (
              <FaCheckCircle className="text-blue-500 text-sm" title="Akun Terverifikasi" />
            )}
          </div>
        </div>
      </div>
      
      <form onSubmit={handleSubmit}>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Tulis thread Anda di sini... (gunakan #hashtag untuk menambah topik)"
          className="w-full p-4 border border-gray-200 rounded-xl resize-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all"
          rows="4"
        />
        
        {/* Auto-detected URL indicator */}
        {hasUrlInContent && !showLinkInput && (
          <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center gap-2 text-blue-700 text-sm">
              <FaLink className="text-blue-500" />
              <span>URL terdeteksi: <strong>{urlsInContent[0]}</strong></span>
            </div>
            <p className="text-xs text-blue-600 mt-1">Preview akan dibuat otomatis untuk URL ini</p>
          </div>
        )}
        
        {showLinkInput && (
          <div className="mt-3">
            <input
              type="url"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="Masukkan URL (opsional) - atau biarkan kosong untuk menggunakan URL yang terdeteksi"
              className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all"
            />
          </div>
        )}
        
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
              title="Tambah Gambar"
            >
              <FaImage /> Gambar
            </button>
            <button
              type="button"
              onClick={() => setShowLinkInput(!showLinkInput)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                showLinkInput || hasUrlInContent
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
              }`}
              title={hasUrlInContent ? "URL terdeteksi di konten" : "Tambah Link"}
            >
              <FaLink /> {hasUrlInContent ? "URL Terdeteksi" : "Link"}
            </button>
            <button
              type="button"
              className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
              title="Tambah Emoji"
            >
              <FaSmile /> Emoji
            </button>
          </div>
          
          <div className="flex items-center gap-3">
            <span className={`text-sm ${content.length > 280 ? 'text-red-500' : 'text-gray-500'}`}>
              {content.length}/280
            </span>
            <button
              type="submit"
              disabled={!content.trim() || content.length > 280}
              className="px-6 py-2 bg-blue-500 text-white font-semibold rounded-full hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all"
            >
              Post Thread
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

const Timeline = () => {
  const [threads, setThreads] = useState(dummyThreads);

  const handleAddThread = (newThread) => {
    setThreads([newThread, ...threads]);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-white to-gray-100 box-border">
      <Navbar />
      <div className="grid-timeline gap-2 w-full pt-5">
        {/* Left */}
        <div className="sticky-sidebar px-2 hidden lg:flex flex-col gap-4">
          <ProfileCard />
          <MenuCard />
        </div>
        {/* Center */}
        <div className="flex flex-col w-full px-2 col-span-full sm:col-span-1 lg:col-span-1">
          <CreateThreadForm onAddThread={handleAddThread} />
          {threads.map(thread => (
            <ThreadCard key={thread.id} thread={thread} />
          ))}
        </div>
        {/* Right */}
        <div className="sticky-sidebar px-2 hidden lg:flex flex-col gap-4">
          <TrendingCard />
          <SuggestUserCard />
          <FooterCard />
        </div>
      </div>
    </div>
  );
};

export default Timeline; 