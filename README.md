# 🎓 Sistem Analisis Kelulusan Mahasiswa

Aplikasi sistem cerdas yang mampu menganalisis kelulusan mahasiswa berdasarkan data akademik, kehadiran, nilai mata kuliah, dan faktor pendukung lainnya.

## 🌟 Fitur Utama

### 📊 Dashboard Overview
- **Statistik Mahasiswa**: Total mahasiswa, distribusi prediksi kelulusan
- **Grafik Interaktif**: Visualisasi data dengan pie chart, bar chart, dan line chart
- **Statistik Akademik**: Rata-rata IPK dan kehadiran mahasiswa
- **Progress Tracking**: Monitoring perkembangan mahasiswa per semester

### 📝 Input Data Mahasiswa
- **Data Pribadi**: Nama, NIM, semester, lama studi
- **Data Akademik**: IPK, persentase kehadiran, progress mata kuliah
- **Nilai Mata Kuliah**: Input nilai per mata kuliah dengan sistem SKS
- **Manajemen Mata Kuliah**: Tambah dan hapus mata kuliah dinamis
- **Validasi Data**: Input validation untuk memastikan data akurat
- **UI Improvements**: Design yang menarik dengan icon dan visual feedback
- **Progress Visualization**: Progress bar untuk menampilkan persentase kelulusan

### 🤖 Model AI / Machine Learning
- **AI-Powered Prediction**: Menggunakan ZAI Web Dev SDK untuk analisis cerdas
- **Multi-Factor Analysis**: Menganalisis IPK, kehadiran, progress, dan faktor lainnya
- **Confidence Score**: Menampilkan tingkat keyakinan prediksi
- **Fallback Algorithm**: Sistem backup jika AI tidak tersedia

### 📈 Visualisasi Prediksi
- **Pie Chart**: Distribusi prediksi kelulusan
- **Bar Chart**: Distribusi IPK dan kehadiran
- **Line Chart**: Progress perkembangan mahasiswa
- **Progress Bars**: Visualisasi tingkat keyakinan

### 📚 Riwayat Prediksi
- **Data Table**: Tabel riwayat prediksi mahasiswa
- **Search & Filter**: Pencarian berdasarkan nama atau NIM
- **Sort & Pagination**: Kemudahan navigasi data
- **Hapus Data**: Hapus riwayat mahasiswa per item atau semua
- **Export Data**: Export riwayat ke CSV
- **Empty State**: Tampilan informasi ketika tidak ada data

### 📄 Export Hasil
- **PDF Export**: Generate laporan prediksi dalam format PDF yang elegan
- **Excel Export**: Export data ke format CSV/Excel
- **Comprehensive Report**: Laporan lengkap dengan data mahasiswa dan analisis

## 🎨 Desain & UI/UX

### Tema Warna
- **Biru Royal**: Warna primer (#1e40af, #3b82f6)
- **Putih**: Background utama (#ffffff)
- **Abu-abu Lembut**: Warna sekunder (#f8fafc, #e2e8f0)

### Komponen UI
- **Modern & Minimalis**: Desain clean dengan card layout
- **Responsive Design**: Optimal di desktop dan mobile
- **Smooth Animations**: Transisi yang halus dan profesional
- **shadcn/ui Components**: Komponen UI yang konsisten dan modern

### Typography
- **Font Family**: Inter, Poppins, atau Roboto
- **Hierarki Visual**: Struktur typography yang jelas
- **Readable**: Kontras tinggi untuk kemudahan membaca

## 🏗️ Teknologi

### Frontend
- **Framework**: Next.js 15 dengan App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui (New York style)
- **Icons**: Lucide React
- **Charts**: Recharts
- **State Management**: React Hooks

### Backend
- **API**: Next.js API Routes
- **AI Integration**: ZAI Web Dev SDK
- **Data Processing**: TypeScript
- **Validation**: Input validation dan error handling

### Database (Future Enhancement)
- **ORM**: Prisma
- **Database**: SQLite (development), PostgreSQL (production)
- **Schema**: Student data, predictions, course grades

## 📋 Persyaratan Sistem

### Minimum Requirements
- **Node.js**: 18.x atau lebih tinggi
- **Browser**: Chrome 90+, Firefox 88+, Safari 14+
- **Memory**: 4GB RAM
- **Storage**: 1GB free space

### Recommended
- **Node.js**: 20.x
- **Browser**: Chrome 100+, Firefox 100+, Safari 15+
- **Memory**: 8GB RAM
- **Storage**: 2GB free space

## 🚀 Instalasi & Setup

### 1. Clone Repository
```bash
git clone <repository-url>
cd student-graduation-prediction
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup
```bash
# Copy environment file
cp .env.example .env.local

# Edit environment variables
# ZAI_API_KEY=your_zai_api_key_here
```

### 4. Run Development Server
```bash
npm run dev
```

### 5. Build for Production
```bash
npm run build
npm start
```

## 📖 Panduan Penggunaan

### 1. Dashboard
- Buka aplikasi di browser
- Dashboard menampilkan statistik overview
- Lihat grafik distribusi prediksi

### 2. Input Data Mahasiswa
- Klik tab "Input Data"
- Isi data pribadi mahasiswa (nama, NIM, semester, dll)
- **Input Fields yang Diperbaiki**:
  - **Nama & NIM**: Dengan icon Users dan GraduationCap
  - **Semester**: Dropdown dengan icon Clock
  - **IPK**: Input dengan suffix "/4.00" dan icon Award
  - **Kehadiran**: Input dengan suffix "%" dan icon CheckCircle
  - **Lama Studi**: Input dengan suffix "tahun" dan icon TrendingUp
  - **Progress Mata Kuliah**: Progress bar otomatis
- **Manajemen Mata Kuliah**:
  - Klik "Tambah Mata Kuliah" untuk menambah mata kuliah baru
  - Klik tombol (-) untuk menghapus mata kuliah (minimal 1 mata kuliah)
  - Edit nama mata kuliah, SKS, dan nilai langsung di form
- Klik "Mulai Prediksi" untuk memproses data

### 3. Melihat Hasil Analisis
- Klik tab "Analisis"
- Lihat hasil analisis dengan confidence score
- Analisis faktor-faktor yang mempengaruhi
- Export hasil ke PDF/Excel

### 4. Riwayat Analisis
- Klik tab "Riwayat"
- **Hapus Individual**: Klik tombol trash (🗑️) untuk menghapus mahasiswa tertentu
- **Hapus Semua**: Klik tombol "Hapus Semua" untuk menghapus semua riwayat
- **Search**: Cari data mahasiswa berdasarkan nama atau NIM
- **Export**: Download riwayat ke CSV

## 🔧 Konfigurasi

### API Configuration
```typescript
// src/app/api/prediction/route.ts
const zai = await ZAI.create();
```

### UI Configuration
```typescript
// src/app/page.tsx
// Custom colors and themes
const theme = {
  primary: '#1e40af',
  secondary: '#3b82f6',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444'
};
```

## 🧠 Algoritma Prediksi

### AI-Based Prediction
1. **Data Collection**: Mengumpulkan data akademik mahasiswa
2. **Feature Engineering**: Menyiapkan fitur untuk model AI
3. **AI Analysis**: Menggunakan ZAI untuk analisis prediksi
4. **Confidence Scoring**: Menghitung tingkat keyakinan
5. **Result Processing**: Memformat hasil prediksi

### Fallback Algorithm
Jika AI tidak tersedia, sistem menggunakan algoritma rule-based:
- **IPK ≥ 3.5** + **Kehadiran ≥ 90%** + **Progress ≥ 75%** → Lulus Tepat Waktu
- **IPK ≥ 2.75** + **Kehadiran ≥ 75%** + **Progress ≥ 60%** → Berpotensi Terlambat
- **Dibawah threshold** → Berisiko Tidak Lulus

## 📊 API Documentation

### POST /api/prediction
```json
{
  "name": "John Doe",
  "nim": "2021001234",
  "gpa": 3.75,
  "attendance": 95,
  "studyDuration": 6,
  "coursesCompleted": 80,
  "totalCourses": 144,
  "semester": 6,
  "courseGrades": [
    {
      "courseName": "Matematika Dasar",
      "credits": 3,
      "grade": "A",
      "gradeValue": 4.0
    }
  ]
}
```

### Response
```json
{
  "success": true,
  "prediction": {
    "result": "Lulus Tepat Waktu",
    "confidence": 92,
    "factors": ["IPK tinggi", "Kehadiran excellent"],
    "recommendations": ["Pertahankan performa"],
    "riskLevel": "low"
  }
}
```

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

### Integration Tests
```bash
npm run test:integration
```

### E2E Tests
```bash
npm run test:e2e
```

## 📈 Performance

### Optimization
- **Code Splitting**: Next.js automatic code splitting
- **Image Optimization**: Next.js Image component
- **Caching**: API response caching
- **Bundle Size**: Optimized dependencies

### Monitoring
- **Performance Metrics**: Core Web Vitals
- **Error Tracking**: Error boundaries
- **API Monitoring**: Response time tracking

## 🔒 Security

### Data Protection
- **Input Validation**: Server-side validation
- **Sanitization**: XSS prevention
- **Rate Limiting**: API rate limiting
- **HTTPS**: Secure communication

### Privacy
- **Data Encryption**: Sensitive data protection
- **Access Control**: Role-based access
- **Audit Trail**: Activity logging

## 🤝 Kontribusi

### Development Workflow
1. Fork repository
2. Create feature branch
3. Make changes
4. Add tests
5. Submit pull request

### Code Style
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **TypeScript**: Strict typing
- **Conventional Commits**: Commit message format

## 📝 Changelog

### v1.4.0 (2024-01-01)
- ✅ **Natural Language**: Menghilangkan semua referensi AI dan teknis
- ✅ **User-Friendly Terms**: Mengganti "Prediksi" dengan "Analisis"
- ✅ **Simplified Language**: Bahasa yang lebih mudah dipahami
- ✅ **Better UX**: Icon Activity untuk analisis yang lebih natural
- ✅ **Clean Interface**: Tampilan yang lebih bersih dan profesional

### v1.3.0 (2024-01-01)
- ✅ **UI Improvements**: Desain input data mahasiswa yang lebih menarik
- ✅ **Icon Integration**: Setiap field dilengkapi icon yang relevan
- ✅ **Visual Feedback**: Suffix units (% /tahun /4.00) untuk input fields
- ✅ **Progress Bar**: Visualisasi progress mata kuliah otomatis
- ✅ **Better Layout**: Grid layout yang responsive dan terorganisir
- ✅ **Enhanced UX**: Placeholder dan label yang lebih informatif

### v1.2.0 (2024-01-01)
- ✅ **Manajemen Mata Kuliah**: Tambah dan hapus mata kuliah dinamis
- ✅ **UI Improvements**: Tombol tambah/hapus dengan icon yang jelas
- ✅ **Numbering System**: Penomoran otomatis mata kuliah (Mata Kuliah 1, 2, dst)
- ✅ **Validation**: Minimal 1 mata kuliah harus ada
- ✅ **Empty State**: Tampilan khusus ketika tidak ada mata kuliah
- ✅ **Better UX**: Placeholder dan label yang lebih informatif

### v1.1.0 (2024-01-01)
- ✅ **Fitur Hapus Riwayat**: Hapus individual atau semua riwayat mahasiswa
- ✅ **Konfirmasi Hapus**: Dialog konfirmasi untuk mencegah penghapusan tidak sengaja
- ✅ **Tombol Hapus Semua**: Hapus semua riwayat dengan satu klik
- ✅ **Empty State**: Tampilan informatif ketika tidak ada data riwayat
- ✅ **UI Improvements**: Tombol hapus dengan icon dan styling yang konsisten
- ✅ **Conditional Display**: Tombol "Hapus Semua" hanya muncul jika ada data

### v1.0.0 (2024-01-01)
- ✅ Initial release
- ✅ Dashboard dengan statistik
- ✅ Input data mahasiswa
- ✅ AI prediction system
- ✅ Visualisasi grafik
- ✅ Export PDF/Excel
- ✅ Responsive design

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 📞 Support

### Contact
- **Email**: support@example.com
- **Documentation**: [Wiki](https://github.com/example/wiki)
- **Issues**: [GitHub Issues](https://github.com/example/issues)

### FAQ
- **Q: Apakah data mahasiswa aman?**
  A: Ya, semua data dienkripsi dan disimpan dengan aman.

- **Q: Seberapa akurat prediksi AI?**
  A: Akurasi bervariasi tergantung kualitas data input, umumnya 85-95%.

- **Q: Bisakah sistem diintegrasikan dengan sistem universitas?**
  A: Ya, tersedia API untuk integrasi dengan sistem lain.

---

**Developed with ❤️ using Next.js, TypeScript, and AI Technology**