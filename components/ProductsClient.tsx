'use client';

import { useMemo, useState } from 'react';
import { t } from '@/lib/i18n';

type ProductShowcase = {
  name: string;
  desc: string;
  status: string;
  image: string;
};

type ProductGroup = {
  key: string;
  title: string;
  desc: string;
  items: ProductShowcase[];
};

const productGroupsByLocale: Record<string, ProductGroup[]> = {
  vi: [
    {
      key: 'automation',
      title: 'Tự động hóa & điều khiển',
      desc: 'Các hệ thống điều khiển, giám sát và vận hành dây chuyền sản xuất.',
      items: [
        {
          name: 'Tủ điều khiển trung tâm PLC/SCADA',
          desc: 'Thiết kế và triển khai tủ điều khiển cho dây chuyền sản xuất, tích hợp giám sát vận hành theo thời gian thực.',
          status: 'Đã triển khai',
          image: 'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?q=80&w=900&auto=format&fit=crop'
        },
        {
          name: 'Hệ thống HMI vận hành máy',
          desc: 'Giao diện vận hành cho kỹ thuật viên, hỗ trợ cảnh báo lỗi, trạng thái thiết bị và nhật ký sản xuất.',
          status: 'Đã build',
          image: 'https://images.unsplash.com/photo-1555617117-08aab73c9ab2?q=80&w=900&auto=format&fit=crop'
        },
        {
          name: 'Module điều khiển servo & biến tần',
          desc: 'Cụm điều khiển chuyển động cho máy công nghiệp, tối ưu tốc độ, độ ổn định và an toàn vận hành.',
          status: 'Đã triển khai',
          image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=900&auto=format&fit=crop'
        }
      ]
    },
    {
      key: 'ai-vision',
      title: 'AI Vision & kiểm tra chất lượng',
      desc: 'Các giải pháp camera AI, nhận diện lỗi và phân tích dữ liệu hình ảnh.',
      items: [
        {
          name: 'Camera AI kiểm tra lỗi sản phẩm',
          desc: 'Nhận diện lỗi bề mặt, sai lệch kích thước và phân loại sản phẩm ngay trên dây chuyền.',
          status: 'Đã build',
          image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=900&auto=format&fit=crop'
        },
        {
          name: 'Bộ đếm sản phẩm bằng thị giác máy',
          desc: 'Theo dõi số lượng sản phẩm, phát hiện thiếu hụt và đồng bộ dữ liệu với dashboard sản xuất.',
          status: 'Đã triển khai',
          image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=900&auto=format&fit=crop'
        }
      ]
    },
    {
      key: 'iiot',
      title: 'IIoT & dữ liệu sản xuất',
      desc: 'Kết nối thiết bị, gateway và nền tảng dữ liệu phục vụ giám sát nhà máy.',
      items: [
        {
          name: 'Gateway IIoT thu thập dữ liệu máy',
          desc: 'Kết nối PLC, cảm biến và thiết bị hiện trường để đưa dữ liệu lên hệ thống giám sát tập trung.',
          status: 'Đã triển khai',
          image: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=900&auto=format&fit=crop'
        },
        {
          name: 'Dashboard giám sát hiệu suất thiết bị',
          desc: 'Theo dõi downtime, cảnh báo bất thường và trực quan hóa chỉ số vận hành theo từng khu vực.',
          status: 'Đã build',
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=900&auto=format&fit=crop'
        }
      ]
    },
    {
      key: 'power',
      title: 'Hạ tầng điện & an toàn vận hành',
      desc: 'Các cụm thiết bị điện công nghiệp, nguồn, cảm biến và giải pháp bảo vệ hệ thống.',
      items: [
        {
          name: 'Bộ nguồn và UPS công nghiệp',
          desc: 'Giải pháp cấp nguồn ổn định cho tủ điều khiển, thiết bị đo lường và hệ thống sản xuất quan trọng.',
          status: 'Đã triển khai',
          image: 'https://images.unsplash.com/photo-1581091215367-59ab6a61766c?q=80&w=900&auto=format&fit=crop'
        },
        {
          name: 'Cụm cảm biến giám sát nhiệt độ',
          desc: 'Theo dõi nhiệt độ, cảnh báo ngưỡng rủi ro và hỗ trợ bảo trì phòng ngừa cho thiết bị.',
          status: 'Đã build',
          image: 'https://images.unsplash.com/photo-1581091012184-5c7b6b4e2c39?q=80&w=900&auto=format&fit=crop'
        }
      ]
    }
  ],
  en: [
    {
      key: 'automation',
      title: 'Automation & control',
      desc: 'Control, monitoring, and operation systems for production lines.',
      items: [
        {
          name: 'PLC/SCADA central control cabinet',
          desc: 'Designed and deployed control cabinets for production lines with real-time operation monitoring.',
          status: 'Deployed',
          image: 'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?q=80&w=900&auto=format&fit=crop'
        },
        {
          name: 'Machine operation HMI system',
          desc: 'Operator interface for technicians with fault alerts, equipment status, and production logs.',
          status: 'Built',
          image: 'https://images.unsplash.com/photo-1555617117-08aab73c9ab2?q=80&w=900&auto=format&fit=crop'
        },
        {
          name: 'Servo and inverter control module',
          desc: 'Motion control package for industrial machines, optimized for speed, stability, and safety.',
          status: 'Deployed',
          image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=900&auto=format&fit=crop'
        }
      ]
    },
    {
      key: 'ai-vision',
      title: 'AI Vision & quality inspection',
      desc: 'AI camera, defect detection, and image analytics solutions.',
      items: [
        {
          name: 'AI camera for product defect inspection',
          desc: 'Detects surface defects, dimensional variance, and product classes directly on the line.',
          status: 'Built',
          image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=900&auto=format&fit=crop'
        },
        {
          name: 'Machine-vision product counter',
          desc: 'Tracks output quantity, detects missing items, and syncs production data to dashboards.',
          status: 'Deployed',
          image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=900&auto=format&fit=crop'
        }
      ]
    },
    {
      key: 'iiot',
      title: 'IIoT & production data',
      desc: 'Device connectivity, gateways, and data platforms for factory monitoring.',
      items: [
        {
          name: 'IIoT gateway for machine data',
          desc: 'Connects PLCs, sensors, and field devices to centralized monitoring systems.',
          status: 'Deployed',
          image: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=900&auto=format&fit=crop'
        },
        {
          name: 'Equipment performance dashboard',
          desc: 'Monitors downtime, abnormal alerts, and operational metrics across production areas.',
          status: 'Built',
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=900&auto=format&fit=crop'
        }
      ]
    },
    {
      key: 'power',
      title: 'Power infrastructure & operational safety',
      desc: 'Industrial power devices, sensors, and protection solutions for critical systems.',
      items: [
        {
          name: 'Industrial power supply and UPS package',
          desc: 'Stable power solution for control cabinets, measurement devices, and critical production systems.',
          status: 'Deployed',
          image: 'https://images.unsplash.com/photo-1581091215367-59ab6a61766c?q=80&w=900&auto=format&fit=crop'
        },
        {
          name: 'Temperature monitoring sensor package',
          desc: 'Tracks temperature, alerts risk thresholds, and supports preventive equipment maintenance.',
          status: 'Built',
          image: 'https://images.unsplash.com/photo-1581091012184-5c7b6b4e2c39?q=80&w=900&auto=format&fit=crop'
        }
      ]
    }
  ]
};

export default function ProductsClient({ locale }: { locale: string }) {
  const [query, setQuery] = useState('');
  const [activeGroup, setActiveGroup] = useState('all');
  const groups = productGroupsByLocale[locale] || productGroupsByLocale.vi;

  const filteredGroups = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return groups
      .filter((group) => activeGroup === 'all' || group.key === activeGroup)
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => {
          if (!normalizedQuery) return true;
          return `${item.name} ${item.desc} ${group.title}`.toLowerCase().includes(normalizedQuery);
        })
      }))
      .filter((group) => group.items.length > 0);
  }, [activeGroup, groups, query]);

  return (
    <main className="py-10">
      <div className="mx-auto w-[min(1180px,92vw)]">
        <div className="mb-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h1 className="text-2xl font-bold leading-tight text-slate-900 dark:text-slate-100 md:text-[28px]">
              {t(locale, 'pages.products.title')}
            </h1>
            <input
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-soft outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-100 dark:border-slate-800/70 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20 md:w-80"
              placeholder={t(locale, 'pages.products.search')}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <p className="mt-4 max-w-3xl text-slate-500 dark:text-slate-400">
            {t(locale, 'pages.products.desc')}
          </p>
        </div>

        <div className="mb-8 flex gap-3 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => setActiveGroup('all')}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${
              activeGroup === 'all'
                ? 'border-blue-600 bg-blue-600 text-white shadow-soft'
                : 'border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            {t(locale, 'pages.products.allGroups')}
          </button>
          {groups.map((group) => (
            <button
              key={group.key}
              type="button"
              onClick={() => setActiveGroup(group.key)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                activeGroup === group.key
                  ? 'border-blue-600 bg-blue-600 text-white shadow-soft'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {group.title}
            </button>
          ))}
        </div>

        <div className="space-y-12">
          {filteredGroups.map((group) => (
            <section key={group.key}>
              <div className="mb-5">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{group.title}</h2>
                <div className="mt-3 h-1 w-32 rounded-full bg-blue-600" />
                <p className="mt-4 max-w-3xl text-slate-500 dark:text-slate-400">{group.desc}</p>
              </div>

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => (
                  <article
                    key={item.name}
                    className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-soft transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_24px_48px_rgba(37,99,235,0.16)] dark:border-slate-800/70 dark:bg-slate-900"
                  >
                    <div
                      className="h-44 bg-cover bg-center transition duration-300 group-hover:scale-[1.03]"
                      style={{ backgroundImage: `url(${item.image})` }}
                    />
                    <div className="p-5">
                      <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600 dark:bg-blue-500/10 dark:text-blue-300">
                        {item.status}
                      </span>
                      <h3 className="mt-4 text-lg font-bold leading-snug text-slate-900 dark:text-slate-100">
                        {item.name}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                        {item.desc}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        {filteredGroups.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center font-semibold text-slate-500 shadow-soft dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            {t(locale, 'pages.products.empty')}
          </div>
        ) : null}
      </div>
    </main>
  );
}
