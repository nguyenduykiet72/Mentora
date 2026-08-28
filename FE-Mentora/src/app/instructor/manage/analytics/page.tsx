'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { InstructorCourseService } from '@/apis/instructorCourseService';
import { BarChart3, Plus, Search, Star, Users, WalletCards } from 'lucide-react';

interface InstructorCourse {
  courseId: string;
  title: string;
  description: string | null;
  overview: string | null;
  durationTime: number | null;
  price: number;
  approved: string;
  rating: number;
  thumbnail: string | null;
  createdAt: string;
  updatedAt: string;
  categories: {
    categoryId: string;
    name: string;
  }[];
  instructor: {
    instructorId: string;
    name: string;
    avatar: string | null;
  };
  reviewCount: number;
  enrollments: {
    userId: string;
    courseEnrollmentId: string;
    enrolledAt: string;
    courseId: string;
    user: {
      userId: string;
      fullName: string;
      avatar: string | null;
    } | null;
  }[];
}

const mockAnalyticsCourses: InstructorCourse[] = [
  {
    courseId: 'mock-persona-ui',
    title: 'Persona UI System for Modern Learning Apps',
    description: 'Build bold dashboards, course cards, and profile screens with strong visual hierarchy.',
    overview: 'A practical UI route for FE refactoring.',
    durationTime: 540,
    price: 499000,
    approved: 'APPROVED',
    rating: 4.8,
    thumbnail: '/banner/2.jpg',
    createdAt: '2026-08-01T09:00:00Z',
    updatedAt: '2026-08-16T09:00:00Z',
    categories: [{ categoryId: 'design', name: 'DESIGN' }],
    instructor: { instructorId: 'dev', name: 'Mentora Player', avatar: '/avatar.png' },
    reviewCount: 128,
    enrollments: Array.from({ length: 38 }, (_, index) => ({
      userId: `mock-user-${index}`,
      courseEnrollmentId: `mock-enroll-${index}`,
      enrolledAt: '2026-08-15T09:00:00Z',
      courseId: 'mock-persona-ui',
      user: { userId: `mock-user-${index}`, fullName: `Learner ${index + 1}`, avatar: null },
    })),
  },
  {
    courseId: 'mock-backend-route',
    title: 'Spring Boot Refactor Quest',
    description: 'Refactor APIs while keeping frontend workflows alive with clear contracts and mock states.',
    overview: 'Backend refactoring path.',
    durationTime: 720,
    price: 1299000,
    approved: 'PENDING',
    rating: 4.6,
    thumbnail: '/banner/4.jpg',
    createdAt: '2026-07-22T09:00:00Z',
    updatedAt: '2026-08-12T09:00:00Z',
    categories: [{ categoryId: 'it', name: 'INFORMATION_TECHNOLOGY' }],
    instructor: { instructorId: 'dev', name: 'Mentora Player', avatar: '/avatar.png' },
    reviewCount: 84,
    enrollments: Array.from({ length: 19 }, (_, index) => ({
      userId: `mock-be-user-${index}`,
      courseEnrollmentId: `mock-be-enroll-${index}`,
      enrolledAt: '2026-08-10T09:00:00Z',
      courseId: 'mock-backend-route',
      user: { userId: `mock-be-user-${index}`, fullName: `Builder ${index + 1}`, avatar: null },
    })),
  },
];

export default function InstructorCoursesAnalytics() {
  const [courses, setCourses] = useState<InstructorCourse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('Newest');

  // Tính toán tổng số người đã mua
  const totalEnrollments = courses.reduce((total, course) => total + course.enrollments.length, 0);

  // Tính toán doanh thu
  const totalRevenue = courses.reduce((total, course) => {
    return total + course.price * course.enrollments.length;
  }, 0);

  // Tính toán số khóa học đã được phê duyệt
  const approvedCourses = courses.filter((course) => course.approved === 'APPROVED').length;

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setIsLoading(true);
        const data = await InstructorCourseService.getInstructorCourses();
        setCourses(data);
        setError(null);
      } catch (err: any) {
        console.error('Lỗi trong component:', err);
        setError(null);
        setCourses(mockAnalyticsCourses);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedCourses = [...filteredCourses].sort((a, b) => {
    if (sortOption === 'Newest') {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    } else if (sortOption === 'Oldest') {
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    } else if (sortOption === 'A-Z') {
      return a.title.localeCompare(b.title);
    } else if (sortOption === 'Z-A') {
      return b.title.localeCompare(a.title);
    }
    return 0;
  });

  const getCategoryColor = (categoryName: string) => {
    const colors: Record<string, string> = {
      INFORMATION_TECHNOLOGY: 'bg-blue-500',
      MARKETING: 'bg-[#ff2d3f]',
      BUSINESS: 'bg-yellow-500',
      DESIGN: 'bg-purple-500',
      PHOTOGRAPHY: 'bg-pink-500',
      MUSIC: 'bg-indigo-500',
      HEALTH: 'bg-red-500',
    };

    if (categoryName) {
      return colors[categoryName] || 'bg-gray-400';
    }

    return 'bg-gray-400';
  };

  return (
    <div>
      <div className="mb-8 border-b-2 border-black pb-6">
        <span className="persona-kicker">Analytics room</span>
        <h1 className="mt-4 text-4xl font-black leading-tight text-[#151416]">Instructor stats</h1>
        <p className="mt-2 max-w-2xl font-medium text-[#5f5a61]">
          Theo dõi học viên, doanh thu và trạng thái khóa học với dữ liệu mock khi API chưa sẵn sàng.
        </p>
      </div>
      {/* Thống kê tổng quan */}
      <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="border-2 border-black bg-white p-6 shadow-[6px_6px_0_#151416]">
          <div className="flex items-center">
            <div className="border-2 border-black bg-[#00d1ff] p-3 text-black">
              <Users className="h-8 w-8" />
            </div>
            <div className="ml-4">
              <h2 className="text-gray-600 text-sm">Tổng số học viên</h2>
              <p className="text-2xl font-semibold text-gray-800">{totalEnrollments}</p>
            </div>
          </div>
        </div>

        <div className="border-2 border-black bg-white p-6 shadow-[6px_6px_0_#151416]">
          <div className="flex items-center">
            <div className="border-2 border-black bg-[#ffd829] p-3 text-black">
              <WalletCards className="h-8 w-8" />
            </div>
            <div className="ml-4">
              <h2 className="text-gray-600 text-sm">Tổng doanh thu</h2>
              <p className="text-2xl font-semibold text-gray-800">
                {new Intl.NumberFormat('vi-VN', {
                  style: 'currency',
                  currency: 'VND',
                }).format(totalRevenue)}
              </p>
            </div>
          </div>
        </div>

        <div className="border-2 border-black bg-white p-6 shadow-[6px_6px_0_#151416]">
          <div className="flex items-center">
            <div className="border-2 border-black bg-[#ff2d3f] p-3 text-white">
              <BarChart3 className="h-8 w-8" />
            </div>
            <div className="ml-4">
              <h2 className="text-gray-600 text-sm">Khóa học đã phê duyệt</h2>
              <p className="text-2xl font-semibold text-gray-800">{approvedCourses}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Thanh tìm kiếm và sắp xếp */}
      <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex-1 w-full sm:w-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Tìm kiếm khóa học của bạn"
              className="w-full border-2 border-black bg-white px-4 py-3 pr-10 font-semibold shadow-[4px_4px_0_#151416] outline-none focus:shadow-[4px_4px_0_#ffd829]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
              <Search className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex gap-4 w-full sm:w-auto">
          <div className="w-full sm:w-40">
            <select
              className="w-full border-2 border-black bg-white p-3 font-semibold outline-none"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="Newest">Mới nhất</option>
              <option value="Oldest">Cũ nhất</option>
              <option value="A-Z">A-Z</option>
              <option value="Z-A">Z-A</option>
            </select>
          </div>
          <Link
            href="/courses/create/step1"
            className="flex items-center justify-center border-2 border-black bg-[#ff2d3f] px-4 py-3 font-black text-white shadow-[4px_4px_0_#151416] transition-transform hover:-translate-y-0.5"
          >
            <Plus className="mr-2 h-5 w-5" />
            Tạo khóa học mới
          </Link>
        </div>
      </div>

      {/* Danh sách khóa học */}
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-black border-t-[#ff2d3f]"></div>
        </div>
      ) : error ? (
        <div
          className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
          role="alert"
        >
          <strong className="font-bold">Lỗi! </strong>
          <span className="block sm:inline">{error}</span>
          <p className="mt-2">Vui lòng thử lại sau hoặc liên hệ với quản trị viên.</p>
          <div className="mt-4">
            <button
              onClick={() => window.location.reload()}
              className="mr-2 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded"
            >
              Thử lại
            </button>
            <Link
              href="/courses/create/step1"
              className="bg-[#ff2d3f] hover:bg-[#d91f30] text-white font-bold py-2 px-4 rounded"
            >
              Tạo khóa học mới
            </Link>
          </div>
        </div>
      ) : sortedCourses.length === 0 ? (
        <div className="persona-panel bg-white p-8 text-center">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
            />
          </svg>
          <h3 className="mt-2 text-lg font-medium text-gray-900">Không có khóa học nào</h3>
          <p className="mt-1 text-gray-500">Bắt đầu bằng cách tạo khóa học mới của bạn.</p>
          <div className="mt-6">
            <Link
              href="/courses/create/step1"
              className="inline-flex items-center border-2 border-black bg-[#ff2d3f] px-4 py-2 text-sm font-black text-white shadow-[4px_4px_0_#151416]"
            >
              Tạo khóa học mới
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {sortedCourses.map((course) => (
            <div key={course.courseId} className="overflow-hidden border-2 border-black bg-white shadow-[6px_6px_0_#151416]">
              <div className="flex flex-col md:flex-row">
                <div className="relative h-48 border-b-2 border-black md:h-auto md:w-56 md:border-b-0 md:border-r-2">
                  {course.thumbnail ? (
                    <Image
                      src={course.thumbnail}
                      alt={course.title}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div
                      className={`w-full h-full flex items-center justify-center ${getCategoryColor(course.categories[0]?.name)}`}
                    >
                      <span className="text-white text-2xl font-bold">
                        {course.title.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex-1 p-6">
                  <Link href={`/instructor/course/${course.courseId}/manage/goals`}>
                    <h2 className="text-xl font-black text-[#151416] transition duration-200 hover:text-[#ff2d3f]">
                      {course.title}
                    </h2>
                  </Link>
                  <p className="text-gray-600 mt-2 line-clamp-2">
                    {course.description || 'Chưa có mô tả'}
                  </p>

                  {/* Thông tin thống kê của khóa học */}
                  <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="border-2 border-black bg-[#f7f4ee] p-3">
                      <p className="text-sm text-gray-600">Học viên</p>
                      <p className="text-xl font-semibold text-gray-800">
                        {course.enrollments.length}
                      </p>
                    </div>
                    <div className="border-2 border-black bg-[#f7f4ee] p-3">
                      <p className="text-sm text-gray-600">Doanh thu</p>
                      <p className="text-xl font-semibold text-gray-800">
                        {new Intl.NumberFormat('vi-VN', {
                          style: 'currency',
                          currency: 'VND',
                        }).format(course.price * course.enrollments.length)}
                      </p>
                    </div>
                    <div className="border-2 border-black bg-[#f7f4ee] p-3">
                      <p className="text-sm text-gray-600">Đánh giá</p>
                      <p className="text-xl font-semibold text-gray-800">
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-4 w-4 text-[#ffd829]" />
                          {course.rating > 0 ? course.rating.toFixed(1) : 'N/A'}
                        </span>
                      </p>
                    </div>
                    <div className="border-2 border-black bg-[#f7f4ee] p-3">
                      <p className="text-sm text-gray-600">Trạng thái</p>
                      <p
                        className={`text-xl font-semibold ${
                          course.approved === 'APPROVED'
                            ? 'text-[#00a7cc]'
                            : course.approved === 'PENDING'
                              ? 'text-yellow-600'
                              : 'text-purple-600'
                        }`}
                      >
                        {course.approved === 'APPROVED'
                          ? 'Đã duyệt'
                          : course.approved === 'PENDING'
                            ? 'Chờ duyệt'
                            : 'Bản nháp'}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1">
                    {course.categories.map((category) => (
                      <span
                        key={category.categoryId}
                        className="border-2 border-black bg-[#f7f4ee] px-2 py-1 text-xs font-black text-gray-800"
                      >
                        {category.name}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4">
                    <Link
                      href={`/instructor/manage/analytics/${course.courseId}`}
                      className="inline-flex items-center border-2 border-black bg-[#00d1ff] px-4 py-2 font-black text-black shadow-[4px_4px_0_#151416] transition-transform hover:-translate-y-0.5"
                    >
                      <span>Xem chi tiết</span>
                      <svg
                        className="w-4 h-4 ml-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
