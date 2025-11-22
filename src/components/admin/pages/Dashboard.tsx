'use client';

import { 
  Users, 
  UserPlus, 
  FileText, 
  TrendingUp, 
  CheckCircle,
  Clock,
  AlertCircle,
  Eye,
  MoreVertical,
  Calendar,
  Activity,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

const AdminDashboard = () => {
  // Data dummy untuk statistik
  const stats = [
    {
      title: 'Total Siswa',
      value: '245',
      change: '+12%',
      trend: 'up',
      icon: Users,
      color: 'blue',
      bgColor: 'bg-blue-500',
      lightBg: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Pendaftar Baru',
      value: '38',
      change: '+23%',
      trend: 'up',
      icon: UserPlus,
      color: 'green',
      bgColor: 'bg-green-500',
      lightBg: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      title: 'Total Guru',
      value: '28',
      change: '+4%',
      trend: 'up',
      icon: Users,
      color: 'purple',
      bgColor: 'bg-purple-500',
      lightBg: 'bg-purple-50',
      textColor: 'text-purple-600'
    },
    {
      title: 'Total Berita',
      value: '15',
      change: '-8%',
      trend: 'down',
      icon: FileText,
      color: 'orange',
      bgColor: 'bg-orange-500',
      lightBg: 'bg-orange-50',
      textColor: 'text-orange-600'
    }
  ];

  const recentApplicants = [
    { id: 1, name: 'Ahmad Fadilah', time: '2 jam yang lalu', status: 'pending', avatar: 'AF' },
    { id: 2, name: 'Siti Nurhaliza', time: '3 jam yang lalu', status: 'approved', avatar: 'SN' },
    { id: 3, name: 'Budi Santoso', time: '5 jam yang lalu', status: 'pending', avatar: 'BS' },
    { id: 4, name: 'Dewi Lestari', time: '7 jam yang lalu', status: 'review', avatar: 'DL' },
    { id: 5, name: 'Rudi Hermawan', time: '1 hari yang lalu', status: 'approved', avatar: 'RH' }
  ];

  const recentNews = [
    { id: 1, title: 'Pengumuman Libur Semester Genap 2024', date: '1 hari yang lalu', views: 234 },
    { id: 2, title: 'Penerimaan Peserta Didik Baru Tahun 2024', date: '2 hari yang lalu', views: 456 },
    { id: 3, title: 'Kegiatan Peringatan Hari Pendidikan Nasional', date: '3 hari yang lalu', views: 189 },
    { id: 4, title: 'Workshop Peningkatan Kompetensi Guru', date: '5 hari yang lalu', views: 312 }
  ];

  const getStatusBadge = (status: string) => {
    const badges = {
      pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      approved: 'bg-green-100 text-green-700 border-green-200',
      review: 'bg-blue-100 text-blue-700 border-blue-200',
      rejected: 'bg-red-100 text-red-700 border-red-200'
    };
    const labels = {
      pending: 'Pending',
      approved: 'Disetujui',
      review: 'Review',
      rejected: 'Ditolak'
    };
    return { class: badges[status as keyof typeof badges], label: labels[status as keyof typeof labels] };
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
                <span className="font-semibold">22 Nov 2024</span>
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
                  <div className="flex items-center space-x-1">
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="w-4 h-4 text-green-500" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 text-red-500" />
                    )}
                    <span className={`text-sm font-semibold ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                      {stat.change}
                    </span>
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
        <button className="bg-white hover:bg-blue-50 border-2 border-blue-200 rounded-xl p-4 flex items-center justify-center space-x-3 transition-all duration-300 hover:shadow-lg group">
          <div className="bg-blue-100 p-2 rounded-lg group-hover:bg-blue-200 transition-colors">
            <UserPlus className="w-5 h-5 text-blue-600" />
          </div>
          <span className="font-semibold text-gray-700">Tambah Siswa</span>
        </button>
        
        <button className="bg-white hover:bg-green-50 border-2 border-green-200 rounded-xl p-4 flex items-center justify-center space-x-3 transition-all duration-300 hover:shadow-lg group">
          <div className="bg-green-100 p-2 rounded-lg group-hover:bg-green-200 transition-colors">
            <FileText className="w-5 h-5 text-green-600" />
          </div>
          <span className="font-semibold text-gray-700">Buat Berita</span>
        </button>
        
        <button className="bg-white hover:bg-purple-50 border-2 border-purple-200 rounded-xl p-4 flex items-center justify-center space-x-3 transition-all duration-300 hover:shadow-lg group">
          <div className="bg-purple-100 p-2 rounded-lg group-hover:bg-purple-200 transition-colors">
            <BarChart3 className="w-5 h-5 text-purple-600" />
          </div>
          <span className="font-semibold text-gray-700">Lihat Laporan</span>
        </button>
        
        <button className="bg-white hover:bg-orange-50 border-2 border-orange-200 rounded-xl p-4 flex items-center justify-center space-x-3 transition-all duration-300 hover:shadow-lg group">
          <div className="bg-orange-100 p-2 rounded-lg group-hover:bg-orange-200 transition-colors">
            <Activity className="w-5 h-5 text-orange-600" />
          </div>
          <span className="font-semibold text-gray-700">Monitoring</span>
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
                <p className="text-sm text-gray-500 mt-1">Daftar calon siswa yang baru mendaftar</p>
              </div>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-semibold flex items-center">
                Lihat Semua
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentApplicants.map((applicant) => {
                const badge = getStatusBadge(applicant.status);
                return (
                  <div 
                    key={applicant.id} 
                    className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition-colors border border-gray-100"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white font-bold shadow-md">
                        {applicant.avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{applicant.name}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Clock className="w-3 h-3 text-gray-400" />
                          <p className="text-xs text-gray-500">{applicant.time}</p>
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
              })}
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
                <span className="text-xl font-bold text-yellow-600">12</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Activity className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">Review</span>
                </div>
                <span className="text-xl font-bold text-blue-600">8</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">Disetujui</span>
                </div>
                <span className="text-xl font-bold text-green-600">18</span>
              </div>
            </div>
          </div>

          {/* Recent News Summary */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Berita Populer</h3>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-semibold">
                Lihat
              </button>
            </div>
            <div className="space-y-4">
              {recentNews.slice(0, 3).map((news) => (
                <div 
                  key={news.id} 
                  className="group cursor-pointer"
                >
                  <div className="flex items-start space-x-3">
                    <div className="bg-blue-100 p-2 rounded-lg flex-shrink-0 group-hover:bg-blue-200 transition-colors">
                      <FileText className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                        {news.title}
                      </p>
                      <div className="flex items-center space-x-3 mt-1">
                        <span className="text-xs text-gray-500">{news.date}</span>
                        <div className="flex items-center space-x-1">
                          <Eye className="w-3 h-3 text-gray-400" />
                          <span className="text-xs text-gray-500">{news.views}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Chart Section (Placeholder) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Grafik Pendaftaran</h3>
          <div className="h-64 flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl">
            <div className="text-center">
              <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500">Chart akan ditampilkan di sini</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Statistik Bulanan</h3>
          <div className="h-64 flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 rounded-xl">
            <div className="text-center">
              <TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500">Chart akan ditampilkan di sini</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;