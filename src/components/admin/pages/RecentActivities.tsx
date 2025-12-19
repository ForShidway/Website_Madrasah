// src/components/admin/pages/RecentActivities.tsx
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  UserPlus,
  UserCheck,
  UserX,
  Newspaper,
  Edit3,
  Trash2,
  Clock,
  Loader,
  Settings,
  FileText,
  Flag,
} from 'lucide-react';

// Helper function to format time since
function timeSince(date: Date): string {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + " tahun lalu";
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + " bulan lalu";
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + " hari lalu";
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + " jam lalu";
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + " menit lalu";
  return "Baru saja";
}

// Helper to get icon and color based on action
function getActivityStyle(action: string, targetType: string) {
  const key = `${action}_${targetType}`;
  switch (key) {
    case 'CREATE_USER':
    case 'CREATE_GURU':
      return { Icon: UserPlus, color: 'emerald' };
    case 'UPDATE_USER':
    case 'UPDATE_GURU':
      return { Icon: UserCheck, color: 'blue' };
    case 'DELETE_USER':
    case 'DELETE_GURU':
      return { Icon: UserX, color: 'red' };
    case 'CREATE_BERITA':
      return { Icon: Newspaper, color: 'purple' };
    case 'UPDATE_BERITA':
      return { Icon: Edit3, color: 'yellow' };
    case 'DELETE_BERITA':
      return { Icon: Trash2, color: 'orange' };
    case 'UPDATE_PPDB_SETTINGS':
      return { Icon: Settings, color: 'cyan' };
    case 'UPDATE_TENTANG_SEKOLAH':
      return { Icon: FileText, color: 'indigo' };
    case 'UPDATE_VISI_MISI':
      return { Icon: Flag, color: 'pink' };
    default:
      return { Icon: Activity, color: 'gray' };
  }
}

interface ActivityLog {
  id: number;
  action: string;
  targetType: string;
  targetId: string;
  details: string | null;
  createdAt: string;
  actor: {
    name: string;
    image: string | null;
  };
}

// Helper to generate human-readable details
function formatActivityDetails(activity: ActivityLog): string {
  const verbs: { [key: string]: string } = {
    CREATE: 'menambahkan',
    UPDATE: 'merubah',
    DELETE: 'menghapus',
    TOGGLE_STATUS: 'mengubah status',
    SET_FEATURED: 'menjadikan featured',
    UNSET_FEATURED: 'membatalkan featured',
  };

  const verb = verbs[activity.action] || 'melakukan aksi pada';
  const target = activity.targetType.replace(/_/g, ' ').toLowerCase();
  
  // These types will have a simple log message
  const settingTypes = ['ppdb settings', 'visi misi', 'tentang sekolah'];

  if (settingTypes.includes(target)) {
    return `${verb} ${target}`;
  }

  // For other types, use the details (which should contain the title/name)
  if (activity.details) {
    return `${verb} ${target}: "${activity.details}"`;
  }

  // Fallback in case details are missing
  return `${verb} ${target} dengan ID ${activity.targetId}`;
}

export default function RecentActivities() {
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/admin/dashboard/activities');
        const json = await res.json();
        if (res.ok && json.success) {
          setActivities(json.data);
        } else {
          console.error("Failed to fetch activities:", json.error);
        }
      } catch (error) {
        console.error("Error fetching activities:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: 0.4 }}
      className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-6"
    >
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <Activity className="w-6 h-6 text-emerald-600" />
          Aktivitas Terbaru
        </h3>
        <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium underline">
          Lihat semua
        </button>
      </div>
      
      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center gap-4 p-4 rounded-xl animate-pulse">
              <div className="p-3 rounded-lg bg-gray-200 w-12 h-12"></div>
              <div className="flex-1">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      ) : activities.length === 0 ? (
        <div className="text-center py-10">
          <Clock className="w-12 h-12 mx-auto text-gray-300" />
          <p className="mt-4 text-sm text-gray-500">Belum ada aktivitas terbaru.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {activities.map((act) => {
            const { Icon, color } = getActivityStyle(act.action, act.targetType);
            const bgColor = `bg-${color}-100`;
            const textColor = `text-${color}-600`;

            return (
              <div key={act.id} className="flex items-center gap-4 p-4 rounded-xl hover:bg-emerald-50 transition-all">
                <div className={`p-3 rounded-lg ${bgColor} ${textColor}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    <span className="font-bold">{act.actor.name}</span> {formatActivityDetails(act)}
                  </p>
                  <p className="text-xs text-gray-500">{timeSince(new Date(act.createdAt))}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
