import { useState } from 'react';
import { FaTwitter, FaSearch, FaUserCircle, FaCog, FaSignOutAlt, FaHashtag, FaHeart, FaRegComment, FaShareAlt, FaFire, FaImage, FaLink, FaSmile, FaCheckCircle, FaCalendarAlt, FaMapMarkerAlt, FaGlobe } from 'react-icons/fa';
import { FaThreads } from 'react-icons/fa6';
import URLPreviewCard from '../components/URLPreviewCard';
import { detectUrlsInText, isValidUrl } from '../utils/urlPreview';

// Data profile user yang sedang dilihat
const profileData = {
  name: 'Muhammad Zakir Ramadhan',
  username: '@zakir',
  avatar: '',
  bio: 'AI yapping Profesional | Backend Engineer | Passion as Programmer | Hacking Is ART 🚀',
  coverPhoto: './src/assets/auth-bg.jpg',
  isVerified: true,
  location: 'Jakarta, Indonesia',
  website: 'https://github.com/zakir',
  joinDate: 'Bergabung Juni 2021',
  following: 128,
  followers: 23,
  posts: 1337
};

const dummyMenu = [
  { icon: <FaThreads />, label: 'Home', link: '/timeline' },
  { icon: <FaCog />, label: 'Pengaturan', link: '#' },
  { icon: <FaUserCircle />, label: 'Profil Saya', link: '#' },
  { icon: <FaFire />, label: 'Trending', link: '#' },
  { icon: <FaSignOutAlt />, label: 'Keluar', link: '#' },
];

// Thread-thread dari user ini
const userThreads = [
  {
    id: 1,
    user: { 
      name: profileData.name, 
      avatar: profileData.avatar, 
      username: profileData.username,
      isVerified: profileData.isVerified 
    },
    time: '3h',
    content: 'Baru saja selesai mengembangkan fitur URL preview untuk aplikasi threads! 🚀 Sangat excited dengan hasilnya #react #webdev #coding',
    image: 'https://pbs.twimg.com/media/GtJ02H2bMAAZPjN?format=png&name=small',
    linkPreview: 'https://react.dev',
    views: 342,
    likes: 45,
    comments: 12,
    hashtags: ['#react', '#webdev', '#coding'],
  },
  {
    id: 2,
    user: { 
      name: profileData.name, 
      avatar: profileData.avatar, 
      username: profileData.username,
      isVerified: profileData.isVerified 
    },
    time: '1d',
    content: 'Tips untuk developer: Selalu comment code yang kompleks. Future you akan berterima kasih! 💡 #programming #tips',
    image: '',
    linkPreview: '',
    views: 156,
    likes: 23,
    comments: 7,
    hashtags: ['#programming', '#tips'],
  },
  {
    id: 3,
    user: { 
      name: profileData.name, 
      avatar: profileData.avatar, 
      username: profileData.username,
      isVerified: profileData.isVerified 
    },
    time: '2d',
    content: 'Check out this amazing GitHub repository for learning algorithms! Perfect for interview prep 📚',
    image: '',
    linkPreview: 'https://github.com',
    views: 89,
    likes: 18,
    comments: 4,
    hashtags: ['#github', '#algorithms', '#interview'],
  },
  {
    id: 4,
    user: { 
      name: profileData.name, 
      avatar: profileData.avatar, 
      username: profileData.username,
      isVerified: profileData.isVerified 
    },
    time: '3d',
    content: 'AI adalah masa depan! Tapi jangan lupa human touch tetap penting dalam development 🤖👨‍💻 #ai #tech #future',
    image: '',
    linkPreview: '',
    views: 234,
    likes: 67,
    comments: 21,
    hashtags: ['#ai', '#tech', '#future'],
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
          backgroundImage: `url(${profileData.coverPhoto})`,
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
            <div className="font-bold text-lg text-gray-800">{profileData.name}</div>
            {profileData.isVerified && (
              <FaCheckCircle className="text-blue-500 text-lg" title="Akun Terverifikasi" />
            )}
          </div>
          <div className="text-blue-500 text-sm">{profileData.username}</div>
          <div className="text-gray-500 text-xs mt-2">{profileData.bio}</div>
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

function ProfileHeader() {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 mb-6">
      {/* Cover Photo */}
      <div 
        className="relative h-48 bg-gradient-to-r from-blue-500 to-purple-600"
        style={{
          backgroundImage: `url(${profileData.coverPhoto})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
        
        {/* Edit Profile Button */}
        <button className="absolute top-4 right-4 px-4 py-2 bg-white/90 backdrop-blur text-gray-800 rounded-full font-semibold hover:bg-white transition-all">
          Edit Profil
        </button>
      </div>
      
      {/* Profile Content */}
      <div className="relative px-6 pb-6">
        {/* Avatar positioned over cover photo */}
        <div className="flex justify-start -mt-16 mb-4">
          <div className="relative">
            <FaUserCircle className="text-8xl text-blue-400 bg-white rounded-full border-4 border-white shadow-lg" />
          </div>
        </div>
        
        {/* User Info */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <h1 className="font-bold text-2xl text-gray-800">{profileData.name}</h1>
            {profileData.isVerified && (
              <FaCheckCircle className="text-blue-500 text-xl" title="Akun Terverifikasi" />
            )}
          </div>
          <p className="text-gray-600 text-lg mb-3">{profileData.username}</p>
          <p className="text-gray-800 text-base leading-relaxed mb-4">{profileData.bio}</p>
          
          {/* Additional Info */}
          <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
            {profileData.location && (
              <div className="flex items-center gap-1">
                <FaMapMarkerAlt className="text-gray-500" />
                <span>{profileData.location}</span>
              </div>
            )}
            {profileData.website && (
              <div className="flex items-center gap-1">
                <FaGlobe className="text-gray-500" />
                <a href={profileData.website} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                  {profileData.website.replace('https://', '')}
                </a>
              </div>
            )}
            <div className="flex items-center gap-1">
              <FaCalendarAlt className="text-gray-500" />
              <span>{profileData.joinDate}</span>
            </div>
          </div>
          
          {/* Stats */}
          <div className="flex gap-6 text-sm">
            <div>
              <span className="font-bold text-gray-800">{profileData.following}</span>
              <span className="text-gray-600 ml-1">Mengikuti</span>
            </div>
            <div>
              <span className="font-bold text-gray-800">{profileData.followers}</span>
              <span className="text-gray-600 ml-1">Pengikut</span>
            </div>
            <div>
              <span className="font-bold text-gray-800">{profileData.posts}</span>
              <span className="text-gray-600 ml-1">Postingan</span>
            </div>
          </div>
        </div>
      </div>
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
      {previewUrl && isValidUrl(previewUrl) && thread.image === '' && (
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

const Profile = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-white to-gray-100 box-border">
      <Navbar />
      <div className="grid-timeline gap-2 w-full pt-5">
        {/* Left */}
        <div className="sticky-sidebar px-2 hidden lg:flex flex-col gap-4">
          {/* <ProfileCard /> */}
          <MenuCard />
        </div>
        {/* Center */}
        <div className="flex flex-col w-full px-2 col-span-full sm:col-span-1 lg:col-span-1">
          <ProfileHeader />
          {userThreads.map(thread => (
            <ThreadCard key={thread.id} thread={thread} />
          ))}
        </div>
        {/* Right */}
        <div className="sticky-sidebar px-2 hidden lg:flex flex-col gap-4">
          {/* <TrendingCard /> */}
          <SuggestUserCard />
          <FooterCard />
        </div>
      </div>
    </div>
  );
};

export default Profile; 