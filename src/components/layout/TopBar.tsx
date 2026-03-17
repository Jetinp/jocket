import { Bell, Search, User } from 'lucide-react';
import { useState } from 'react';

export function TopBar() {
  const [showNotif, setShowNotif] = useState(false);

  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
      {/* Search */}
      <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2 w-72">
        <Search className="w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search campaigns, insights..."
          className="bg-transparent text-sm outline-none w-full text-gray-600 placeholder-gray-400"
        />
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* Platform badge */}
        <div className="flex items-center gap-1.5 bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full text-xs font-medium">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
          Meta Ads Connected
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotif(!showNotif)}
            className="relative p-2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          {showNotif && (
            <div className="absolute right-0 top-12 w-80 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-gray-100 font-semibold text-sm text-gray-800">
                Notifications
              </div>
              <div className="divide-y divide-gray-50">
                <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 bg-red-500 rounded-full" />
                    <span className="text-xs font-semibold text-red-700">RED ALERT</span>
                    <span className="text-xs text-gray-400 ml-auto">4m ago</span>
                  </div>
                  <p className="text-sm text-gray-700">
                    CTR dropped 34% on Spring Essentials — $280/day at risk
                  </p>
                </div>
                <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 bg-red-500 rounded-full" />
                    <span className="text-xs font-semibold text-red-700">RED ALERT</span>
                    <span className="text-xs text-gray-400 ml-auto">32m ago</span>
                  </div>
                  <p className="text-sm text-gray-700">
                    Cart Abandoners CPA spiked 62% — $185/day overpayment
                  </p>
                </div>
                <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 bg-blue-500 rounded-full" />
                    <span className="text-xs font-semibold text-blue-700">OPPORTUNITY</span>
                    <span className="text-xs text-gray-400 ml-auto">1h ago</span>
                  </div>
                  <p className="text-sm text-gray-700">
                    Testimonial ad CTR 2.4x above average — scale opportunity
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center">
            <User className="w-4 h-4" />
          </div>
          <div className="text-sm">
            <div className="font-medium text-gray-800 leading-none">Sarah Chen</div>
            <div className="text-xs text-gray-400 mt-0.5">Performance Marketer</div>
          </div>
        </div>
      </div>
    </header>
  );
}
