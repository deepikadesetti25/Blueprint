import React from 'react';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';
import Topbar from '../components/layout/Topbar';
import Footer from '../components/layout/Footer';
import ProfileCard from '../components/profile/ProfileCard';
import { FiUser } from 'react-icons/fi';

export const Profile = () => {
  return (
    <div className="flex h-screen bg-white font-sans overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar />
        <Topbar />

        <main className="flex-1 overflow-y-auto p-6 flex flex-col gap-5 text-left max-w-4xl">
          <div>
            <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
              <FiUser className="text-blue-600" size={20} />
              User Profile Workspace
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              View and edit profile details, title role descriptions, and company details.
            </p>
          </div>

          <div className="flex-grow">
            <ProfileCard />
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Profile;
