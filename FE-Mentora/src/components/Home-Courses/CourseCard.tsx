import Image from 'next/image';
import Link from 'next/link';
import { Course } from '@/interfaces/homepage-course';
import Button from '../Button/Button';
import { StarRating } from './StarRating';
import { useEffect, useState } from 'react';
import { checkCourseAccess, CourseAccessResponse, ensureString } from '@/apis/courseAccessService';
import dynamic from 'next/dynamic';

interface CourseCardProps {
  course: Course;
  index: number;
  onAddToCart: (courseId: string, e: React.MouseEvent) => void;
}

// Ảnh mặc định khi không có ảnh khóa học
const DEFAULT_COURSE_IMAGE = '/images/default-course-image.jpg';

// Sử dụng dynamic import với ssr: false để tránh lỗi NextRouter not mounted
const CourseCardComponent = ({ course, index, onAddToCart }: CourseCardProps) => {
  const isLastInRow = (index + 1) % 4 === 0;
  const popupPosition = isLastInRow ? 'right-full mr-4' : 'left-full ml-4';
  const [courseAccess, setCourseAccess] = useState<CourseAccessResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Đảm bảo course.id hoặc course.courseId không undefined
  const courseId = ensureString(course.id || course.courseId);

  // Xác định ảnh khóa học, sử dụng ảnh mặc định nếu không có
  const courseImage: string = course.image || course.thumbnail || DEFAULT_COURSE_IMAGE;

  // Logic kiểm tra quyền truy cập khóa học
  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const fetchCourseAccess = async () => {
      if (!courseId) {
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const result = await checkCourseAccess(courseId);

        if (result.success && isMounted) {
          setCourseAccess(result.data);
        } else if (isMounted) {
          // console.error('API trả về lỗi:', result.message);
          setError(result.message || 'Lỗi không xác định');
        }
      } catch (error) {
        console.error('Lỗi khi gọi API kiểm tra quyền truy cập:', error);
        if (isMounted) {
          setError('Đã xảy ra lỗi khi kiểm tra quyền truy cập');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchCourseAccess();

    // Cleanup khi component unmount
    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [courseId]);

  // Xử lý navigation sử dụng window.location thay vì router
  const navigateTo = (path: string) => {
    window.location.href = path;
  };

  const handleCourseAction = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!courseAccess) {
      onAddToCart(courseId, e);
      return;
    }

    if (courseAccess.isInstructor) {
      navigateTo(`/instructor/course/${courseId}/manage/goals`);
    } else if (courseAccess.isEnrolled) {
      navigateTo(`/courses/${courseId}`);
    } else {
      onAddToCart(courseId, e);
    }
  };

  const getActionButton = () => {
    if (loading) {
      return (
        <button
          className="w-full border-2 border-black bg-[#f3f4f6] px-4 py-2 text-sm font-black text-gray-500 sm:text-base"
          disabled
        >
          Đang tải...
        </button>
      );
    }

    if (error) {
      return (
        <button
          className="w-full border-2 border-black bg-[#ff2d3f] px-4 py-2 text-sm font-black text-white shadow-[4px_4px_0_#151416] transition-transform hover:-translate-y-0.5 sm:text-base"
          onClick={(e) => onAddToCart(courseId, e)}
        >
          Thêm vào giỏ hàng
        </button>
      );
    }

    if (!courseAccess) {
      return (
        <button
          className="w-full border-2 border-black bg-[#ff2d3f] px-4 py-2 text-sm font-black text-white shadow-[4px_4px_0_#151416] transition-transform hover:-translate-y-0.5 sm:text-base"
          onClick={(e) => onAddToCart(courseId, e)}
        >
          Thêm vào giỏ hàng
        </button>
      );
    }

    if (courseAccess.isInstructor) {
      return (
        <button
          className="w-full border-2 border-black bg-[#00d1ff] px-4 py-2 text-sm font-black text-black shadow-[4px_4px_0_#151416] transition-transform hover:-translate-y-0.5 sm:text-base"
          onClick={handleCourseAction}
        >
          Quản lý khóa học
        </button>
      );
    }

    if (courseAccess.isEnrolled) {
      return (
        <button
          className="w-full border-2 border-black bg-[#ffd829] px-4 py-2 text-sm font-black text-black shadow-[4px_4px_0_#151416] transition-transform hover:-translate-y-0.5 sm:text-base"
          onClick={handleCourseAction}
        >
          Vào học ngay
        </button>
      );
    }

    return (
      <button
        className="w-full border-2 border-black bg-[#ff2d3f] px-4 py-2 text-sm font-black text-white shadow-[4px_4px_0_#151416] transition-transform hover:-translate-y-0.5 sm:text-base"
        onClick={(e) => onAddToCart(courseId, e)}
      >
        Thêm vào giỏ hàng
      </button>
    );
  };

  return (
    <div className="group relative w-full">
      <div className="h-full border-2 border-black bg-white p-3 shadow-[6px_6px_0_#151416] transition-transform duration-300 group-hover:-translate-y-1">
        <div className="relative aspect-video w-full cursor-pointer overflow-hidden border-2 border-black bg-[#151416]">
          <Link href={`/courses/${courseId}`}>
            <Image
              src={courseImage}
              alt={course.title || 'Khóa học'}
              width={330}
              height={200}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </Link>
        </div>
        <div className="info p-1 pt-3">
          <div className="head">
            <Link
              href={`/courses/${courseId}`}
              className="mt-2 line-clamp-2 text-base font-black text-[#151416] hover:text-[#ff2d3f] sm:text-lg"
            >
              {course.title}
            </Link>
          </div>
          <p className="mt-1 text-sm font-semibold text-[#595c73] sm:text-base">{course.instructor}</p>
          <div className="mt-2 flex items-center gap-2 text-sm font-black">
            {course.rating}
            <StarRating rating={course.rating} />
            <span className="text-[#595c73] text-sm">({course.reviews || 0})</span>
          </div>
          <div className="mt-2 flex gap-x-4 text-sm font-black sm:text-base">
            <span>{course.currentPrice || course.price}</span>
            <span className="font-medium text-[#7b7780] line-through">{course.originalPrice}</span>
          </div>
          {course.isBestSeller ? (
            <Button
              href={`/courses/${courseId}`}
              backgroundColor="#ffd829"
              textColor="#151416"
              minWidth={90}
              className="mt-3 text-sm sm:text-base"
            >
              Bán chạy
            </Button>
          ) : //  course.isNew ||
          course.createdAt &&
            new Date(course.createdAt).getTime() >
              new Date().getTime() - 7 * 24 * 60 * 60 * 1000 ? (
            <Button
              href={`/courses/${courseId}`}
              backgroundColor="#00d1ff"
              textColor="#151416"
              minWidth={90}
              className="mt-3 text-sm sm:text-base"
            >
              Mới
            </Button>
          ) : null}
        </div>
      </div>

      <div
        className={`absolute ${popupPosition} invisible top-0 z-50 w-[280px] translate-x-2 transform border-2 border-black bg-white opacity-0 shadow-[8px_8px_0_#151416] transition-all duration-300 group-hover:visible group-hover:translate-x-0 group-hover:opacity-100 sm:w-[320px]`}
      >
        <div
          className={`absolute ${
            isLastInRow ? 'top-8 -right-[10px] rotate-90' : 'top-12 -left-[10px] -rotate-90'
          }`}
        >
          <Image src="/dropdown-accessory.svg" alt="dropdown" width={20} height={20} />
        </div>
        <div className="p-4">
          <h3 className="text-base font-black text-[#151416] sm:text-lg">{course.title}</h3>
          <p className="mt-1 text-xs font-semibold text-[#ff2d3f] sm:text-sm">
            Đã cập nhật {course.updatedDate}
          </p>

          <div className="mt-2 text-gray-700">
            <div className="flex items-center text-xs font-bold sm:text-sm">
              <span>
                Tổng số {course.totalHours} giờ • {course.level} •{' '}
                {course.subtitle ? 'Phụ đề' : 'Không phụ đề'}
              </span>
            </div>

            <p className="mt-3 text-xs sm:text-sm line-clamp-3">{course.description}</p>

            <div className="mt-3">
              {course.categories &&
                course.categories.map((category: any, idx: any) => (
                  <div key={idx} className="flex items-center gap-x-2 text-xs sm:text-sm mt-1">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 text-[#ff2d3f]"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>{category.name}</span>
                  </div>
                ))}
            </div>

            <div className="mt-4">{getActionButton()}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Sử dụng dynamic import với ssr: false để tránh lỗi NextRouter not mounted
const CourseCard = dynamic(() => Promise.resolve(CourseCardComponent), { ssr: false });

export default CourseCard;
