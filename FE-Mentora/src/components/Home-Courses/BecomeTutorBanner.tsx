import Image from 'next/image';
import React from 'react';
import Link from 'next/link';
import { ArrowRight, BadgeDollarSign, Globe2, MessageSquareText } from 'lucide-react';

const features = [
  {
    title: 'Thu nhập không giới hạn',
    text: 'Đóng gói chuyên môn của bạn thành khóa học rõ ràng, dễ mua và dễ tiếp tục.',
    icon: BadgeDollarSign,
  },
  {
    title: 'Hỗ trợ toàn diện',
    text: 'Tạo nội dung, quản lý học viên và theo dõi phản hồi trong cùng một luồng làm việc.',
    icon: MessageSquareText,
  },
  {
    title: 'Tiếp cận toàn cầu',
    text: 'Xây dựng thương hiệu cá nhân với học viên ở nhiều lộ trình và cấp độ khác nhau.',
    icon: Globe2,
  },
];

const BecomeTutorBanner = () => {
  return (
    <section className="relative overflow-hidden bg-[#f7f4ee] py-16">
      <div className="persona-shell">
        <div className="persona-panel grid overflow-hidden lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative min-h-[360px] border-b-2 border-black bg-[#151416] lg:border-b-0 lg:border-r-2">
            <Image
              src="/banner/4.jpg"
              alt="Instructor creating a course"
              fill
              className="object-cover opacity-80"
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,209,255,0.55),rgba(255,45,63,0.62))]" />
            <div className="absolute bottom-6 left-6 right-6 border-2 border-black bg-white p-5 shadow-[7px_7px_0_#151416] sm:left-auto sm:max-w-sm">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-[#ff2d3f]">
                Instructor rank
              </p>
              <p className="mt-2 text-2xl font-black leading-tight text-[#151416]">
                Turn your expertise into a clear learning path.
              </p>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-10 lg:p-12">
            <span className="persona-kicker">Create mode</span>
            <h2 className="mt-5 text-4xl font-black leading-tight text-[#151416] sm:text-5xl">
              Trở thành giảng viên Mentora
            </h2>
            <p className="mt-5 max-w-2xl text-lg font-medium leading-8 text-[#5f5a61]">
              Chia sẻ kiến thức theo từng nhiệm vụ học tập rõ ràng, giúp học viên biết phải làm gì
              tiếp theo và giúp bạn xây dựng cộng đồng riêng.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                ['60M+', 'Học viên'],
                ['120+', 'Quốc gia'],
                ['15K+', 'Giảng viên'],
              ].map(([value, label]) => (
                <div key={label} className="border-2 border-black bg-[#ffd829] p-4 text-center">
                  <p className="text-2xl font-black">{value}</p>
                  <p className="text-xs font-bold uppercase tracking-[0.08em]">{label}</p>
                </div>
              ))}
            </div>

            <Link
              href="/instructor/register"
              className="mt-8 inline-flex h-12 items-center justify-center border-2 border-black bg-[#ff2d3f] px-6 py-3 font-black text-white shadow-[5px_5px_0_#151416] transition-transform hover:-translate-y-0.5"
            >
              Đăng ký giảng dạy
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {features.map(({ title, text, icon: Icon }) => (
            <div key={title} className="border-2 border-black bg-white p-6 shadow-[6px_6px_0_#151416]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center border-2 border-black bg-[#00d1ff]">
                <Icon className="h-6 w-6 text-black" />
              </div>
              <h3 className="text-xl font-black text-[#151416]">{title}</h3>
              <p className="mt-2 font-medium leading-7 text-[#5f5a61]">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BecomeTutorBanner;
