'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

const HeaderInfo = () => {
  const { user, isLoading, isLoggedIn } = useAuth();
  const [hasToken, setHasToken] = useState(false);

  useEffect(() => {
    // Kiểm tra token mỗi khi component render
    const checkToken = () => {
      const token = localStorage.getItem('accessToken');
      setHasToken(!!token);
    };

    // Gọi kiểm tra ngay lập tức
    checkToken();

    // Thêm event listener để lắng nghe sự thay đổi localStorage
    window.addEventListener('storage', checkToken);

    // Tạo một custom event để lắng nghe logout từ bất kỳ đâu trong ứng dụng
    window.addEventListener('user-logout', checkToken);

    return () => {
      window.removeEventListener('storage', checkToken);
      window.removeEventListener('user-logout', checkToken);
    };
  }, [isLoggedIn]); // Vẫn giữ isLoggedIn để đảm bảo useEffect chạy khi trạng thái đăng nhập thay đổi

  // Kiểm tra cả isLoggedIn từ context và hasToken từ localStorage
  if (!isLoggedIn || !hasToken || !user) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="persona-panel flex items-center gap-3 p-4">
        <div className="h-12 w-12 animate-pulse rounded-full bg-gray-200"></div>
        <div>
          <div className="mb-2 h-5 w-40 animate-pulse rounded bg-gray-200"></div>
          <div className="h-4 w-32 animate-pulse rounded bg-gray-200"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="persona-panel flex items-center gap-4 bg-white p-4">
      <div className="relative h-[64px] w-[64px] rounded-full border-2 border-black bg-[#ffd829] p-1">
        <Image
          src={user.avatar || '/avatar.png'}
          alt="Profile"
          width={48}
          height={48}
          className="h-full w-full rounded-full object-cover"
        />
      </div>
      <div>
        <h3 className="text-2xl font-black text-[#151416]">
          Chào mừng {user.fullName} trở lại!
        </h3>
        <Link
          href="/profile/interests"
          className="text-md font-bold text-[#ff2d3f] transition-colors hover:text-[#d91f30]"
        >
          Thêm nghề nghiệp và sở thích
        </Link>
      </div>
    </div>
  );
};

export default HeaderInfo;
