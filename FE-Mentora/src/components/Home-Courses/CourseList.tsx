import { Course } from '@/interfaces/homepage-course';
import { CourseItemSkeleton } from './HomeCourseLoading';
import CourseCard from './CourseCard';

interface CourseListProps {
  courses: Course[];
  isLoading: boolean;
  onAddToCart: (courseId: string, e: React.MouseEvent) => void;
  listId?: string;
}

const CourseList = ({ courses, isLoading, onAddToCart, listId = 'default' }: CourseListProps) => {
  return (
    <div
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4"
      suppressHydrationWarning
    >
      {isLoading ? (
        <>
          {[1, 2, 3, 4].map((item, index) => (
            <CourseItemSkeleton key={`${listId}-skeleton-${index}`} />
          ))}
        </>
      ) : (
        courses.map((course, index) => (
          <CourseCard
            key={`${listId}-${course.id || course.courseId}-${index}`}
            course={course}
            index={index}
            onAddToCart={onAddToCart}
          />
        ))
      )}
    </div>
  );
};

export default CourseList;
