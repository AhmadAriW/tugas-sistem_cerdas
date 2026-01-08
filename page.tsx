'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  Sparkles, 
  TrendingUp, 
  Users, 
  Award, 
  BarChart3, 
  Download, 
  Search,
  Filter,
  GraduationCap,
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
  PieChart,
  Activity,
  Trash2,
  Trash,
  Plus,
  Minus,
  Star,
  Target,
  Zap,
  BookOpen,
  Calendar
} from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart as RePieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface Student {
  id: string;
  name: string;
  nim: string;
  gpa: number;
  attendance: number;
  studyDuration: number;
  coursesCompleted: number;
  totalCourses: number;
  prediction: 'Lulus Tepat Waktu' | 'Berpotensi Terlambat' | 'Berisiko Tidak Lulus';
  confidence: number;
  semester: number;
}

interface CourseGrade {
  courseName: string;
  credits: number;
  grade: string;
  gradeValue: number;
}

export default function StudentGraduationPrediction() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [students, setStudents] = useState<Student[]>([]);
  const [currentStudent, setCurrentStudent] = useState({
    name: '',
    nim: '',
    gpa: 0,
    attendance: 0,
    studyDuration: 0,
    coursesCompleted: 0,
    totalCourses: 144,
    semester: 1
  });
  const [courseGrades, setCourseGrades] = useState<CourseGrade[]>([
    { courseName: 'Matematika Dasar', credits: 3, grade: 'A', gradeValue: 4.0 },
    { courseName: 'Fisika Dasar', credits: 3, grade: 'B+', gradeValue: 3.5 },
    { courseName: 'Algoritma Pemrograman', credits: 4, grade: 'A-', gradeValue: 3.7 },
    { courseName: 'Basis Data', credits: 3, grade: 'B', gradeValue: 3.0 },
    { courseName: 'Jaringan Komputer', credits: 3, grade: 'B+', gradeValue: 3.5 }
  ]);
  const [prediction, setPrediction] = useState<{
    result: string;
    confidence: number;
    factors: string[];
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data for demonstration
  useEffect(() => {
    const mockStudents: Student[] = [
      {
        id: '1',
        name: 'Ahmad Rizki Pratama',
        nim: '2021001234',
        gpa: 3.75,
        attendance: 95,
        studyDuration: 6,
        coursesCompleted: 80,
        totalCourses: 144,
        prediction: 'Lulus Tepat Waktu',
        confidence: 92,
        semester: 6
      },
      {
        id: '2',
        name: 'Siti Nurhaliza',
        nim: '2021001235',
        gpa: 3.25,
        attendance: 85,
        studyDuration: 6,
        coursesCompleted: 65,
        totalCourses: 144,
        prediction: 'Berpotensi Terlambat',
        confidence: 78,
        semester: 6
      },
      {
        id: '3',
        name: 'Budi Santoso',
        nim: '2021001236',
        gpa: 2.75,
        attendance: 70,
        studyDuration: 6,
        coursesCompleted: 50,
        totalCourses: 144,
        prediction: 'Berisiko Tidak Lulus',
        confidence: 85,
        semester: 6
      },
      {
        id: '4',
        name: 'Diana Putri',
        nim: '2021001237',
        gpa: 3.85,
        attendance: 98,
        studyDuration: 4,
        coursesCompleted: 90,
        totalCourses: 144,
        prediction: 'Lulus Tepat Waktu',
        confidence: 96,
        semester: 8
      },
      {
        id: '5',
        name: 'Eko Prasetyo',
        nim: '2021001238',
        gpa: 2.95,
        attendance: 88,
        studyDuration: 5,
        coursesCompleted: 72,
        totalCourses: 144,
        prediction: 'Berpotensi Terlambat',
        confidence: 82,
        semester: 10
      },
      {
        id: '6',
        name: 'Fitri Handayani',
        nim: '2021001239',
        gpa: 3.45,
        attendance: 92,
        studyDuration: 4,
        coursesCompleted: 85,
        totalCourses: 144,
        prediction: 'Lulus Tepat Waktu',
        confidence: 88,
        semester: 8
      },
      {
        id: '7',
        name: 'Gunawan Wijaya',
        nim: '2021001240',
        gpa: 2.45,
        attendance: 65,
        studyDuration: 6,
        coursesCompleted: 45,
        totalCourses: 144,
        prediction: 'Berisiko Tidak Lulus',
        confidence: 90,
        semester: 12
      },
      {
        id: '8',
        name: 'Hana Permata',
        nim: '2021001241',
        gpa: 3.65,
        attendance: 94,
        studyDuration: 3,
        coursesCompleted: 75,
        totalCourses: 144,
        prediction: 'Lulus Tepat Waktu',
        confidence: 94,
        semester: 6
      }
    ];
    setStudents(mockStudents);
  }, []);

  const handleAddCourse = () => {
    setCourseGrades([...courseGrades, { courseName: '', credits: 3, grade: 'B', gradeValue: 3.0 }]);
  };

  const handleRemoveCourse = (index: number) => {
    if (courseGrades.length > 1) {
      const newGrades = [...courseGrades];
      newGrades.splice(index, 1);
      setCourseGrades(newGrades);
    } else {
      alert('Minimal harus ada satu mata kuliah');
    }
  };

  const handleCourseChange = (index: number, field: keyof CourseGrade, value: string | number) => {
    const newGrades = [...courseGrades];
    
    if (field === 'courseName') {
      newGrades[index].courseName = value as string;
    } else if (field === 'credits') {
      newGrades[index].credits = parseInt(value as string) || 1;
    } else if (field === 'grade') {
      newGrades[index].grade = value as string;
      const gradeValues: { [key: string]: number } = {
        'A': 4.0, 'A-': 3.7, 'B+': 3.5, 'B': 3.0, 'B-': 2.7,
        'C+': 2.5, 'C': 2.0, 'D': 1.0, 'E': 0.0
      };
      newGrades[index].gradeValue = gradeValues[value as string];
    }
    
    setCourseGrades(newGrades);
  };

  const handleAnalyze = async () => {
    if (!currentStudent.name || !currentStudent.nim) {
      alert('Mohon lengkapi nama dan NIM mahasiswa terlebih dahulu');
      return;
    }

    if (currentStudent.gpa === 0 && currentStudent.attendance === 0) {
      alert('Mohon masukkan IPK atau persentase kehadiran mahasiswa');
      return;
    }

    setIsLoading(true);
    
    try {
      // Calculate additional metrics
      const totalCredits = courseGrades.reduce((sum, course) => sum + course.credits, 0);
      const weightedGPA = courseGrades.reduce((sum, course) => sum + (course.gradeValue * course.credits), 0) / totalCredits;
      
      // Prepare data for analysis
      const studentData = {
        name: currentStudent.name,
        nim: currentStudent.nim,
        gpa: currentStudent.gpa || weightedGPA,
        attendance: currentStudent.attendance || 85, // Default attendance if not provided
        studyDuration: currentStudent.studyDuration || (currentStudent.semester / 2), // Estimate if not provided
        coursesCompleted: currentStudent.coursesCompleted || Math.floor((currentStudent.semester / 8) * 144), // Estimate if not provided
        totalCourses: currentStudent.totalCourses || 144,
        semester: currentStudent.semester,
        courseGrades: courseGrades
      };

      // Call prediction analysis service
      const response = await fetch('/api/prediction', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(studentData),
      });

      if (!response.ok) {
        throw new Error('Analisis gagal');
      }

      const data = await response.json();
      
      if (data.success) {
        setPrediction({
          result: data.prediction.result,
          confidence: data.prediction.confidence,
          factors: data.prediction.factors
        });
        
        // Add to students list
        const newStudent: Student = {
          id: Date.now().toString(),
          name: currentStudent.name,
          nim: currentStudent.nim,
          gpa: currentStudent.gpa || weightedGPA,
          attendance: currentStudent.attendance || 85,
          studyDuration: currentStudent.studyDuration || (currentStudent.semester / 2),
          coursesCompleted: currentStudent.coursesCompleted || Math.floor((currentStudent.semester / 8) * 144),
          totalCourses: currentStudent.totalCourses || 144,
          prediction: data.prediction.result,
          confidence: data.prediction.confidence,
          semester: currentStudent.semester
        };
        setStudents([...students, newStudent]);
        
        // Switch to prediction tab to show results
        setActiveTab('prediction');
      } else {
        throw new Error(data.error || 'Terjadi kesalahan');
      }
    } catch (error) {
      console.error('Analysis error:', error);
      
      // Fallback to client-side analysis
      const gpa = currentStudent.gpa || courseGrades.reduce((sum, course) => sum + course.gradeValue, 0) / courseGrades.length;
      const attendance = currentStudent.attendance || 85;
      const completionRate = ((currentStudent.coursesCompleted || Math.floor((currentStudent.semester / 8) * 144)) / (currentStudent.totalCourses || 144)) * 100;
      
      let result = '';
      let confidence = 0;
      const factors: string[] = [];
      
      if (gpa >= 3.5 && attendance >= 90 && completionRate >= 75) {
        result = 'Lulus Tepat Waktu';
        confidence = Math.min(95, 70 + (gpa * 5) + (attendance / 10) + (completionRate / 10));
        factors.push('IPK tinggi', 'Kehadiran excellent', 'Progress mata kuliah baik');
      } else if (gpa >= 2.75 && attendance >= 75 && completionRate >= 60) {
        result = 'Berpotensi Terlambat';
        confidence = Math.min(85, 50 + (gpa * 5) + (attendance / 15) + (completionRate / 15));
        factors.push('IPK sedang', 'Kehadiran cukup', 'Perlu meningkatkan percepatan');
      } else {
        result = 'Berisiko Tidak Lulus';
        confidence = Math.min(90, 60 + (attendance / 10) + (completionRate / 10));
        factors.push('IPK rendah', 'Kehadiran kurang', 'Progress mata kuliah terlambat');
      }
      
      setPrediction({ result, confidence, factors });
      
      // Add to students list
      const newStudent: Student = {
        id: Date.now().toString(),
        name: currentStudent.name,
        nim: currentStudent.nim,
        gpa: gpa,
        attendance: attendance,
        studyDuration: currentStudent.studyDuration || (currentStudent.semester / 2),
        coursesCompleted: currentStudent.coursesCompleted || Math.floor((currentStudent.semester / 8) * 144),
        totalCourses: currentStudent.totalCourses || 144,
        prediction: result,
        confidence: confidence,
        semester: currentStudent.semester
      };
      setStudents([...students, newStudent]);
      
      // Switch to prediction tab to show results
      setActiveTab('prediction');
    } finally {
      setIsLoading(false);
    }
  };

  const getPredictionColor = (prediction: string) => {
    switch (prediction) {
      case 'Lulus Tepat Waktu':
        return 'text-emerald-700 bg-emerald-50 border-emerald-200';
      case 'Berpotensi Terlambat':
        return 'text-amber-700 bg-amber-50 border-amber-200';
      case 'Berisiko Tidak Lulus':
        return 'text-rose-700 bg-rose-50 border-rose-200';
      default:
        return 'text-slate-700 bg-slate-50 border-slate-200';
    }
  };

  const getPredictionIcon = (prediction: string) => {
    switch (prediction) {
      case 'Lulus Tepat Waktu':
        return <CheckCircle className="w-5 h-5 text-emerald-600" />;
      case 'Berpotensi Terlambat':
        return <AlertCircle className="w-5 h-5 text-amber-600" />;
      case 'Berisiko Tidak Lulus':
        return <XCircle className="w-5 h-5 text-rose-600" />;
      default:
        return <Clock className="w-5 h-5 text-slate-600" />;
    }
  };

  const handleExport = async (format: 'pdf' | 'excel') => {
    if (!prediction || !currentStudent.name || !currentStudent.nim) {
      alert('Mohon lakukan prediksi terlebih dahulu');
      return;
    }

    try {
      const exportData = {
        student: currentStudent,
        prediction: prediction,
        courseGrades: courseGrades
      };

      const response = await fetch(`/api/export?format=${format}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(exportData),
      });

      if (!response.ok) {
        throw new Error('Export gagal');
      }

      // Get the blob from the response
      const blob = await response.blob();
      
      // Create a download link
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `prediksi-kelulusan-${currentStudent.nim}.${format === 'excel' ? 'csv' : 'html'}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

    } catch (error) {
      console.error('Export error:', error);
      alert('Export gagal. Silakan coba lagi.');
    }
  };

  const handleDeleteStudent = (studentId: string) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus riwayat mahasiswa ini?')) {
      setStudents(students.filter(student => student.id !== studentId));
    }
  };

  const handleClearAllHistory = () => {
    if (window.confirm('Apakah Anda yakin ingin menghapus semua riwayat prediksi?')) {
      setStudents([]);
    }
  };

  const handleExportHistory = async () => {
    try {
      // Create CSV content for history
      const csvContent = [
        ['Nama', 'NIM', 'Semester', 'IPK', 'Kehadiran', 'Prediksi', 'Akurasi'],
        ...filteredStudents.map(student => [
          student.name,
          student.nim,
          student.semester.toString(),
          student.gpa.toFixed(2),
          `${student.attendance}%`,
          student.prediction,
          `${student.confidence}%`
        ])
      ];

      const csvString = csvContent.map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
      
      // Create download
      const blob = new Blob([csvString], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `riwayat-prediksi-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

    } catch (error) {
      console.error('Export history error:', error);
      alert('Export riwayat gagal. Silakan coba lagi.');
    }
  };

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.nim.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    totalStudents: students.length,
    onTimeGraduation: students.filter(s => s.prediction === 'Lulus Tepat Waktu').length,
    delayedGraduation: students.filter(s => s.prediction === 'Berpotensi Terlambat').length,
    atRiskStudents: students.filter(s => s.prediction === 'Berisiko Tidak Lulus').length,
    averageGPA: students.reduce((acc, s) => acc + s.gpa, 0) / students.length || 0,
    averageAttendance: students.reduce((acc, s) => acc + s.attendance, 0) / students.length || 0
  };

  // Data for charts
  const predictionDistribution = [
    { name: 'Lulus Tepat Waktu', value: stats.onTimeGraduation, color: '#10b981' },
    { name: 'Berpotensi Terlambat', value: stats.delayedGraduation, color: '#f59e0b' },
    { name: 'Berisiko Tidak Lulus', value: stats.atRiskStudents, color: '#ef4444' }
  ];

  const gpaDistribution = [
    { range: '3.5-4.0', count: students.filter(s => s.gpa >= 3.5).length },
    { range: '3.0-3.5', count: students.filter(s => s.gpa >= 3.0 && s.gpa < 3.5).length },
    { range: '2.5-3.0', count: students.filter(s => s.gpa >= 2.5 && s.gpa < 3.0).length },
    { range: '2.0-2.5', count: students.filter(s => s.gpa >= 2.0 && s.gpa < 2.5).length },
    { range: '< 2.0', count: students.filter(s => s.gpa < 2.0).length }
  ];

  const attendanceDistribution = [
    { range: '90-100%', count: students.filter(s => s.attendance >= 90).length },
    { range: '80-90%', count: students.filter(s => s.attendance >= 80 && s.attendance < 90).length },
    { range: '70-80%', count: students.filter(s => s.attendance >= 70 && s.attendance < 80).length },
    { range: '60-70%', count: students.filter(s => s.attendance >= 60 && s.attendance < 70).length },
    { range: '< 60%', count: students.filter(s => s.attendance < 60).length }
  ];

  const semesterProgress = students.slice(0, 6).map(s => ({
    name: s.name.split(' ')[0],
    semester: s.semester,
    gpa: s.gpa,
    attendance: s.attendance
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-slate-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl shadow-lg">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Sistem Analisis Kelulusan
                </h1>
                <p className="text-sm text-slate-600 mt-1">Sistem Cerdas Analisis Kelulusan Mahasiswa</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-0 shadow-lg">
                <GraduationCap className="w-4 h-4 mr-1" />
                Smart Campus
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white/80 backdrop-blur-sm border border-slate-200/50 p-1 rounded-xl shadow-lg">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-600 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg transition-all duration-300">
              <BarChart3 className="w-4 h-4 mr-2" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="input" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-600 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg transition-all duration-300">
              <Users className="w-4 h-4 mr-2" />
              Input Data
            </TabsTrigger>
            <TabsTrigger value="analysis" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-600 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg transition-all duration-300">
              <Target className="w-4 h-4 mr-2" />
              Analisis
            </TabsTrigger>
            <TabsTrigger value="history" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-600 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg transition-all duration-300">
              <Clock className="w-4 h-4 mr-2" />
              Riwayat
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{stats.totalStudents}</div>
                  <p className="text-sm text-slate-600 mt-1">Total Mahasiswa</p>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">{stats.onTimeGraduation}</div>
                  <p className="text-sm text-slate-600 mt-1">Lulus Tepat Waktu</p>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <AlertCircle className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">{stats.delayedGraduation}</div>
                  <p className="text-sm text-slate-600 mt-1">Berpotensi Terlambat</p>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <XCircle className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">{stats.atRiskStudents}</div>
                  <p className="text-sm text-slate-600 mt-1">Berisiko Tidak Lulus</p>
                </CardContent>
              </Card>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Distribusi Prediksi Kelulusan</CardTitle>
                  <CardDescription className="text-slate-600">Visualisasi hasil prediksi mahasiswa</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RePieChart>
                      <Pie
                        data={predictionDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {predictionDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </RePieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Distribusi IPK</CardTitle>
                  <CardDescription className="text-slate-600">Sebaran nilai IPK mahasiswa</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={gpaDistribution}>
                      <defs>
                        <linearGradient id="emeraldGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#059669" stopOpacity={0.6}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="range" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="url(#emeraldGradient)" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">Kehadiran Mahasiswa</CardTitle>
                  <CardDescription className="text-slate-600">Persentase kehadiran per kategori</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={attendanceDistribution}>
                      <defs>
                        <linearGradient id="amberGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#d97706" stopOpacity={0.6}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="range" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="url(#amberGradient)" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Progress Semester</CardTitle>
                  <CardDescription className="text-slate-600">Perkembangan akademik mahasiswa</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={semesterProgress}>
                      <defs>
                        <linearGradient id="indigoGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.6}/>
                        </linearGradient>
                        <linearGradient id="emeraldLineGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#059669" stopOpacity={0.6}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="gpa" stroke="url(#indigoGradient)" name="IPK" strokeWidth={3} />
                      <Line type="monotone" dataKey="attendance" stroke="url(#emeraldLineGradient)" name="Kehadiran" strokeWidth={3} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Additional Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Statistik Akademik</CardTitle>
                  <CardDescription className="text-slate-600">Rata-rata performa mahasiswa</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-600">Rata-rata IPK</span>
                      <span className="font-semibold text-slate-900">{stats.averageGPA.toFixed(2)}</span>
                    </div>
                    <Progress value={stats.averageGPA * 25} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-600">Rata-rata Kehadiran</span>
                      <span className="font-semibold text-slate-900">{stats.averageAttendance.toFixed(1)}%</span>
                    </div>
                    <Progress value={stats.averageAttendance} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Distribusi Prediksi</CardTitle>
                  <CardDescription className="text-slate-600">Persentase hasil prediksi kelulusan</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-emerald-600 font-medium">Lulus Tepat Waktu</span>
                      <span className="font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                        {((stats.onTimeGraduation / stats.totalStudents) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <Progress value={(stats.onTimeGraduation / stats.totalStudents) * 100} className="h-3 bg-emerald-100" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-amber-600 font-medium">Berpotensi Terlambat</span>
                      <span className="font-semibold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                        {((stats.delayedGraduation / stats.totalStudents) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <Progress value={(stats.delayedGraduation / stats.totalStudents) * 100} className="h-3 bg-amber-100" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-rose-600 font-medium">Berisiko Tidak Lulus</span>
                      <span className="font-semibold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
                        {((stats.atRiskStudents / stats.totalStudents) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <Progress value={(stats.atRiskStudents / stats.totalStudents) * 100} className="h-3 bg-rose-100" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Input Data Tab */}
          <TabsContent value="input" className="space-y-6">
            <div className="flex justify-end">
              <Button
                onClick={handleAnalyze}
                disabled={isLoading}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg transition-all duration-300 hover:shadow-xl"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Menganalisis...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 mr-2" />
                    Mulai Analisis
                  </>
                )}
              </Button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Data Mahasiswa</CardTitle>
                  <CardDescription className="text-slate-600">Masukkan informasi dasar mahasiswa</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" className="text-sm font-medium text-slate-700 flex items-center">
                        <Users className="w-4 h-4 mr-2 text-indigo-600" />
                        Nama Lengkap
                      </Label>
                      <Input
                        id="name"
                        value={currentStudent.name}
                        onChange={(e) => setCurrentStudent({...currentStudent, name: e.target.value})}
                        placeholder="Masukkan nama mahasiswa"
                        className="mt-1 border-slate-300 focus:border-indigo-500 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <Label htmlFor="nim" className="text-sm font-medium text-slate-700 flex items-center">
                        <GraduationCap className="w-4 h-4 mr-2 text-blue-600" />
                        NIM
                      </Label>
                      <Input
                        id="nim"
                        value={currentStudent.nim}
                        onChange={(e) => setCurrentStudent({...currentStudent, nim: e.target.value})}
                        placeholder="Masukkan NIM"
                        className="mt-1 border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="semester" className="text-sm font-medium text-slate-700 flex items-center">
                        <Clock className="w-4 h-4 mr-2 text-blue-600" />
                        Semester
                      </Label>
                      <Select value={currentStudent.semester.toString()} onValueChange={(value) => setCurrentStudent({...currentStudent, semester: parseInt(value)})}>
                        <SelectTrigger className="mt-1 border-slate-300 focus:border-blue-500 focus:ring-blue-500">
                          <SelectValue placeholder="Pilih semester" />
                        </SelectTrigger>
                        <SelectContent>
                          {[1,2,3,4,5,6,7,8].map(sem => (
                            <SelectItem key={sem} value={sem.toString()}>Semester {sem}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="gpa" className="text-sm font-medium text-slate-700 flex items-center">
                        <Award className="w-4 h-4 mr-2 text-blue-600" />
                        IPK Saat Ini
                      </Label>
                      <div className="relative">
                        <Input
                          id="gpa"
                          type="number"
                          step="0.01"
                          min="0"
                          max="4"
                          value={currentStudent.gpa}
                          onChange={(e) => setCurrentStudent({...currentStudent, gpa: parseFloat(e.target.value) || 0})}
                          placeholder="0.00 - 4.00"
                          className="mt-1 border-slate-300 focus:border-blue-500 focus:ring-blue-500 pr-12"
                        />
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-slate-500">
                          /4.00
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="attendance" className="text-sm font-medium text-slate-700 flex items-center">
                        <CheckCircle className="w-4 h-4 mr-2 text-blue-600" />
                        Persentase Kehadiran
                      </Label>
                      <div className="relative">
                        <Input
                          id="attendance"
                          type="number"
                          min="0"
                          max="100"
                          value={currentStudent.attendance}
                          onChange={(e) => setCurrentStudent({...currentStudent, attendance: parseInt(e.target.value) || 0})}
                          placeholder="0 - 100"
                          className="mt-1 border-slate-300 focus:border-blue-500 focus:ring-blue-500 pr-8"
                        />
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-slate-500">
                          %
                        </div>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="studyDuration" className="text-sm font-medium text-slate-700 flex items-center">
                        <TrendingUp className="w-4 h-4 mr-2 text-blue-600" />
                        Lama Studi
                      </Label>
                      <div className="relative">
                        <Input
                          id="studyDuration"
                          type="number"
                          min="0"
                          max="8"
                          value={currentStudent.studyDuration}
                          onChange={(e) => setCurrentStudent({...currentStudent, studyDuration: parseInt(e.target.value) || 0})}
                          placeholder="0 - 8"
                          className="mt-1 border-slate-300 focus:border-blue-500 focus:ring-blue-500 pr-12"
                        />
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-slate-500">
                          tahun
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-slate-700 flex items-center mb-3">
                      <BarChart3 className="w-4 h-4 mr-2 text-blue-600" />
                      Progress Mata Kuliah
                    </Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="completed" className="text-xs font-medium text-slate-600">Mata Kuliah Selesai</Label>
                        <Input
                          id="completed"
                          type="number"
                          min="0"
                          value={currentStudent.coursesCompleted}
                          onChange={(e) => setCurrentStudent({...currentStudent, coursesCompleted: parseInt(e.target.value) || 0})}
                          placeholder="0"
                          className="mt-1 border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <Label htmlFor="total" className="text-xs font-medium text-slate-600">Total Mata Kuliah</Label>
                        <Input
                          id="total"
                          type="number"
                          min="0"
                          value={currentStudent.totalCourses}
                          onChange={(e) => setCurrentStudent({...currentStudent, totalCourses: parseInt(e.target.value) || 0})}
                          placeholder="0"
                          className="mt-1 border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    {currentStudent.totalCourses > 0 && (
                      <div className="mt-3">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-slate-600">Progress Kelulusan</span>
                          <span className="font-semibold text-slate-900">
                            {((currentStudent.coursesCompleted / currentStudent.totalCourses) * 100).toFixed(1)}%
                          </span>
                        </div>
                        <Progress value={(currentStudent.coursesCompleted / currentStudent.totalCourses) * 100} className="h-3" />
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle className="text-lg font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Nilai Mata Kuliah</CardTitle>
                      <CardDescription className="text-slate-600">Masukkan nilai per mata kuliah</CardDescription>
                    </div>
                    <Button
                      onClick={handleAddCourse}
                      variant="outline"
                      size="sm"
                      className="border-indigo-200 text-indigo-600 hover:bg-indigo-50 transition-all duration-300"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Tambah Mata Kuliah
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {courseGrades.map((course, index) => (
                      <div key={index} className="p-3 border border-slate-200 rounded-lg bg-slate-50">
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-sm font-medium text-slate-700">Mata Kuliah {index + 1}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-rose-200 text-rose-600 hover:bg-rose-50 transition-all duration-300 h-8 w-8 p-0"
                            onClick={() => handleRemoveCourse(index)}
                            disabled={courseGrades.length === 1}
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <div>
                            <Label className="text-xs font-medium text-slate-600">Nama Mata Kuliah</Label>
                            <Input
                              value={course.courseName}
                              onChange={(e) => handleCourseChange(index, 'courseName', e.target.value)}
                              placeholder="Contoh: Matematika Dasar"
                              className="mt-1 h-8 text-sm border-slate-300"
                            />
                          </div>
                          <div>
                            <Label className="text-xs font-medium text-slate-600">SKS</Label>
                            <Input
                              type="number"
                              min="1"
                              max="6"
                              value={course.credits}
                              onChange={(e) => handleCourseChange(index, 'credits', e.target.value)}
                              className="mt-1 h-8 text-sm border-slate-300"
                            />
                          </div>
                          <div>
                            <Label className="text-xs font-medium text-slate-600">Nilai</Label>
                            <Select value={course.grade} onValueChange={(value) => handleCourseChange(index, 'grade', value)}>
                              <SelectTrigger className="mt-1 h-8 text-sm border-slate-300">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="A">A (4.0)</SelectItem>
                                <SelectItem value="A-">A- (3.7)</SelectItem>
                                <SelectItem value="B+">B+ (3.5)</SelectItem>
                                <SelectItem value="B">B (3.0)</SelectItem>
                                <SelectItem value="B-">B- (2.7)</SelectItem>
                                <SelectItem value="C+">C+ (2.5)</SelectItem>
                                <SelectItem value="C">C (2.0)</SelectItem>
                                <SelectItem value="D">D (1.0)</SelectItem>
                                <SelectItem value="E">E (0.0)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {courseGrades.length === 0 && (
                    <div className="text-center py-8">
                      <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                      <p className="text-slate-600 mb-2">Belum ada mata kuliah</p>
                      <Button
                        onClick={handleAddCourse}
                        variant="outline"
                        size="sm"
                        className="border-blue-200 text-blue-600 hover:bg-blue-50"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Tambah Mata Kuliah Pertama
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Analysis Tab */}
          <TabsContent value="analysis" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-lg font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Hasil Analisis Kelulusan</CardTitle>
                <CardDescription className="text-slate-600">Analisis berdasarkan data akademik mahasiswa</CardDescription>
              </CardHeader>
              <CardContent>
                {!prediction ? (
                  <div className="text-center py-12">
                    <Target className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-600 mb-6">Belum ada data untuk dianalisis</p>
                    <Button
                      onClick={handleAnalyze}
                      disabled={isLoading}
                      className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg transition-all duration-300 hover:shadow-xl"
                    >
                      {isLoading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Menganalisis...
                        </>
                      ) : (
                        <>
                          <Activity className="w-4 h-4 mr-2" />
                          Mulai Analisis
                        </>
                      )}
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Analysis Result */}
                    <div className={`p-6 rounded-lg border-2 ${getPredictionColor(prediction.result)}`}>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          {getPredictionIcon(prediction.result)}
                          <h3 className="text-xl font-bold">{prediction.result}</h3>
                        </div>
                        <Badge variant="outline" className="text-sm">
                          {prediction.confidence.toFixed(1)}% Akurasi
                        </Badge>
                      </div>
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span>Tingkat Keyakinan</span>
                          <span className="font-semibold">{prediction.confidence.toFixed(1)}%</span>
                        </div>
                        <Progress value={prediction.confidence} className="h-3" />
                      </div>
                    </div>

                    {/* Analysis Factors */}
                    <div>
                      <h4 className="text-lg font-semibold text-slate-900 mb-3">Faktor-faktor yang Mempengaruhi</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {prediction.factors.map((factor, index) => (
                          <div key={index} className="flex items-center space-x-2 p-3 bg-blue-50 rounded-lg">
                            <TrendingUp className="w-5 h-5 text-blue-600" />
                            <span className="text-slate-700">{factor}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Student Summary */}
                    <div>
                      <h4 className="text-lg font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3">Ringkasan Data Mahasiswa</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="p-3 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg border border-indigo-100">
                          <p className="text-sm text-slate-600">Nama</p>
                          <p className="font-semibold text-slate-900">{currentStudent.name}</p>
                        </div>
                        <div className="p-3 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg border border-indigo-100">
                          <p className="text-sm text-slate-600">NIM</p>
                          <p className="font-semibold text-slate-900">{currentStudent.nim}</p>
                        </div>
                        <div className="p-3 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg border border-indigo-100">
                          <p className="text-sm text-slate-600">IPK</p>
                          <p className="font-semibold text-slate-900">{currentStudent.gpa.toFixed(2)}</p>
                        </div>
                        <div className="p-3 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg border border-indigo-100">
                          <p className="text-sm text-slate-600">Kehadiran</p>
                          <p className="font-semibold text-slate-900">{currentStudent.attendance}%</p>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-4">
                      <Button
                        onClick={handleAnalyze}
                        disabled={isLoading}
                        className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg transition-all duration-300 hover:shadow-xl"
                      >
                        {isLoading ? 'Menganalisis...' : 'Analisis Ulang'}
                      </Button>
                      <Button 
                        variant="outline" 
                        className="border-indigo-200 text-indigo-600 hover:bg-indigo-50 transition-all duration-300"
                        onClick={() => handleExport('pdf')}
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Export PDF
                      </Button>
                      <Button 
                        variant="outline" 
                        className="border-emerald-200 text-emerald-600 hover:bg-emerald-50 transition-all duration-300"
                        onClick={() => handleExport('excel')}
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Export Excel
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border border-slate-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-lg font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Riwayat Prediksi</CardTitle>
                    <CardDescription className="text-slate-600">Data mahasiswa yang telah diprediksi</CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                      <Input
                        placeholder="Cari nama atau NIM..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 border-slate-300 focus:border-indigo-500 focus:ring-indigo-500"
                      />
                    </div>
                    <Button variant="outline" className="border-slate-300 hover:bg-indigo-50 transition-all duration-300">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                    {filteredStudents.length > 0 && (
                      <Button 
                        variant="outline" 
                        className="border-rose-200 text-rose-600 hover:bg-rose-50 transition-all duration-300"
                        onClick={handleClearAllHistory}
                      >
                        <Trash className="w-4 h-4 mr-2" />
                        Hapus Semua
                      </Button>
                    )}
                    <Button 
                      variant="outline" 
                      className="border-emerald-200 text-emerald-600 hover:bg-emerald-50 transition-all duration-300"
                      onClick={handleExportHistory}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {filteredStudents.length === 0 ? (
                  <div className="text-center py-12">
                    <Clock className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-600 mb-2">Belum ada data riwayat prediksi</p>
                    <p className="text-slate-500 text-sm">Mulai prediksi mahasiswa untuk melihat riwayat di sini</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow className="border-slate-200">
                        <TableHead className="text-slate-700">Nama</TableHead>
                        <TableHead className="text-slate-700">NIM</TableHead>
                        <TableHead className="text-slate-700">Semester</TableHead>
                        <TableHead className="text-slate-700">IPK</TableHead>
                        <TableHead className="text-slate-700">Kehadiran</TableHead>
                        <TableHead className="text-slate-700">Prediksi</TableHead>
                        <TableHead className="text-slate-700">Akurasi</TableHead>
                        <TableHead className="text-slate-700">Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredStudents.map((student) => (
                        <TableRow key={student.id} className="border-slate-100 hover:bg-slate-50">
                          <TableCell className="font-medium text-slate-900">{student.name}</TableCell>
                          <TableCell className="text-slate-600">{student.nim}</TableCell>
                          <TableCell className="text-slate-600">{student.semester}</TableCell>
                          <TableCell className="text-slate-600">{student.gpa.toFixed(2)}</TableCell>
                          <TableCell className="text-slate-600">{student.attendance}%</TableCell>
                          <TableCell>
                            <Badge className={`text-xs ${getPredictionColor(student.prediction)}`}>
                              {student.prediction}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Progress value={student.confidence} className="w-16 h-2" />
                              <span className="text-sm text-slate-600">{student.confidence}%</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="outline"
                              size="sm"
                              className="border-rose-200 text-rose-600 hover:bg-rose-50 transition-all duration-300"
                              onClick={() => handleDeleteStudent(student.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}