'use client';

import { 
  Users, 
  UserPlus, 
  FileText, 
  TrendingUp, 
  CheckCircle,
  Clock,
  Eye,
  MoreVertical,
  Calendar,
  Activity,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  UserCheck,
  UserX
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

// Helper function to get initials from a name
const getInitials = (name: string) => {
  if (!name) return '??';
  const names = name.split(' ');
  if (names.length > 1) {
    return `${names[0][0]}${names[1][0]}`.toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
};

// Helper function for relative time
const formatDistanceToNow = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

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
  return Math.floor(seconds) + " detik lalu";
};

interface Pendaftar {
  id: number;
  namaLengkap: string;
  createdAt: string;
  status: string;
}

interface Berita {
  id: number;
  judul: string;
  tanggal: string;
}

interface Guru {
  id: number;
  namaLengkap: string;
}

const AdminDashboard = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [pendaftars, setPendaftars] = useState<Pendaftar[]>([]);
  const [beritas, setBeritas] = useState<Berita[]>([]);
  const [gurus, setGurus] = useState<Guru[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [pendaftarRes, beritaRes, guruRes] = await Promise.all([
          fetch('/api/panitiappdb/pendaftar?limit=5'),
          fetch('/api/berita'),
          fetch('/api/guru')
        ]);

        const pendaftarData = await pendaftarRes.json();
        const beritaData = await beritaRes.json();
        const guruData = await guruRes.json();

        if (pendaftarData.success) setPendaftars(pendaftarData.data);
        if (beritaData.success) setBeritas(beritaData.data);
        if (guruData.success) setGurus(guruData.data);

      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
        // Optionally, set an error state here to show in the UI
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const stats = [
    {
      title: 'Total Pendaftar',
      value: loading ? '...' : pendaftars.length.toString(),
      icon: Users,
      color: 'blue',
      bgColor: 'bg-blue-500',
      lightBg: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      title: 'Total Pengguna',
      value: loading ? '...' : '3', // Placeholder as we don't fetch users yet
      icon: UserCheck,
      color: 'green',
      bgColor: 'bg-green-500',
      lightBg: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      title: 'Total Guru',
      value: loading ? '...' : gurus.length.toString(),
      icon: Users,
      color: 'purple',
      bgColor: 'bg-purple-500',
      lightBg: 'bg-purple-50',
      textColor: 'text-purple-600'
    },
    {
      title: 'Total Berita',
      value: loading ? '...' : beritas.length.toString(),
      icon: FileText,
      color: 'orange',
      bgColor: 'bg-orange-500',
      lightBg: 'bg-orange-50',
      textColor: 'text-orange-600'
    }
  ];

  const getStatusBadge = (status: string) => {
    const badges: { [key: string]: string } = {
      PENDING: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      DITERIMA: 'bg-green-100 text-green-700 border-green-200',
      DITOLAK: 'bg-red-100 text-red-700 border-red-200'
    };
    const labels: { [key: string]: string } = {
      PENDING: 'Pending',
      DITERIMA: 'Diterima',
      DITOLAK: 'Ditolak'
    };
    return { class: badges[status] || 'bg-gray-100 text-gray-700', label: labels[status] || 'Unknown' };
  };

  const statusCounts = {
    diterima: pendaftars.filter(p => p.status === 'DITERIMA').length,
    ditolak: pendaftars.filter(p => p.status === 'DITOLAK').length,
    pending: pendaftars.filter(p => p.status === 'PENDING').length,
  };

  return (
    <div className="w-full space-y-6">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 text-white">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-4xl font-bold mb-2">Dashboard Admin</h1>
            <p className="text-green-100 text-lg">Selamat datang di Admin Dashboard MTsS Puncak Alai</p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl px-5 py-3 text-center">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span className="font-semibold">{new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`${stat.lightBg} p-3 rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-6 h-6 ${stat.textColor}`} />
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                <p className="text-sm text-gray-600">{stat.title}</p>
              </div>
              <div className={`h-2 ${stat.bgColor}`}></div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button 
          onClick={() => router.push('/admin/guru/tambah')}
          className="bg-white hover:bg-blue-50 border-2 border-blue-200 rounded-xl p-4 flex items-center justify-center space-x-3 transition-all duration-300 hover:shadow-lg group">
          <div className="bg-blue-100 p-2 rounded-lg group-hover:bg-blue-200 transition-colors">
            <UserPlus className="w-5 h-5 text-blue-600" />
          </div>
          <span className="font-semibold text-gray-700">Tambah Guru</span>
        </button>
        
        <button 
          onClick={() => router.push('/admin/berita/tambah')}
          className="bg-white hover:bg-green-50 border-2 border-green-200 rounded-xl p-4 flex items-center justify-center space-x-3 transition-all duration-300 hover:shadow-lg group">
          <div className="bg-green-100 p-2 rounded-lg group-hover:bg-green-200 transition-colors">
            <FileText className="w-5 h-5 text-green-600" />
          </div>
          <span className="font-semibold text-gray-700">Buat Berita</span>
        </button>
        
        <button 
          disabled
          className="bg-white border-2 border-gray-200 rounded-xl p-4 flex items-center justify-center space-x-3 transition-all duration-300 group opacity-60 cursor-not-allowed">
          <div className="bg-gray-100 p-2 rounded-lg transition-colors">
            <BarChart3 className="w-5 h-5 text-gray-500" />
          </div>
          <span className="font-semibold text-gray-500">Lihat Laporan</span>
        </button>
        
        <button 
          disabled
          className="bg-white border-2 border-gray-200 rounded-xl p-4 flex items-center justify-center space-x-3 transition-all duration-300 group opacity-60 cursor-not-allowed">
          <div className="bg-gray-100 p-2 rounded-lg transition-colors">
            <Activity className="w-5 h-5 text-gray-500" />
          </div>
          <span className="font-semibold text-gray-500">Monitoring</span>
        </button>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Applicants - Span 2 columns */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-lg">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Pendaftar Terbaru</h2>
                <p className="text-sm text-gray-500 mt-1">5 calon siswa yang baru mendaftar</p>
              </div>
              <button onClick={() => router.push('/panitiappdb/pendaftar')} className="text-blue-600 hover:text-blue-700 text-sm font-semibold flex items-center">
                Lihat Semua
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="flex items-center space-x-4 p-4 rounded-xl bg-gray-50 animate-pulse">
                    <div className="w-12 h-12 rounded-full bg-gray-200"></div>
                    <div className='flex-1 space-y-2'>
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                ))
              ) : pendaftars.length > 0 ? (
                pendaftars.map((applicant) => {
                  const badge = getStatusBadge(applicant.status);
                  return (
                    <div 
                      key={applicant.id} 
                      className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition-colors border border-gray-100"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white font-bold shadow-md">
                          {getInitials(applicant.namaLengkap)}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{applicant.namaLengkap}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Clock className="w-3 h-3 text-gray-400" />
                            <p className="text-xs text-gray-500">{formatDistanceToNow(applicant.createdAt)}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${badge.class}`}>
                          {badge.label}
                        </span>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                          <MoreVertical className="w-4 h-4 text-gray-400" />
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-10">
                  <p className="text-gray-500">Belum ada pendaftar.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Activity Summary */}
        <div className="space-y-6">
          {/* Status Overview */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Status Pendaftaran</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="bg-yellow-100 p-2 rounded-lg">
                    <Clock className="w-5 h-5 text-yellow-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">Pending</span>
                </div>
                <span className="text-xl font-bold text-yellow-600">{loading ? '...' : statusCounts.pending}</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">Diterima</span>
                </div>
                <span className="text-xl font-bold text-green-600">{loading ? '...' : statusCounts.diterima}</span>
              </div>
              
               <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="bg-red-100 p-2 rounded-lg">
                    <UserX className="w-5 h-5 text-red-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">Ditolak</span>
                </div>
                <span className="text-xl font-bold text-red-600">{loading ? '...' : statusCounts.ditolak}</span>
              </div>
            </div>
          </div>

          {/* Recent News Summary */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Berita Terbaru</h3>
              <button onClick={() => router.push('/admin/berita')} className="text-blue-600 hover:text-blue-700 text-sm font-semibold">
                Lihat Semua
              </button>
            </div>
            <div className="space-y-4">
              {loading ? (
                 Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex items-center space-x-3 p-2 rounded-xl bg-gray-50 animate-pulse">
                    <div className="w-8 h-8 rounded-lg bg-gray-200"></div>
                    <div className='flex-1 space-y-2'>
                        <div className="h-3 bg-gray-200 rounded w-full"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                    </div>
                  </div>
                ))
              ) : beritas.length > 0 ? (
                beritas.slice(0, 3).map((news) => (
                  <div 
                    key={news.id} 
                    className="group cursor-pointer"
                    onClick={() => router.push(`/berita/${news.id}`)}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="bg-blue-100 p-2 rounded-lg flex-shrink-0 group-hover:bg-blue-200 transition-colors">
                        <FileText className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                          {news.judul}
                        </p>
                        <div className="flex items-center space-x-3 mt-1">
                          <span className="text-xs text-gray-500">{new Date(news.tanggal).toLocaleDateString('id-ID')}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                 <div className="text-center py-10">
                  <p className="text-gray-500">Belum ada berita.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;