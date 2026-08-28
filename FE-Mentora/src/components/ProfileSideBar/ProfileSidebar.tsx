'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Bell, Camera, CreditCard, Eye, Lock, Shield, User, XCircle } from 'lucide-react';

const items = [
  ['/profile', 'Hồ sơ', User],
  ['/profile/photo', 'Ảnh', Camera],
  ['/profile/public-profile', 'Hồ sơ công khai', Eye],
  ['/profile/edit-account', 'Bảo mật tài khoản', Lock],
  ['/profile/edit-subscription', 'Gói đăng ký', Shield],
  ['/profile/edit-payment-method', 'Thanh toán', CreditCard],
  ['/profile/edit-privacy', 'Quyền riêng tư', Shield],
  ['/profile/edit-notification-preferences', 'Thông báo', Bell],
  ['/profile/close-account', 'Đóng tài khoản', XCircle],
] as const;

export default function ProfileSidebar() {
  const { user, isLoading } = useAuth();
  const pathname = usePathname();

  return (
    <aside className="w-full border-b-2 border-black bg-[#151416] text-white md:w-72 md:border-b-0 md:border-r-2">
      <div className="p-6">
        <div className="flex flex-col items-center border-2 border-white/25 bg-white/8 p-5 text-center">
          {isLoading ? (
            <div className="mb-4 flex h-32 w-32 items-center justify-center rounded-full bg-white/10">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-[#ffd829]"></div>
            </div>
          ) : (
            <Image
              src={user?.avatar || '/avatar.png'}
              alt="Avatar"
              width={128}
              height={128}
              className="mb-4 h-32 w-32 rounded-full border-2 border-white bg-[#ffd829] object-cover"
            />
          )}

          <p className="text-xs font-black uppercase tracking-[0.16em] text-[#ffd829]">Player card</p>
          <h2 className="mt-2 text-2xl font-black">{user?.fullName || 'Mentora Player'}</h2>
          <p className="mt-1 text-sm font-medium text-white/60">{user?.email || 'player@mentora.dev'}</p>
        </div>

        <nav className="mt-6">
          <ul className="space-y-2">
            {items.map(([href, label, Icon]) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`flex items-center gap-3 border-2 px-4 py-3 font-bold transition-all ${
                      active
                        ? 'border-black bg-[#ffd829] text-black shadow-[4px_4px_0_#ff2d3f]'
                        : 'border-white/15 text-white/72 hover:border-white hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
