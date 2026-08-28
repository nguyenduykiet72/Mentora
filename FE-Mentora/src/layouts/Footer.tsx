import Image from 'next/image';
import React from 'react';
import Link from 'next/link';
import { ArrowRight, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from 'lucide-react';

const footerGroups = [
  ['Về Mentora', ['Giới thiệu', 'Hướng dẫn sử dụng', 'Điều khoản', 'Bảo mật']],
  ['Học tập', ['Khóa học nổi bật', 'Lộ trình kỹ năng', 'Mentora Business', 'Ứng dụng mobile']],
  ['Giảng viên', ['Tạo khóa học', 'Tài nguyên giảng dạy', 'Dashboard', 'Thanh toán']],
  ['Hỗ trợ', ['Trung tâm trợ giúp', 'Liên hệ', 'Câu hỏi thường gặp', 'Cộng đồng']],
];

const socials = [Facebook, Instagram, Linkedin, Youtube];

const Footer = () => {
  return (
    <footer className="border-t-2 border-black bg-[#151416] text-white">
      <div className="persona-shell py-12">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1.9fr]">
          <div className="border-2 border-white/30 bg-white/5 p-6">
            <Image src="/mentora-footer.svg" alt="Mentora" width={150} height={56} className="mb-5" />
            <p className="max-w-md text-base font-medium leading-7 text-white/72">
              Mentora biến việc học thành các route rõ ràng: chọn nhiệm vụ, học tập trung, mở khóa
              kỹ năng tiếp theo.
            </p>

            <div className="mt-6 space-y-3 text-sm font-semibold text-white/78">
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#ffd829]" />
                0352368923
              </p>
              <p className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#00d1ff]" />
                contact@mentora.com
              </p>
              <p className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-[#ff2d3f]" />
                Ho Chi Minh City, Vietnam
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {footerGroups.map(([title, links]) => (
              <div key={title}>
                <h3 className="mb-4 inline-block border-b-4 border-[#ff2d3f] pb-2 text-lg font-black">
                  {title}
                </h3>
                <ul className="space-y-3">
                  {links.map((label) => (
                    <li key={label}>
                      <Link
                        href="#"
                        className="group inline-flex items-center text-sm font-semibold text-white/70 transition-colors hover:text-[#ffd829]"
                      >
                        <ArrowRight className="mr-2 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 border-y-2 border-white/20 py-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h3 className="text-2xl font-black">Nhận nhiệm vụ học tập mới mỗi tuần</h3>
            <p className="mt-1 text-sm font-medium text-white/65">
              Gợi ý khóa học, route mới và cập nhật cộng đồng Mentora.
            </p>
          </div>
          <form className="flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Email của bạn"
              className="h-12 min-w-[260px] border-2 border-white bg-transparent px-4 font-semibold text-white outline-none placeholder:text-white/45 focus:border-[#ffd829]"
            />
            <button className="h-12 border-2 border-black bg-[#ffd829] px-6 font-black text-black shadow-[5px_5px_0_#ff2d3f] transition-transform hover:-translate-y-0.5">
              Đăng ký
            </button>
          </form>
        </div>

        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold text-white/55">© 2026 Mentora. All rights reserved.</p>
          <div className="flex gap-3">
            {socials.map((Icon, index) => (
              <Link
                key={index}
                href="#"
                className="flex h-10 w-10 items-center justify-center border-2 border-white/35 text-white transition-colors hover:border-[#ffd829] hover:bg-[#ffd829] hover:text-black"
              >
                <Icon className="h-5 w-5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
