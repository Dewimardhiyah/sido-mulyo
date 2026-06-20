import { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from 'recharts';
import { 
  Users, Home, MapPin, Heart, BookOpen, Briefcase, GraduationCap, 
  Building2, Milestone, Star, Calendar, Landmark, Check
} from 'lucide-react';

export default function MonografiView() {
  const [activeTab, setActiveTab] = useState<'kependudukan' | 'sosial_ekonomi' | 'sarana_prasarana'>('kependudukan');

  // Colors aligned with primary green and premium aesthetic
  const COLOR_GENDER_BOY = '#006A4E';
  const COLOR_GENDER_GIRL = '#10B981';

  const COLORS_RELIGION = ['#006A4E', '#10B981', '#F59E0B', '#3B82F6'];
  const COLORS_AGE = ['#004D36', '#006A4E', '#F59E0B', '#3B82F6', '#EF4444'];
  const COLORS_JOBS = ['#004D36', '#006A4E', '#10B981', '#3B82F6', '#EF4444', '#8B5CF6', '#EC4899'];
  const COLORS_EDUCATION = ['#004D36', '#006A4E', '#10B981', '#3B82F6', '#EF4444', '#8B5CF6'];
  const COLORS_FACILITIES = ['#F59E0B', '#3B82F6', '#EF4444'];

  // KEPENDUDUKAN DATA
  const genderData = [
    { name: 'Laki-laki', value: 1423 },
    { name: 'Perempuan', value: 1424 }
  ];

  const religionData = [
    { name: 'Islam', value: 2702, percentage: '94.9%' },
    { name: 'Kristen', value: 97, percentage: '3.4%' },
    { name: 'Katholik', value: 37, percentage: '1.3%' },
    { name: 'Hindu', value: 11, percentage: '0.4%' }
  ];

  const ageData = [
    { name: '0-14 thn', value: 612, percentage: '21.5%', color: '#004D36' },
    { name: '15-29 thn', value: 743, percentage: '26.1%', color: '#10B981' },
    { name: '30-44 thn', value: 689, percentage: '24.2%', color: '#F59E0B' },
    { name: '45-59 thn', value: 512, percentage: '18.0%', color: '#3B82F6' },
    { name: '60+ thn', value: 291, percentage: '10.2%', color: '#EF4444' }
  ];

  // SOSIAL EKONOMI DATA
  const jobData = [
    { name: 'Petani', value: 1110, percentage: '39%' },
    { name: 'Buruh Tani', value: 427, percentage: '15%' },
    { name: 'Wiraswasta', value: 370, percentage: '13%' },
    { name: 'Ibu Rumah Tangga', value: 370, percentage: '13%' },
    { name: 'Buruh Swasta', value: 256, percentage: '9%' },
    { name: 'PNS/TNI/Polri', value: 200, percentage: '7%' },
    { name: 'Lainnya', value: 114, percentage: '4%' }
  ];

  const educationData = [
    { name: 'Tidak/Belum Sekolah', value: 313, percentage: '11%' },
    { name: 'SD/MI', value: 683, percentage: '24%' },
    { name: 'SMP/MTs', value: 541, percentage: '19%' },
    { name: 'SMA/SMK/MA', value: 740, percentage: '26%' },
    { name: 'D1-D3', value: 200, percentage: '7%' },
    { name: 'S1/S2/S3', value: 370, percentage: '13%' }
  ];

  const dusunData = [
    { name: 'Dusun Krajan', value: 711 },
    { name: 'Dusun Wetan', value: 584 },
    { name: 'Dusun Kulon', value: 625 },
    { name: 'Dusun Tengah', value: 515 },
    { name: 'Dusun Lor', value: 412 }
  ];

  // SARANA PRASARANA DATA
  const educationFacilities = [
    { name: 'TK/PAUD', value: 3 },
    { name: 'SD/MI', value: 2 },
    { name: 'SMP/MTs', value: 1 }
  ];

  const healthFacilities = [
    { name: 'Posyandu', value: 5 },
    { name: 'Polindes', value: 1 },
    { name: 'Poskesdes', value: 1 }
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div id="custom-tooltip" className="bg-[#FFFFF0] text-[#1A1A1A] p-3 rounded-lg border border-gray-200 shadow-md">
          <p className="font-bold text-[#006A4E] text-xs">{payload[0].name}</p>
          <p className="text-2xs font-semibold mt-0.5">Jumlah: {payload[0].value.toLocaleString('id-ID')} jiwa</p>
        </div>
      );
    }
    return null;
  };

  const CustomBarTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div id="bar-tooltip" className="bg-[#FFFFF0] text-[#1A1A1A] p-3 rounded-lg border border-gray-200 shadow-md">
          <p className="font-bold text-[#006A4E] text-xs">{payload[0].payload.name}</p>
          <p className="text-2xs font-semibold mt-0.5">Jumlah Penduduk : {payload[0].value} jiwa</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div id="monografi_view" className="w-full bg-[#FFFFF0] min-h-screen text-[#1A1A1A] pb-20">
      
      {/* Header Jumbotron */}
      <section className="bg-[#006A4E] text-[#FFFFF0] py-16 px-6 md:px-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-1.5 text-xs text-[#FFFFF0]/80 mb-3 font-sans">
            <span>Beranda</span>
            <span>&rsaquo;</span>
            <span className="font-semibold text-[#FFFFF0]">Monografi Desa</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#FFFFF0] mt-1 font-sans">
            Data Monografi Desa
          </h2>
          <p className="text-sm md:text-base font-light text-[#FFFFF0]/90 mt-3 leading-relaxed max-w-2xl">
            Statistik dan profil lengkap kependudukan, sosial ekonomi, serta sarana prasarana Desa Sido Mulyo, Kecamatan Belitang, Kabupaten OKU Timur, Sumatera Selatan.
          </p>
        </div>
      </section>

      {/* FLOATING STATS CARDS BAR */}
      <section className="relative -mt-12 z-20 max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        
        {/* Card 1: Total Penduduk */}
        <div className="bg-[#FFFFFF] p-5 rounded-2xl shadow-md border border-gray-150 flex items-center gap-4 hover:shadow-lg transition-all">
          <div className="w-12 h-12 rounded-xl bg-[#006A4E]/10 flex items-center justify-center shrink-0">
            <Users size={24} className="text-[#006A4E]" />
          </div>
          <div>
            <p className="text-3xs md:text-2xs text-gray-500 font-medium uppercase tracking-wider">Total Penduduk</p>
            <h3 className="text-base md:text-lg lg:text-xl font-bold text-slate-800 mt-0.5">2.847 Jiwa</h3>
          </div>
        </div>

        {/* Card 2: Kepala Keluarga */}
        <div className="bg-[#FFFFFF] p-5 rounded-2xl shadow-md border border-gray-150 flex items-center gap-4 hover:shadow-lg transition-all">
          <div className="w-12 h-12 rounded-xl bg-[#006A4E]/10 flex items-center justify-center shrink-0">
            <Home size={24} className="text-[#006A4E]" />
          </div>
          <div>
            <p className="text-3xs md:text-2xs text-gray-500 font-medium uppercase tracking-wider">Kepala Keluarga</p>
            <h3 className="text-base md:text-lg lg:text-xl font-bold text-slate-800 mt-0.5">763 KK</h3>
          </div>
        </div>

        {/* Card 3: Luas Wilayah */}
        <div className="bg-[#FFFFFF] p-5 rounded-2xl shadow-md border border-gray-150 flex items-center gap-4 hover:shadow-lg transition-all">
          <div className="w-12 h-12 rounded-xl bg-[#006A4E]/10 flex items-center justify-center shrink-0">
            <MapPin size={24} className="text-[#006A4E]" />
          </div>
          <div>
            <p className="text-3xs md:text-2xs text-gray-500 font-medium uppercase tracking-wider">Luas Wilayah</p>
            <h3 className="text-base md:text-lg lg:text-xl font-bold text-slate-800 mt-0.5">4,28 km²</h3>
          </div>
        </div>

        {/* Card 4: Tenaga Kesehatan */}
        <div className="bg-[#FFFFFF] p-5 rounded-2xl shadow-md border border-gray-150 flex items-center gap-4 hover:shadow-lg transition-all">
          <div className="w-12 h-12 rounded-xl bg-[#006A4E]/10 flex items-center justify-center shrink-0">
            <Heart size={24} className="text-[#006A4E]" />
          </div>
          <div>
            <p className="text-3xs md:text-2xs text-gray-500 font-medium uppercase tracking-wider">Tenaga Kesehatan</p>
            <h3 className="text-base md:text-lg lg:text-xl font-bold text-slate-800 mt-0.5">8 Orang</h3>
          </div>
        </div>

      </section>

      {/* MAIN NAVIGATION TABS */}
      <section className="max-w-7xl mx-auto mt-12 px-6">
        <div className="flex flex-wrap gap-3 bg-[#FFFFF0] border-b border-gray-200 pb-4 justify-start mb-10">
          
          <button 
            onClick={() => setActiveTab('kependudukan')}
            className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-semibold tracking-wider transition-all shadow-xs ${
              activeTab === 'kependudukan'
                ? 'bg-[#006A4E] text-[#FFFFF0] font-bold'
                : 'bg-[#FFFFFF] border border-gray-200 text-gray-700 hover:bg-[#F5F7F6]'
            }`}
          >
            <Users size={16} />
            <span>Kependudukan</span>
          </button>

          <button 
            onClick={() => setActiveTab('sosial_ekonomi')}
            className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-semibold tracking-wider transition-all shadow-xs ${
              activeTab === 'sosial_ekonomi'
                ? 'bg-[#006A4E] text-[#FFFFF0] font-bold'
                : 'bg-[#FFFFFF] border border-gray-200 text-gray-700 hover:bg-[#F5F7F6]'
            }`}
          >
            <Briefcase size={16} />
            <span>Sosial Ekonomi</span>
          </button>

          <button 
            onClick={() => setActiveTab('sarana_prasarana')}
            className={`flex items-center gap-2 px-5 py-3 rounded-lg text-xs font-semibold tracking-wider transition-all shadow-xs ${
              activeTab === 'sarana_prasarana'
                ? 'bg-[#006A4E] text-[#FFFFF0] font-bold'
                : 'bg-[#FFFFFF] border border-gray-200 text-gray-700 hover:bg-[#F5F7F6]'
            }`}
          >
            <Building2 size={16} />
            <span>Sarana Prasarana</span>
          </button>

        </div>

        {/* ======================= TAB 1: KEPENDUDUKAN ======================= */}
        {activeTab === 'kependudukan' && (
          <div className="space-y-8 animate-fade-in">
            
            {/* Row 1: Gender & Religion side-by-side */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Card A: Jenis Kelamin */}
              <div className="bg-[#FFFFFF] border border-gray-200 rounded-2xl p-6 md:p-8 shadow-xs flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-md md:text-lg mb-1 text-[#1A1A1A]">
                    Distribusi Jenis Kelamin
                  </h3>
                  <p className="text-2xs text-gray-500 font-light mb-6">Total 2.847 jiwa terdaftar</p>
                  
                  <div className="h-64 w-full flex items-center justify-center font-sans">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={genderData}
                          cx="50%"
                          cy="50%"
                          outerRadius={95}
                          dataKey="value"
                          label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                          labelLine={false}
                          className="font-semibold text-xs text-white"
                        >
                          <Cell fill={COLOR_GENDER_BOY} />
                          <Cell fill={COLOR_GENDER_GIRL} />
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Legend Table Custom */}
                <div className="mt-6 flex gap-4 w-full">
                  <div className="flex-1 bg-[#F5F7F6] p-3 rounded-xl border border-gray-150 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[#006A4E]" />
                      <span className="text-2xs font-semibold text-gray-700">Laki-laki</span>
                    </div>
                    <span className="text-2xs font-bold text-slate-800">1.423 <span className="font-light text-gray-400">50.0%</span></span>
                  </div>
                  <div className="flex-1 bg-[#F5F7F6] p-3 rounded-xl border border-gray-150 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[#10B981]" />
                      <span className="text-2xs font-semibold text-gray-700">Perempuan</span>
                    </div>
                    <span className="text-2xs font-bold text-slate-800">1.424 <span className="font-light text-gray-400">50.0%</span></span>
                  </div>
                </div>
              </div>

              {/* Card B: Agama */}
              <div className="bg-[#FFFFFF] border border-gray-200 rounded-2xl p-6 md:p-8 shadow-xs flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-md md:text-lg mb-1 text-[#1A1A1A]">
                    Distribusi Berdasarkan Agama
                  </h3>
                  <p className="text-2xs text-gray-500 font-light mb-6">Keberagaman kepercayaan masyarakat</p>
                  
                  <div className="h-64 w-full flex items-center justify-center font-sans">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={religionData}
                          cx="50%"
                          cy="50%"
                          outerRadius={95}
                          dataKey="value"
                          label={({ percent }) => (percent > 0.02 ? `${(percent * 100).toFixed(0)}%` : '')}
                          labelLine={false}
                          className="font-semibold text-xs text-white"
                        >
                          {religionData.map((entry, idx) => (
                            <Cell key={`cell-${idx}`} fill={COLORS_RELIGION[idx % COLORS_RELIGION.length]} />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Legend grid */}
                <div className="grid grid-cols-2 gap-3 mt-6">
                  {religionData.map((rel, idx) => (
                    <div key={rel.name} className="bg-[#F5F7F6] p-2.5 rounded-xl border border-gray-150 flex items-center justify-between">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS_RELIGION[idx % COLORS_RELIGION.length] }} />
                        <span className="text-2xs font-semibold text-gray-700 truncate">{rel.name}</span>
                      </div>
                      <span className="text-2xs font-bold text-slate-800 whitespace-nowrap">{rel.percentage}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Row 2: Age Demographics with progress bars */}
            <div className="bg-[#FFFFFF] border border-gray-200 rounded-2xl p-6 md:p-8 shadow-xs">
              <h3 className="font-bold text-md md:text-lg mb-1 text-[#1A1A1A]">
                Distribusi Berdasarkan Kelompok Usia
              </h3>
              <p className="text-2xs text-gray-500 font-light mb-8">Struktur umur penduduk Desa Sido Mulyo</p>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Left: Pie chart */}
                <div className="lg:col-span-5 h-64 w-full flex items-center justify-center font-sans">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={ageData}
                        cx="50%"
                        cy="50%"
                        outerRadius={95}
                        dataKey="value"
                        label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                        labelLine={false}
                        className="font-semibold text-xs text-white"
                      >
                        {ageData.map((entry, idx) => (
                          <Cell key={`cell-${idx}`} fill={COLORS_AGE[idx % COLORS_AGE.length]} />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* Right: Progress bars list with values */}
                <div className="lg:col-span-7 space-y-4">
                  {ageData.map((age, idx) => {
                    const maxValue = 743; // 15-29 has highest value
                    const barWidthPercent = (age.value / maxValue) * 100;
                    return (
                      <div key={age.name} className="flex flex-col gap-1.5">
                        <div className="flex justify-between items-center text-2xs md:text-xs">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS_AGE[idx % COLORS_AGE.length] }} />
                            <span className="font-semibold text-gray-700">{age.name}</span>
                          </div>
                          <span className="font-bold text-slate-800">
                            {age.value} <span className="font-normal text-gray-400">jiwa ({age.percentage})</span>
                          </span>
                        </div>
                        {/* Custom bar matching design */}
                        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                          <div 
                            className="h-full rounded-full transition-all duration-1000" 
                            style={{ 
                              width: `${barWidthPercent}%`, 
                              backgroundColor: COLORS_AGE[idx % COLORS_AGE.length] 
                            }} 
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>
            </div>

          </div>
        )}

        {/* ======================= TAB 2: SOSIAL EKONOMI ======================= */}
        {activeTab === 'sosial_ekonomi' && (
          <div className="space-y-8 animate-fade-in">
            
            {/* Grid 1: Jobs and Education Pie Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Pekerjaan */}
              <div className="bg-[#FFFFFF] border border-gray-200 rounded-2xl p-6 md:p-8 shadow-xs flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-md md:text-lg mb-1 text-[#1A1A1A]">
                    Distribusi Berdasarkan Pekerjaan
                  </h3>
                  <p className="text-2xs text-gray-500 font-light mb-6">Profil mata pencaharian warga</p>
                  
                  <div className="h-64 w-full flex items-center justify-center font-sans">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={jobData}
                          cx="50%"
                          cy="50%"
                          outerRadius={95}
                          dataKey="value"
                          label={({ percent }) => (percent > 0.05 ? `${(percent * 100).toFixed(0)}%` : '')}
                          labelLine={false}
                          className="font-semibold text-xs text-white"
                        >
                          {jobData.map((entry, idx) => (
                            <Cell key={`cell-${idx}`} fill={COLORS_JOBS[idx % COLORS_JOBS.length]} />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Legend list at bottom */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-6">
                  {jobData.map((job, idx) => (
                    <div key={job.name} className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS_JOBS[idx % COLORS_JOBS.length] }} />
                      <span className="text-[11px] md:text-xs font-semibold text-gray-700 truncate">{job.name}</span>
                      <span className="text-[10px] text-gray-400 font-bold">({job.percentage})</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pendidikan */}
              <div className="bg-[#FFFFFF] border border-gray-200 rounded-2xl p-6 md:p-8 shadow-xs flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-md md:text-lg mb-1 text-[#1A1A1A]">
                    Distribusi Berdasarkan Pendidikan
                  </h3>
                  <p className="text-2xs text-gray-500 font-light mb-6">Tingkat pendidikan terakhir penduduk</p>
                  
                  <div className="h-64 w-full flex items-center justify-center font-sans">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={educationData}
                          cx="50%"
                          cy="50%"
                          outerRadius={95}
                          dataKey="value"
                          label={({ percent }) => (percent > 0.05 ? `${(percent * 100).toFixed(0)}%` : '')}
                          labelLine={false}
                          className="font-semibold text-xs text-white"
                        >
                          {educationData.map((entry, idx) => (
                            <Cell key={`cell-${idx}`} fill={COLORS_EDUCATION[idx % COLORS_EDUCATION.length]} />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Legend list at bottom */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-6">
                  {educationData.map((edu, idx) => (
                    <div key={edu.name} className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS_EDUCATION[idx % COLORS_EDUCATION.length] }} />
                      <span className="text-[11px] md:text-xs font-semibold text-gray-700 truncate">{edu.name}</span>
                      <span className="text-[10px] text-gray-400 font-bold">({edu.percentage})</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Dusun Bar Chart */}
            <div className="bg-[#FFFFFF] border border-gray-200 rounded-2xl p-6 md:p-8 shadow-xs">
              <h3 className="font-bold text-md md:text-lg mb-1 text-[#1A1A1A]">
                Distribusi Penduduk Berdasarkan Dusun
              </h3>
              <p className="text-2xs text-gray-500 font-light mb-8">Persebaran penduduk di 5 dusun wilayah desa Sido Mulyo</p>

              <div className="h-80 w-full font-sans text-xs">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={dusunData}
                    margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                  >
                    <XAxis 
                      dataKey="name" 
                      stroke="#4B5563" 
                      tickLine={false}
                      style={{ fontSize: '11px', fontWeight: '500' }}
                    />
                    <YAxis 
                      stroke="#4B5563" 
                      tickLine={false}
                      style={{ fontSize: '11px', fontWeight: '500' }}
                    />
                    <Tooltip content={<CustomBarTooltip />} cursor={{ fill: 'rgba(0, 0, 0, 0.05)' }} />
                    <Bar 
                      dataKey="value" 
                      radius={[8, 8, 0, 0]}
                    >
                      {dusunData.map((entry, idx) => {
                        const colors = ['#006A4E', '#10B981', '#F59E0B', '#3B82F6', '#EF4444'];
                        return <Cell key={`cell-${idx}`} fill={colors[idx % colors.length]} />;
                      })}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Tenaga Kesehatan stats layout */}
            <div className="bg-[#FFFFFF] border border-gray-200 rounded-2xl p-6 md:p-8 shadow-xs">
              <h3 className="font-bold text-md md:text-lg mb-1 text-[#1A1A1A]">
                Jumlah Tenaga Kesehatan
              </h3>
              <p className="text-2xs text-gray-500 font-light mb-6">Sumber daya kesehatan yang tersedia di desa Sido Mulyo</p>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
                <div className="bg-[#F5F7F6] p-6 rounded-2xl border border-gray-150 shadow-inner flex flex-col justify-center">
                  <h4 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#006A4E] font-sans">3</h4>
                  <p className="text-xs font-semibold text-slate-700 mt-2">Bidan Desa</p>
                  <p className="text-4xs text-gray-400 mt-1 uppercase tracking-widest">Sertifikasi Praktik Aktif</p>
                </div>
                <div className="bg-[#F5F7F6] p-6 rounded-2xl border border-gray-150 shadow-inner flex flex-col justify-center">
                  <h4 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#006A4E] font-sans">2</h4>
                  <p className="text-xs font-semibold text-slate-700 mt-2">Perawat</p>
                  <p className="text-4xs text-gray-400 mt-1 uppercase tracking-widest">Pelayanan Kesehatan Umum</p>
                </div>
                <div className="bg-[#F5F7F6] p-6 rounded-2xl border border-gray-150 shadow-inner flex flex-col justify-center">
                  <h4 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#006A4E] font-sans">25</h4>
                  <p className="text-xs font-semibold text-slate-700 mt-2">Kader Posyandu</p>
                  <p className="text-4xs text-gray-400 mt-1 uppercase tracking-widest font-mono">Relawan Terlatih</p>
                </div>
                <div className="bg-[#F5F7F6] p-6 rounded-2xl border border-gray-150 shadow-inner flex flex-col justify-center">
                  <h4 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#006A4E] font-sans">1</h4>
                  <p className="text-xs font-semibold text-slate-700 mt-2">Dokter (Kunjungan)</p>
                  <p className="text-4xs text-gray-400 mt-1 uppercase tracking-widest font-mono">Puskesmas Mingguan</p>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ======================= TAB 3: SARANA PRASARANA ======================= */}
        {activeTab === 'sarana_prasarana' && (
          <div className="space-y-8 animate-fade-in">
            
            {/* Luas Wilayah Cards */}
            <div className="bg-[#FFFFFF] border border-gray-200 rounded-2xl p-6 md:p-8 shadow-xs">
              <h3 className="font-bold text-md md:text-lg mb-1 text-[#1A1A1A]">
                Informasi Geografis & Luas Wilayah
              </h3>
              <p className="text-2xs text-gray-500 font-light mb-8">Pemanfaatan lahan & pembagian tata ruang Desa Sido Mulyo</p>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                
                {/* Luas Total */}
                <div className="bg-[#F5F7F6] p-6 rounded-2xl border border-gray-150 flex flex-col items-center text-center">
                  <div className="p-3 bg-[#006A4E]/10 text-[#006A4E] rounded-full mb-3">
                    <MapPin size={22} />
                  </div>
                  <h4 className="text-lg md:text-xl font-extrabold text-slate-800">4,28 km²</h4>
                  <p className="text-3xs md:text-2xs text-gray-500 font-medium uppercase mt-1 tracking-wider">Luas Wilayah Total</p>
                </div>

                {/* Pertanian */}
                <div className="bg-[#F5F7F6] p-6 rounded-2xl border border-gray-150 flex flex-col items-center text-center">
                  <div className="p-3 bg-[#006A4E]/10 text-[#006A4E] rounded-full mb-3">
                    <Star size={22} className="text-[#006A4E]" />
                  </div>
                  <h4 className="text-lg md:text-xl font-extrabold text-slate-800">312 ha</h4>
                  <p className="text-3xs md:text-2xs text-gray-500 font-medium uppercase mt-1 tracking-wider">Lahan Pertanian</p>
                </div>

                {/* Pemukiman */}
                <div className="bg-[#F5F7F6] p-6 rounded-2xl border border-gray-150 flex flex-col items-center text-center">
                  <div className="p-3 bg-[#006A4E]/10 text-[#006A4E] rounded-full mb-3">
                    <Home size={22} className="text-[#006A4E]" />
                  </div>
                  <h4 className="text-lg md:text-xl font-extrabold text-slate-800">86 ha</h4>
                  <p className="text-3xs md:text-2xs text-gray-500 font-medium uppercase mt-1 tracking-wider">Lahan Pemukiman</p>
                </div>

                {/* Hutan */}
                <div className="bg-[#F5F7F6] p-6 rounded-2xl border border-gray-150 flex flex-col items-center text-center">
                  <div className="p-3 bg-[#006A4E]/10 text-[#006A4E] rounded-full mb-3">
                    <Milestone size={22} className="text-[#006A4E]" />
                  </div>
                  <h4 className="text-lg md:text-xl font-extrabold text-slate-800">30 ha</h4>
                  <p className="text-3xs md:text-2xs text-gray-500 font-medium uppercase mt-1 tracking-wider">Hutan & Perkebunan</p>
                </div>

              </div>
            </div>

            {/* Grid 2: Mini Infrastructure list */}
            <div className="bg-[#FFFFFF] border border-gray-200 rounded-2xl p-6 md:p-8 shadow-xs">
              <h3 className="font-bold text-md md:text-lg mb-1 text-[#1A1A1A]">
                Fasilitas & Infrastruktur Desa
              </h3>
              <p className="text-2xs text-gray-500 font-light mb-8">Pencatatan inventaris dan prasarana kemasyarakatan</p>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                
                <div className="p-4 bg-[#F5F7F6] border border-gray-150 rounded-xl flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#006A4E]/10 text-[#006A4E] flex items-center justify-center font-bold text-sm shrink-0">3</span>
                  <span className="text-2xs font-semibold text-gray-700">TK / PAUD</span>
                </div>

                <div className="p-4 bg-[#F5F7F6] border border-gray-150 rounded-xl flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#006A4E]/10 text-[#006A4E] flex items-center justify-center font-bold text-sm shrink-0">2</span>
                  <span className="text-2xs font-semibold text-gray-700">SD / MI</span>
                </div>

                <div className="p-4 bg-[#F5F7F6] border border-gray-150 rounded-xl flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#006A4E]/10 text-[#006A4E] flex items-center justify-center font-bold text-sm shrink-0">1</span>
                  <span className="text-2xs font-semibold text-gray-700">SMP / MTs</span>
                </div>

                <div className="p-4 bg-[#F5F7F6] border border-gray-150 rounded-xl flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#006A4E]/10 text-[#006A4E] flex items-center justify-center font-bold text-sm shrink-0">12</span>
                  <span className="text-2xs font-semibold text-gray-700">Masjid / Mushola</span>
                </div>

                <div className="p-4 bg-[#F5F7F6] border border-gray-150 rounded-xl flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#006A4E]/10 text-[#006A4E] flex items-center justify-center font-bold text-sm shrink-0">5</span>
                  <span className="text-2xs font-semibold text-gray-700">Posyandu</span>
                </div>

                <div className="p-4 bg-[#F5F7F6] border border-gray-150 rounded-xl flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#006A4E]/10 text-[#006A4E] flex items-center justify-center font-bold text-sm shrink-0">1</span>
                  <span className="text-2xs font-semibold text-gray-700">Polindes</span>
                </div>

                <div className="p-4 bg-[#F5F7F6] border border-gray-150 rounded-xl flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#006A4E]/10 text-[#006A4E] flex items-center justify-center font-bold text-xs shrink-0">18</span>
                  <span className="text-2xs font-semibold text-gray-700">Jalan Desa (km)</span>
                </div>

                <div className="p-4 bg-[#F5F7F6] border border-gray-150 rounded-xl flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#006A4E]/10 text-[#006A4E] flex items-center justify-center font-bold text-sm shrink-0">1</span>
                  <span className="text-2xs font-semibold text-gray-700">Kantor Desa</span>
                </div>

                <div className="p-4 bg-[#F5F7F6] border border-gray-150 rounded-xl flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#006A4E]/10 text-[#006A4E] flex items-center justify-center font-bold text-sm shrink-0">1</span>
                  <span className="text-2xs font-semibold text-gray-700">Balai Desa</span>
                </div>

                <div className="p-4 bg-[#F5F7F6] border border-gray-150 rounded-xl flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#006A4E]/10 text-[#006A4E] flex items-center justify-center font-bold text-sm shrink-0">2</span>
                  <span className="text-2xs font-semibold text-gray-700">Lapangan Samping</span>
                </div>

              </div>
            </div>

            {/* Pie charts for Sarana Pendidikan & Prasarana Kesehatan side-by-side */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Sarana Pendidikan */}
              <div className="bg-[#FFFFFF] border border-gray-200 rounded-2xl p-6 md:p-8 shadow-xs flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-md md:text-lg mb-1 text-[#1A1A1A]">
                    Sarana Pendidikan
                  </h3>
                  <p className="text-2xs text-gray-500 font-light mb-6">Fasilitas pendidikan yang tersedia</p>
                  
                  <div className="h-64 w-full flex items-center justify-center font-sans">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={educationFacilities}
                          cx="50%"
                          cy="50%"
                          outerRadius={95}
                          dataKey="value"
                          label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                          labelLine={false}
                          className="font-semibold text-xs text-white"
                        >
                          {educationFacilities.map((entry, idx) => (
                            <Cell key={`cell-${idx}`} fill={COLORS_FACILITIES[idx % COLORS_FACILITIES.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Legend list */}
                <div className="grid grid-cols-3 gap-2 mt-6">
                  {educationFacilities.map((fac, idx) => (
                    <div key={fac.name} className="bg-[#F5F7F6] p-2 rounded-xl border border-gray-150 flex flex-col items-center text-center">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: COLORS_FACILITIES[idx % COLORS_FACILITIES.length] }} />
                        <span className="text-3xs font-bold text-gray-700">{fac.name}</span>
                      </div>
                      <span className="text-2xs font-semibold text-slate-800 mt-0.5">{fac.value} Unit</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Prasarana Kesehatan */}
              <div className="bg-[#FFFFFF] border border-gray-200 rounded-2xl p-6 md:p-8 shadow-xs flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-md md:text-lg mb-1 text-[#1A1A1A]">
                    Prasarana Kesehatan
                  </h3>
                  <p className="text-2xs text-gray-500 font-light mb-6">Fasilitas layanan kesehatan warga</p>
                  
                  <div className="h-64 w-full flex items-center justify-center font-sans">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={healthFacilities}
                          cx="50%"
                          cy="50%"
                          outerRadius={95}
                          dataKey="value"
                          label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                          labelLine={false}
                          className="font-semibold text-xs text-white"
                        >
                          {healthFacilities.map((entry, idx) => (
                            <Cell key={`cell-${idx}`} fill={COLORS_FACILITIES[idx % COLORS_FACILITIES.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Legend list */}
                <div className="grid grid-cols-3 gap-2 mt-6">
                  {healthFacilities.map((fac, idx) => (
                    <div key={fac.name} className="bg-[#F5F7F6] p-2 rounded-xl border border-gray-150 flex flex-col items-center text-center">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: COLORS_FACILITIES[idx % COLORS_FACILITIES.length] }} />
                        <span className="text-3xs font-bold text-gray-700">{fac.name}</span>
                      </div>
                      <span className="text-2xs font-semibold text-slate-800 mt-0.5">{fac.value} Unit</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

      </section>

    </div>
  );
}
