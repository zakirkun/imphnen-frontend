import { Link } from 'react-router-dom';

const Tos = () => {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Fullscreen background image */}
      <img src="/src/assets/auth-bg.jpg" alt="background" className="fixed inset-0 w-full h-full object-cover object-center z-0" />
      {/* Overlay for darken effect (optional) */}
      <div className="fixed inset-0 bg-black/40 z-0" />
      {/* TOS container */}
      <div className="relative z-10 bg-white backdrop-blur-[2px] p-8 rounded-2xl shadow-2xl w-full max-w-2xl mx-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Terms of Service</h2>
        </div>
        <div className="prose max-w-none text-gray-700 mb-8">
          <h3>1. Acceptance of Terms</h3>
          <p>By creating an account or using our service, you agree to these Terms of Service. Please read them carefully.</p>
          <h3>2. User Responsibilities</h3>
          <ul>
            <li>You are responsible for your account and all activities that occur under it.</li>
            <li>Do not use our service for any illegal or unauthorized purpose.</li>
            <li>Respect other users and do not post harmful, offensive, or inappropriate content.</li>
          </ul>
          <h3>3. Content Ownership</h3>
          <p>You retain ownership of the content you post, but you grant us a license to use, display, and distribute it on our platform.</p>
          <h3>4. Account Termination</h3>
          <p>We reserve the right to suspend or terminate your account if you violate these terms or engage in harmful behavior.</p>
          <h3>5. Changes to Terms</h3>
          <p>We may update these Terms of Service from time to time. Continued use of the service means you accept the new terms.</p>
          <h3>6. Contact</h3>
          <p>If you have any questions about these terms, please contact us at support@example.com.</p>
        </div>
        <div className="flex justify-center gap-4">
          <Link to="/" className="px-6 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition">Back</Link>
        </div>
      </div>
    </div>
  );
};

export default Tos; 