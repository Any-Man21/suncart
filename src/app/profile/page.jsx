export default function ProfilePage() {
  return (
    <div className="min-h-screen py-16 px-4 md:px-12">
      <div className="max-w-4xl mx-auto bg-neutral/5 border border-white/5 rounded-3xl p-8">
        <h1 className="text-3xl font-bold mb-8">My Profile</h1>

        <div className="grid md:grid-cols-3 gap-8">
          {/* User Info Section */}
          <div className="md:col-span-1 flex flex-col items-center p-6 bg-neutral/10 rounded-2xl border border-white/5">
            <div className="w-24 h-24 bg-sun-gold rounded-full mb-4 flex items-center justify-center text-black font-bold text-3xl">
              JD
            </div>
            <h2 className="text-xl font-bold">John Doe</h2>
            <p className="text-gray-400 text-sm">john@example.com</p>
          </div>

          {/* Navigation/Actions Section */}
          <div className="md:col-span-2 space-y-4">
            <div className="p-4 border border-white/10 rounded-xl hover:border-sun-gold cursor-pointer transition">
              <h3 className="font-bold">Order History</h3>
              <p className="text-gray-400 text-sm">View your past purchases</p>
            </div>
            <div className="p-4 border border-white/10 rounded-xl hover:border-sun-gold cursor-pointer transition">
              <h3 className="font-bold">Shipping Addresses</h3>
              <p className="text-gray-400 text-sm">
                Manage your delivery locations
              </p>
            </div>
            <div className="p-4 border border-white/10 rounded-xl hover:border-sun-gold cursor-pointer transition">
              <h3 className="font-bold">Account Settings</h3>
              <p className="text-gray-400 text-sm">
                Update your password or email
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
