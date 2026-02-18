import React from 'react';
import {
  Home,
  Calendar,
  Clock,
  CalendarDays,
  Radar,
  Video,
  Compass,
  Crown,
  AlertTriangle,
} from 'lucide-react';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  premium?: boolean;
  alert?: boolean;
}

const menuItems: MenuItem[] = [
  { id: 'home', label: 'Home', icon: <Home size={20} />, active: true },
  { id: 'today', label: 'Today', icon: <Calendar size={20} /> },
  { id: 'hourly', label: 'Hourly', icon: <Clock size={20} /> },
  { id: '10-day', label: '10 Day', icon: <CalendarDays size={20} /> },
  { id: 'monthly', label: 'Monthly', icon: <CalendarDays size={20} /> },
  { id: 'radar', label: 'Radar', icon: <Radar size={20} /> },
  { id: 'video', label: 'Video', icon: <Video size={20} /> },
  { id: 'explore', label: 'Explore', icon: <Compass size={20} /> },
  { id: 'premium', label: 'Upgrade to Premium', icon: <Crown size={20} />, premium: true },
  { id: 'severe', label: 'Severe Weather', icon: <AlertTriangle size={20} />, alert: true },
];

export const Sidebar: React.FC = () => {
  return (
    <aside className="w-72 bg-white border-r border-gray-200 h-full overflow-y-auto">
      <nav className="py-4">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                className={`
                  w-full flex items-center gap-3 px-6 py-3 text-left transition-colors
                  ${
                    item.active
                      ? 'bg-blue-50 text-primary border-l-4 border-primary font-semibold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }
                  ${item.premium ? 'text-accent font-medium' : ''}
                  ${item.alert ? 'text-red-600 font-medium' : ''}
                `}
              >
                <span className={item.active ? 'text-primary' : ''}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};
