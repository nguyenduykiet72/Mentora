'use client';

import React, { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { Course, Mentor, Topic } from '@/interfaces/homepage-course';
import api from '@/apis/api';
import { cartService } from '@/apis/cartService';
import CourseList from './CourseList';
import TopicList from './TopicList';

interface HomepageData {
  recommendedCourses: Course[];
  bestSellerCourses: Course[];
  trendingCourses: Course[];
  topics: Topic[];
  mentors: Mentor[];
  newCourses: Course[];
}

interface ApiResponse {
  data: HomepageData;
  statusCode: number;
}

const HomeCourse = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [searchHistory, setSearchHistory] = useState<string>('');
  const [searchResults, setSearchResults] = useState<Course[]>([]);
  const [homepageData, setHomepageData] = useState<HomepageData>({
    recommendedCourses: [],
    bestSellerCourses: [],
    trendingCourses: [],
    topics: [],
    mentors: [],
    newCourses: [],
  });
  const router = useRouter();
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);

  const fetchHomepageData = async () => {
    try {
      setIsLoading(true);
      const response = await api.get<ApiResponse>('courses/homepage');
      if (response.data && response.data.statusCode === 200) {
        setHomepageData(response.data.data);
      } else {
        console.error('Failed to fetch homepage data');
      }
    } catch (error) {
      console.error('Error fetching homepage data:', error);
    } finally {
      setTimeout(() => {
        setIsLoading(false);
      }, 1000);
    }
  };

  const fetchSearchResults = async () => {
    try {
      const token = localStorage.getItem('accessToken');
      if (!token) return;

      const response = await api.get('elasticsearch/search-history', {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.data.data.histories && response.data.data.histories.length > 0) {
        // Lấy từ khóa tìm kiếm mới nhất
        const latestSearch = response.data.data.histories[0].content;
        setSearchHistory(latestSearch);

        // Tìm kiếm khóa học liên quan đến từ khóa này
        if (latestSearch) {
          const searchResponse = await api.get('courses/search', {
            params: { query: latestSearch, limit: 10 },
            headers: { Authorization: `Bearer ${token}` },
          });

          if (searchResponse.data && searchResponse.data.data.courses) {
            setSearchResults(searchResponse.data.data.courses);
          }
        }
      }
    } catch (error) {
      console.error('Error fetching search history:', error);
    }
  };

  const fetchMoreCourses = async () => {
    if (!hasMore || isLoadingMore) return;

    try {
      setIsLoadingMore(true);

      // Thêm độ trễ 2 giây
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Xác định số lượng items cần lấy
      const itemsToFetch = initialLoad ? 4 : 8; //

      const response = await api.get(`courses/homepage/all?offset=${offset}&limit=${itemsToFetch}`);

      if (response.data && response.data.statusCode === 200) {
        const { courses, hasMore: moreAvailable, nextOffset } = response.data.data;

        setAllCourses((prev) => [...prev, ...courses]);
        setHasMore(moreAvailable);
        setOffset(nextOffset);

        if (initialLoad) {
          setInitialLoad(false);
        }
      }
    } catch (error) {
      console.error('Error fetching more courses:', error);
    } finally {
      setIsLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchHomepageData();
    fetchSearchResults();

    // Chỉ tải 4 course đầu tiên
    const initialFetch = async () => {
      try {
        setIsLoadingMore(true);
        const response = await api.get(`courses/homepage/all?offset=0&limit=4`);

        if (response.data && response.data.statusCode === 200) {
          const { courses, hasMore: moreAvailable, nextOffset } = response.data.data;

          setAllCourses(courses);
          setHasMore(moreAvailable);
          setOffset(nextOffset);
        }
      } catch (error) {
        console.error('Error fetching initial courses:', error);
      } finally {
        setIsLoadingMore(false);
      }
    };

    initialFetch();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (
        !isLoadingMore &&
        hasMore &&
        window.innerHeight + document.documentElement.scrollTop >=
          document.documentElement.offsetHeight - 2000
      ) {
        // Tự động set isExpanded = true khi scroll để load thêm
        if (!isExpanded) {
          setIsExpanded(true);
        }
        fetchMoreCourses();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [offset, hasMore, isLoadingMore, isExpanded]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        // Reset về trạng thái ban đầu
        setAllCourses([]);
        setOffset(0);
        setHasMore(true);
        setInitialLoad(true);
        setIsExpanded(false);

        // Tải lại 4 course đầu tiên
        const reloadInitial = async () => {
          try {
            setIsLoadingMore(true);
            const response = await api.get(`courses/homepage/all?offset=0&limit=4`);

            if (response.data && response.data.statusCode === 200) {
              const { courses, hasMore: moreAvailable, nextOffset } = response.data.data;

              setAllCourses(courses);
              setHasMore(moreAvailable);
              setOffset(nextOffset);
            }
          } catch (error) {
            console.error('Error reloading courses:', error);
          } finally {
            setIsLoadingMore(false);
          }
        };

        reloadInitial();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const topics = [
    'Java',
    'Deep Learning',
    'ReactJs',
    'NodeJs',
    'Marketing',
    'NestJs',
    'Thiết kế đồ họa',
    'Thể thao',
  ];

  const handleAddToCart = async (courseId: string, e: React.MouseEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('accessToken');
      if (!token) {
        toast.error('Vui lòng đăng nhập để thêm khóa học vào giỏ hàng');
        router.push('/login');
        return;
      }

      await cartService.addToCart(courseId);
      toast.success('Đã thêm khóa học vào giỏ hàng thành công!');
    } catch (error: any) {
      if (error.response?.status === 401) {
        toast.error('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại');
        router.push('/login');
      } else {
        toast.error('Khóa học đã tồn tại trong giỏ hàng.');
      }
    }
  };

  const toggleExpand = () => {
    if (isExpanded) {
      // Thu gọn về 4 course đầu tiên nhưng không reset data đã tải
      setIsExpanded(false);
    } else {
      // Mở rộng hiển thị tất cả khóa học đã tải
      setIsExpanded(true);
    }
  };

  return (
    <div className="mt-5" suppressHydrationWarning>
      <div className="mb-8 flex flex-col gap-3 border-b-2 border-black pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="persona-kicker">Next mission</span>
          <h1 className="mt-4 text-4xl font-black leading-tight text-[#151416] sm:text-5xl">
            Nên học gì tiếp theo
          </h1>
        </div>
        <p className="max-w-md text-base font-medium text-[#595c73]">
          Các lộ trình học nổi bật được gom lại để bạn chọn nhanh và tiếp tục tiến độ.
        </p>
      </div>

      <h2 className="mb-5 text-2xl font-black text-[#151416]">Đề xuất cho bạn</h2>
      {/* Course list 1 */}
      <CourseList
        courses={homepageData.recommendedCourses}
        isLoading={isLoading}
        onAddToCart={handleAddToCart}
        listId="recommended"
      />

      {/* Lịch sử tìm kiếm */}
      {searchHistory && searchResults.length > 0 && (
        <>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:mt-16 sm:flex-row sm:items-center sm:gap-0">
            <h2 className="mb-5 text-xl font-black sm:text-2xl">
              Vì bạn đã tìm kiếm "{searchHistory}"
            </h2>
          </div>

          <CourseList
            courses={searchResults}
            isLoading={isLoading}
            onAddToCart={handleAddToCart}
            listId="search-results"
          />
        </>
      )}

      {/* Course list 2 */}
      <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:mt-16 sm:flex-row sm:items-center sm:gap-0">
        <h2 className="mb-5 text-xl font-black sm:text-2xl">Học nhiều trong ngày</h2>
      </div>

      <CourseList
        courses={homepageData.recommendedCourses}
        isLoading={isLoading}
        onAddToCart={handleAddToCart}
        listId="daily-popular"
      />

      {/* Course list 3 */}
      <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:mt-16 sm:flex-row sm:items-center sm:gap-0">
        <h2 className="mb-5 text-xl font-black sm:text-2xl">Top bán chạy</h2>
      </div>

      <CourseList
        courses={homepageData.bestSellerCourses}
        isLoading={isLoading}
        onAddToCart={handleAddToCart}
        listId="best-sellers"
      />

      {/* Course list 4 */}
      <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:mt-16 sm:flex-row sm:items-center sm:gap-0">
        <h2 className="mb-5 text-xl font-black sm:text-2xl">Các khóa học mới xuất bản</h2>
      </div>

      <CourseList
        courses={homepageData.newCourses}
        isLoading={isLoading}
        onAddToCart={handleAddToCart}
        listId="new-courses"
      />

      {/* Topics */}
      <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:mt-16 sm:flex-row sm:items-center sm:gap-0">
        <h2 className="mb-5 text-xl font-black sm:text-2xl">Topic đề xuất cho bạn</h2>
      </div>

      <TopicList topics={topics} isLoading={isLoading} />

      <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:mt-16 sm:flex-row sm:items-center sm:gap-0">
        <h2 className="mb-5 text-xl font-black sm:text-2xl">Tất cả khóa học</h2>
      </div>

      <CourseList
        courses={isExpanded ? allCourses : allCourses.slice(0, 4)}
        isLoading={isLoadingMore && allCourses.length === 0}
        onAddToCart={handleAddToCart}
        listId="all-courses"
      />

      {isLoadingMore && allCourses.length > 0 && (
        <div className="flex justify-center my-8" suppressHydrationWarning>
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-black border-t-[#ff2d3f]"></div>
        </div>
      )}

      {/* Nút Thu gọn / Xem thêm */}
      <div className="flex justify-center mt-10 mb-8" suppressHydrationWarning>
        <button
          onClick={toggleExpand}
          className="flex items-center gap-2 border-2 border-black bg-white px-6 py-3 font-black text-black shadow-[5px_5px_0_#151416] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ffd829]"
        >
          {isExpanded ? (
            <>
              Thu gọn
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </>
          ) : (
            <>
              Hiển thị các khóa học
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 011.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default HomeCourse;
