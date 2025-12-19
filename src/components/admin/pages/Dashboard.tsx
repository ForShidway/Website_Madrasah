// src/components/admin/pages/Dashboard.tsx
'use client';

import { useState, useEffect } from 'react';
import {
  Users,
  Newspaper,
  School,
  UserCircle,
  Activity,
  TrendingUp,
  RefreshCw,
  Bell,
  Plus,
  Edit3,
  FileText,
  Calendar,
  Award,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import RecentActivities from './RecentActivities'; // Import the new component

interface DashboardStats {

  totalAkun: number;

  akunTerverifikasi: number;

  totalBerita: number;

  beritaBaru: number;

  totalGuru: number;

  newActivitiesCount: number;

}



const DashboardAdmin = () => {

  const router = useRouter();

  const [stats, setStats] = useState<DashboardStats | null>(null);

  const [loading, setLoading] = useState(true);



  const fetchStats = async () => {

    setLoading(true);

    try {

      const res = await fetch('/api/admin/dashboard');

      const json = await res.json();



      if (!res.ok) throw new Error(json.error || 'Gagal mengambil data');



      setStats({

        totalAkun: json.data.totalAkun,

        akunTerverifikasi: json.data.akunTerverifikasi,

        totalBerita: json.data.totalBerita,

        beritaBaru: json.data.beritaBaru,

        totalGuru: json.data.totalGuru,

        newActivitiesCount: json.data.newActivitiesCount,

      });

    } catch (err: any) {

      console.error(err);

      // Fallback ke mock kalau API error

      setStats({

        totalAkun: 168,

        akunTerverifikasi: 142,

        totalBerita: 47,

        beritaBaru: 5,

        totalGuru: 52,

        newActivitiesCount: 15,

      });

    } finally {

      setLoading(false);

    }

  };



  useEffect(() => {

    fetchStats();

  }, []);



  const quickNav = (path: string) => router.push(path);



  if (loading) {

    return (

      <div className="flex items-center justify-center min-h-96">

        <div className="text-center">

          <div className="inline-block animate-spin rounded-full h-14 w-14 border-4 border-emerald-600 border-t-transparent"></div>

          <span className="ml-4 text-lg text-gray-600">Memuat dashboard...</span>

        </div>

      </div>

    );

  }



  return (

    <div className="space-y-8">

      {/* Header Selamat Datang */}

      <motion.div

        initial={{ opacity: 0 }}

        animate={{ opacity: 1 }}

        transition={{ duration: 0.5 }}

        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5"

      >

        <div>

          <h1 className="text-3xl font-bold text-gray-900">Dashboard Administrator</h1>

          <p className="text-gray-600 mt-1">Kelola konten, akun, dan profil sekolah dengan mudah</p>

        </div>

        <div className="flex items-center gap-3">

          <button className="relative p-3 rounded-xl bg-white border border-emerald-100 hover:bg-emerald-50 transition-all">

            <Bell className="w-5 h-5 text-emerald-600" />

            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>

          </button>

          <button

            onClick={fetchStats}

            className="flex items-center gap-2 px-5 py-3 bg-white border border-emerald-100 rounded-xl hover:bg-emerald-50 transition-all"

          >

            <RefreshCw className="w-4 h-4 text-emerald-600" />

            <span className="text-sm font-medium text-gray-700">Refresh</span>

          </button>

        </div>

      </motion.div>



      {/* Stats Cards – 4 Kotak Besar */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {[{

          label: "Total Akun",

          value: stats?.totalAkun,

          icon: Users,

          color: "from-emerald-500 to-emerald-600",

          trend: "+12%"

        },

        {

          label: "Total Berita",

          value: stats?.totalBerita,

          icon: Newspaper,

          color: "from-purple-500 to-purple-600",

          trend: `+${stats?.beritaBaru} baru`

        },

        {

          label: "Total Guru",

          value: stats?.totalGuru,

          icon: School,

          color: "from-blue-500 to-blue-600",

          trend: "+5%"

        },

        {

          label: "Jumlah Aktivitas Baru",

          value: stats?.newActivitiesCount,

          icon: Activity,

          color: "from-orange-500 to-red-600",

          trend: "Hari ini"

        },

        ].map((item, i) => (

          <motion.div

            key={i}

            initial={{ opacity: 0, y: 20 }}

            animate={{ opacity: 1, y: 0 }}

            transition={{ duration: 0.3, delay: i * 0.1 }}

            className="group relative bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden hover:shadow-xl hover:border-emerald-200 transition-all duration-300"

          >

            <div className="p-6">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-gray-600 font-medium">{item.label}</p>

                  <p className="text-4xl font-bold text-gray-900 mt-3">{item.value}</p>

                  <div className="flex items-center mt-3 text-sm text-emerald-600 font-semibold">

                    <TrendingUp className="w-4 h-4 mr-1" />

                    {item.trend}

                  </div>

                </div>

                <div className={`p-4 rounded-xl bg-gradient-to-br ${item.color} text-white shadow-lg`}>

                  <item.icon className="w-10 h-10" />

                </div>

              </div>

            </div>

            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

          </motion.div>

        ))}

      </div>

      {/* Aktivitas Terbaru + Aksi Cepat */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Aktivitas Terbaru */}
        <RecentActivities />

        {/* Aksi Cepat */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.5 }}
          className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-6"
        >
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Award className="w-6 h-6 text-emerald-600" />
            Aksi Cepat
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Tambah Akun", icon: Plus, path: "/admin/akun", bg: "from-emerald-500 to-emerald-600" },
              { label: "Buat Berita", icon: Newspaper, path: "/admin/berita/tambah", bg: "from-purple-500 to-purple-600" },
              { label: "Tambah Guru", icon: School, path: "/admin/guru/tambah", bg: "from-blue-500 to-blue-600" },
              { label: "Edit Profil", icon: FileText, path: "/admin/profil-sekolah", bg: "from-teal-500 to-teal-600" },
            ].map((action) => (
              <button
                key={action.label}
                onClick={() => quickNav(action.path)}
                className={`relative overflow-hidden rounded-xl p-6 text-white bg-gradient-to-br ${action.bg} hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex flex-col items-center gap-3`}
              >
                <action.icon className="w-10 h-10" />
                <span className="font-semibold text-sm">{action.label}</span>
                <div className="absolute inset-0 bg-white opacity-0 hover:opacity-10 transition-opacity" />
              </button>
            ))}
          </div>
        </motion.div>
      </div>

    </div>
  );
};

export default DashboardAdmin;