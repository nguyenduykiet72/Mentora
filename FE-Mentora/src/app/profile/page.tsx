'use client';

import React, { useEffect, useState } from 'react';
import ProfileSidebar from '@/components/ProfileSideBar/ProfileSidebar';
import { useAuth } from '@/contexts/AuthContext';
import api from '@/apis/api';
import toast from 'react-hot-toast';
import { ProfileFormData } from '@/interfaces/profile-form';
import { AxiosError } from 'axios';
import { Globe, Linkedin, Save, Sparkles, Youtube, type LucideIcon } from 'lucide-react';

const inputClass =
  'w-full border-2 border-black bg-white px-4 py-3 font-semibold outline-none transition-shadow focus:shadow-[4px_4px_0_#ffd829]';

const socialLinks: Array<[keyof ProfileFormData, string, LucideIcon]> = [
  ['websiteLink', 'Website', Globe],
  ['linkedinLink', 'LinkedIn', Linkedin],
  ['youtubeLink', 'YouTube', Youtube],
  ['facebookLink', 'Facebook', Globe],
];

export default function ProfilePage() {
  const { user, refetchUser } = useAuth();
  const [isUpdating, setIsUpdating] = useState(false);
  const [formData, setFormData] = useState<ProfileFormData>({
    fullName: '',
    title: '',
    description: '',
    websiteLink: '',
    facebookLink: '',
    linkedinLink: '',
    youtubeLink: '',
  });
  const [language, setLanguage] = useState('Tiếng Việt');

  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.fullName || 'Mentora Player',
        title: user.title || 'Frontend learner on a full-stack quest',
        description:
          user.description ||
          'I am building practical skills through focused lessons, hands-on projects, and clear weekly goals.',
        websiteLink: user.websiteLink || 'mentora.dev/player',
        facebookLink: user.facebookLink || 'mentora.player',
        linkedinLink: user.linkedinLink || 'mentora-player',
        youtubeLink: user.youtubeLink || 'mentora-lab',
      });
    }
  }, [user]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      setIsUpdating(true);
      const updateData = { ...formData };

      if (updateData.websiteLink && !/^https?:\/\//.test(updateData.websiteLink)) {
        updateData.websiteLink = `https://${updateData.websiteLink}`;
      }

      const token = localStorage.getItem('accessToken');
      const response = await api.patch('user/profile', updateData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.data) {
        toast.success('Cập nhật hồ sơ thành công');
        await refetchUser();
        window.dispatchEvent(new CustomEvent('profile-updated'));
      }
    } catch (error) {
      if (error instanceof AxiosError && error.response && error.response.data) {
        toast.error('Không thể lưu lên API, dữ liệu mock vẫn hiển thị để thiết kế FE');
      } else {
        toast.error('Không thể lưu lên API, dữ liệu mock vẫn hiển thị để thiết kế FE');
      }
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f4ee] py-8">
      <div className="persona-shell">
        <div className="persona-panel overflow-hidden bg-white">
          <div className="flex flex-col md:flex-row">
            <ProfileSidebar />

            <main className="w-full p-6 md:flex-1 lg:p-10">
              <div className="mb-8 grid gap-5 border-b-2 border-black pb-8 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <span className="persona-kicker">Profile setup</span>
                  <h1 className="mt-4 text-4xl font-black leading-tight text-[#151416] sm:text-5xl">
                    Hồ sơ công khai
                  </h1>
                  <p className="mt-3 max-w-2xl text-base font-medium leading-7 text-[#5f5a61]">
                    Tạo một player card rõ ràng để giảng viên và học viên khác hiểu mục tiêu, kỹ
                    năng và kênh liên hệ của bạn.
                  </p>
                </div>

                <div className="border-2 border-black bg-[#00d1ff] p-4 text-black shadow-[5px_5px_0_#151416]">
                  <p className="text-xs font-black uppercase tracking-[0.14em]">Profile score</p>
                  <p className="text-3xl font-black">82%</p>
                </div>
              </div>

              <section className="grid gap-5 lg:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-black uppercase tracking-[0.08em]">
                    Tên hiển thị
                  </label>
                  <input name="fullName" value={formData.fullName} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-black uppercase tracking-[0.08em]">
                    Danh hiệu
                  </label>
                  <input name="title" value={formData.title} onChange={handleChange} className={inputClass} />
                </div>
                <div className="lg:col-span-2">
                  <label className="mb-2 block text-sm font-black uppercase tracking-[0.08em]">
                    Giới thiệu
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    className={`${inputClass} min-h-[140px] resize-y`}
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-black uppercase tracking-[0.08em]">
                    Ngôn ngữ
                  </label>
                  <select value={language} onChange={(e) => setLanguage(e.target.value)} className={inputClass}>
                    <option value="Tiếng Việt">Tiếng Việt</option>
                    <option value="English">English</option>
                  </select>
                </div>
              </section>

              <section className="mt-10">
                <div className="mb-5 flex items-center gap-3">
                  <Sparkles className="h-5 w-5 text-[#ff2d3f]" />
                  <h2 className="text-2xl font-black text-[#151416]">Liên kết xã hội</h2>
                </div>
                <div className="grid gap-4 lg:grid-cols-2">
                  {socialLinks.map(([name, label, Icon]) => (
                    <label key={name} className="flex border-2 border-black bg-white">
                      <span className="flex min-w-[120px] items-center gap-2 border-r-2 border-black bg-[#151416] px-3 text-sm font-black text-white">
                        <Icon className="h-4 w-4" />
                        {label}
                      </span>
                      <input
                        name={name}
                        value={String(formData[name] || '')}
                        onChange={handleChange}
                        className="min-w-0 flex-1 px-4 py-3 font-semibold outline-none"
                      />
                    </label>
                  ))}
                </div>
              </section>

              <div className="mt-10 flex justify-start">
                <button
                  onClick={handleSave}
                  disabled={isUpdating}
                  className="inline-flex items-center border-2 border-black bg-[#ff2d3f] px-8 py-3 font-black text-white shadow-[5px_5px_0_#151416] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                >
                  {isUpdating ? (
                    <div className="mr-2 h-5 w-5 animate-spin rounded-full border-2 border-white border-t-[#ffd829]"></div>
                  ) : (
                    <Save className="mr-2 h-5 w-5" />
                  )}
                  Lưu hồ sơ
                </button>
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
