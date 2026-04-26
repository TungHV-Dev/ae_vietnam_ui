export type Locale = 'vi' | 'en';

export type CoreCapability = {
  title: string;
  desc: string;
  image: string;
};

export type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  image?: string;
};

export type ServiceItem = {
  title: string;
  desc: string;
  image: string;
};

export type ArticleItem = {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
};

export const coreCapabilitiesByLocale: Record<Locale, CoreCapability[]> = {
  vi: [
    {
      title: 'Tư vấn và thiết kế hệ thống',
      desc: 'Thiết kế giải pháp điện - điện tử - tự động hóa tối ưu hiệu suất và chi phí.',
      image:
        'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=900&auto=format&fit=crop'
    },
    {
      title: 'Tích hợp AI và IoT',
      desc: 'Nâng cấp dây chuyền với AI vision, predictive maintenance và smart sensors.',
      image:
        'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=900&auto=format&fit=crop'
    },
    {
      title: 'Lập trình và triển khai',
      desc: 'PLC, SCADA, HMI, robot công nghiệp, tích hợp ERP/MES.',
      image:
        'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=900&auto=format&fit=crop'
    },
    {
      title: 'Kiểm định & an toàn vận hành',
      desc: 'Rà soát rủi ro, tiêu chuẩn an toàn điện và tối ưu quy trình vận hành.',
      image:
        'https://images.unsplash.com/photo-1581091012184-5c7b6b4e2c39?q=80&w=900&auto=format&fit=crop'
    },
    {
      title: 'Phân tích dữ liệu sản xuất',
      desc: 'Khai thác dữ liệu thiết bị để tối ưu hiệu suất và giảm downtime.',
      image:
        'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=900&auto=format&fit=crop'
    }
  ],
  en: [
    {
      title: 'System consulting & design',
      desc: 'Design electrical, electronics, and automation systems optimized for performance and cost.',
      image:
        'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=900&auto=format&fit=crop'
    },
    {
      title: 'AI and IoT integration',
      desc: 'Upgrade lines with AI vision, predictive maintenance, and smart sensors.',
      image:
        'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=900&auto=format&fit=crop'
    },
    {
      title: 'Programming & deployment',
      desc: 'PLC, SCADA, HMI, industrial robots, and ERP/MES integration.',
      image:
        'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=900&auto=format&fit=crop'
    },
    {
      title: 'Compliance & operational safety',
      desc: 'Safety audits, electrical standards, and operational optimization.',
      image:
        'https://images.unsplash.com/photo-1581091012184-5c7b6b4e2c39?q=80&w=900&auto=format&fit=crop'
    },
    {
      title: 'Production data analytics',
      desc: 'Turn device data into insights to improve performance and reduce downtime.',
      image:
        'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=900&auto=format&fit=crop'
    }
  ]
};

export const featuredProducts: Product[] = [
  {
    id: 1,
    name: 'Bộ điều khiển PLC S7-1500',
    price: 24500000,
    category: 'PLC',
    image:
      'https://images.unsplash.com/photo-1555617117-08aab73c9ab2?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Biến tần động cơ 5.5kW',
    price: 12800000,
    category: 'Inverter',
    image:
      'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'Camera AI công nghiệp',
    price: 17800000,
    category: 'AI Vision',
    image:
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 4,
    name: 'Bộ cảm biến nhiệt độ',
    price: 3200000,
    category: 'Sensor',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 5,
    name: 'Tủ điều khiển trung tâm',
    price: 42000000,
    category: 'Cabinet',
    image:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 6,
    name: 'Nguồn công nghiệp 24V',
    price: 1800000,
    category: 'Power',
    image:
      'https://images.unsplash.com/photo-1581091215367-59ab6a61766c?q=80&w=900&auto=format&fit=crop'
  }
];

export const allProducts: Product[] = [
  ...featuredProducts,
  { id: 7, name: 'HMI màn hình 10 inch', price: 8900000, category: 'HMI' },
  { id: 8, name: 'Servo Driver 1kW', price: 15600000, category: 'Servo' },
  { id: 9, name: 'Module I/O mở rộng', price: 4600000, category: 'PLC' },
  { id: 10, name: 'Cảm biến tiệm cận', price: 2700000, category: 'Sensor' },
  { id: 11, name: 'Robot hàn công nghiệp', price: 168000000, category: 'Robot' },
  { id: 12, name: 'Gateway IIoT', price: 6900000, category: 'IoT' },
  { id: 13, name: 'Bộ nguồn UPS công nghiệp', price: 15200000, category: 'Power' },
  { id: 14, name: 'Bộ điều khiển PID', price: 2400000, category: 'Controller' },
  { id: 15, name: 'Camera nhiệt hồng ngoại', price: 21400000, category: 'AI Vision' }
];

export const servicesByLocale: Record<Locale, ServiceItem[]> = {
  vi: [
    {
      title: 'Thiết kế hệ thống điện công nghiệp',
      desc: 'Tư vấn, lập bản vẽ, tính toán tải, và giám sát thi công.',
      image:
        'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=900&auto=format&fit=crop'
    },
    {
      title: 'Tự động hóa nhà máy',
      desc: 'Lập trình PLC/SCADA, tự động hóa dây chuyền, tích hợp robot.',
      image:
        'https://images.unsplash.com/photo-1518190171695-bbbb69c4a901?q=80&w=900&auto=format&fit=crop'
    },
    {
      title: 'Giải pháp AI cho sản xuất',
      desc: 'Kiểm tra chất lượng, đếm sản phẩm, cảnh báo lỗi theo thời gian thực.',
      image:
        'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=900&auto=format&fit=crop'
    },
    {
      title: 'Bảo trì và nâng cấp hệ thống',
      desc: 'Kiểm định, bảo trì định kỳ, tối ưu hiệu suất.',
      image:
        'https://images.unsplash.com/photo-1581091012184-5c7b6b4e2c39?q=80&w=900&auto=format&fit=crop'
    },
    {
      title: 'Cung cấp thiết bị chính hãng',
      desc: 'Thiết bị điện - điện tử công nghiệp, bảo hành rõ ràng.',
      image:
        'https://images.unsplash.com/photo-1581092335397-9583eb92c232?q=80&w=900&auto=format&fit=crop'
    },
    {
      title: 'Đào tạo và chuyển giao',
      desc: 'Đào tạo vận hành, tài liệu kỹ thuật, chuyển giao công nghệ.',
      image:
        'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=900&auto=format&fit=crop'
    }
  ],
  en: [
    {
      title: 'Industrial electrical system design',
      desc: 'Consulting, drawings, load calculation, and construction supervision.',
      image:
        'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=900&auto=format&fit=crop'
    },
    {
      title: 'Factory automation',
      desc: 'PLC/SCADA programming, line automation, and robot integration.',
      image:
        'https://images.unsplash.com/photo-1518190171695-bbbb69c4a901?q=80&w=900&auto=format&fit=crop'
    },
    {
      title: 'AI solutions for production',
      desc: 'Quality inspection, counting, and real-time defect alerts.',
      image:
        'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=900&auto=format&fit=crop'
    },
    {
      title: 'Maintenance and upgrades',
      desc: 'Inspection, preventive maintenance, and performance optimization.',
      image:
        'https://images.unsplash.com/photo-1581091012184-5c7b6b4e2c39?q=80&w=900&auto=format&fit=crop'
    },
    {
      title: 'Authorized equipment supply',
      desc: 'Industrial electrical and electronic devices with clear warranty.',
      image:
        'https://images.unsplash.com/photo-1581092335397-9583eb92c232?q=80&w=900&auto=format&fit=crop'
    },
    {
      title: 'Training and handover',
      desc: 'Operational training, technical documentation, and transfer.',
      image:
        'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=900&auto=format&fit=crop'
    }
  ]
};

export const partners = [
  {
    name: 'Schneider',
    image: '/logos/schneider.png'
  },
  {
    name: 'Siemens',
    image: '/logos/siemens.png'
  },
  {
    name: 'ABB',
    image: '/logos/abb.png'
  },
  {
    name: 'Mitsubishi',
    image: '/logos/mitsubishi.png'
  },
  {
    name: 'Omron',
    image: '/logos/omron.png'
  }
];

export const articlesByLocale: Record<Locale, ArticleItem[]> = {
  vi: [
    {
      id: 1,
      title: 'Lựa chọn PLC cho dây chuyền đóng gói',
      excerpt: 'Các tiêu chí quan trọng khi chọn PLC: IO, tốc độ xử lý, kết nối và mở rộng.',
      date: '2025-11-22',
      category: 'Tự động hóa',
      image:
        'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 2,
      title: 'AI vision trong kiểm tra lỗi sản phẩm',
      excerpt: 'Ứng dụng camera AI để phát hiện khuyết tật trên dây chuyền công nghiệp.',
      date: '2025-12-05',
      category: 'AI',
      image:
        'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 3,
      title: 'Top 5 biến tần tiết kiệm điện năng',
      excerpt: 'So sánh các dòng biến tần phổ biến và khuyến nghị theo công suất.',
      date: '2026-01-08',
      category: 'Thiết bị điện',
      image:
        'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 4,
      title: 'Thiết kế tủ điện an toàn',
      excerpt: 'Các nguyên tắc về dòng điện, cầu dao, và chống sét lan truyền.',
      date: '2026-01-19',
      category: 'An toàn điện',
      image:
        'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 5,
      title: 'Giải pháp IIoT kết nối nhà máy',
      excerpt: 'Mô hình thu thập dữ liệu, gateway, và phân tích real-time.',
      date: '2026-02-02',
      category: 'IIoT',
      image:
        'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 6,
      title: 'Thiết kế mạng công nghiệp chuẩn hóa',
      excerpt: 'Gợi ý cấu trúc mạng OT/IT, VLAN và phân tách vùng an toàn.',
      date: '2026-02-10',
      category: 'Mạng công nghiệp',
      image:
        'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 7,
      title: 'Robot AGV trong kho thông minh',
      excerpt: 'Cách chọn AGV phù hợp, thiết kế tuyến đường và tích hợp WMS.',
      date: '2026-02-14',
      category: 'Robot',
      image:
        'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 8,
      title: 'Cảm biến lực và ứng dụng trong lắp ráp',
      excerpt: 'Ứng dụng cảm biến lực để kiểm soát chất lượng và độ chính xác.',
      date: '2026-02-18',
      category: 'Cảm biến',
      image:
        'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 9,
      title: 'Tiêu chuẩn an toàn máy móc IEC 60204-1',
      excerpt: 'Những điểm cần lưu ý khi thiết kế hệ thống điện cho máy công nghiệp.',
      date: '2026-02-22',
      category: 'An toàn điện',
      image:
        'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 10,
      title: 'HMI/SCADA: Thiết kế màn hình trực quan',
      excerpt: 'Nguyên tắc UI/UX giúp vận hành nhanh và giảm sai sót.',
      date: '2026-02-26',
      category: 'SCADA',
      image:
        'https://images.unsplash.com/photo-1518190171695-bbbb69c4a901?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 11,
      title: 'Giám sát năng lượng cho nhà máy',
      excerpt: 'Tổng quan giải pháp đo lường và tối ưu tiêu thụ điện.',
      date: '2026-03-02',
      category: 'Năng lượng',
      image:
        'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 12,
      title: 'Bảo trì dự đoán với AI',
      excerpt: 'Các bước triển khai predictive maintenance hiệu quả.',
      date: '2026-03-06',
      category: 'AI',
      image:
        'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 13,
      title: 'Thiết kế tủ điều khiển chuẩn công nghiệp',
      excerpt: 'Bố trí thiết bị, tản nhiệt và tiêu chuẩn wiring.',
      date: '2026-03-10',
      category: 'Thiết bị điện',
      image:
        'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 14,
      title: 'Giải pháp camera nhiệt trong bảo trì',
      excerpt: 'Phát hiện điểm nóng sớm để ngăn ngừa sự cố.',
      date: '2026-03-14',
      category: 'AI',
      image:
        'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 15,
      title: 'Tối ưu hóa dây chuyền đóng gói',
      excerpt: 'Các bước nâng cấp tốc độ và giảm lỗi vận hành.',
      date: '2026-03-18',
      category: 'Tự động hóa',
      image:
        'https://images.unsplash.com/photo-1518190171695-bbbb69c4a901?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 16,
      title: 'Cách chọn biến tần cho bơm/quạt',
      excerpt: 'Tính toán công suất, hiệu suất và lựa chọn tối ưu.',
      date: '2026-03-22',
      category: 'Thiết bị điện',
      image:
        'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 17,
      title: 'Ứng dụng edge computing trong nhà máy',
      excerpt: 'Xử lý dữ liệu tại biên để giảm độ trễ và tăng độ tin cậy.',
      date: '2026-03-26',
      category: 'IIoT',
      image:
        'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 18,
      title: 'Tích hợp robot hàn trong dây chuyền',
      excerpt: 'Lưu ý về an toàn, layout và lập trình.',
      date: '2026-03-30',
      category: 'Robot',
      image:
        'https://images.unsplash.com/photo-1518190171695-bbbb69c4a901?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 19,
      title: 'Đồng bộ dữ liệu OT/IT',
      excerpt: 'Kết nối PLC với hệ thống ERP/MES một cách an toàn.',
      date: '2026-04-03',
      category: 'Mạng công nghiệp',
      image:
        'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 20,
      title: 'Chuẩn hóa tài liệu kỹ thuật dự án',
      excerpt: 'Template và checklist giúp giảm rủi ro triển khai.',
      date: '2026-04-07',
      category: 'Quản lý dự án',
      image:
        'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=900&auto=format&fit=crop'
    }
  ],
  en: [
    {
      id: 1,
      title: 'Choosing PLCs for packaging lines',
      excerpt: 'Key criteria: IO count, processing speed, connectivity, and scalability.',
      date: '2025-11-22',
      category: 'Automation',
      image:
        'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 2,
      title: 'AI vision for defect inspection',
      excerpt: 'Using AI cameras to detect defects on industrial production lines.',
      date: '2025-12-05',
      category: 'AI',
      image:
        'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 3,
      title: 'Top 5 energy-saving inverters',
      excerpt: 'Compare popular inverter lines and recommendations by power range.',
      date: '2026-01-08',
      category: 'Electrical',
      image:
        'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 4,
      title: 'Safe control cabinet design',
      excerpt: 'Principles for current, circuit breakers, and surge protection.',
      date: '2026-01-19',
      category: 'Safety',
      image:
        'https://images.unsplash.com/photo-1581091012184-5c7b6b4e2c39?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 5,
      title: 'IIoT connectivity for factories',
      excerpt: 'Data collection models, gateways, and real-time analytics.',
      date: '2026-02-02',
      category: 'IIoT',
      image:
        'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 6,
      title: 'Industrial network design best practices',
      excerpt: 'Segmentation, VLANs, and secure OT/IT integration guidance.',
      date: '2026-02-10',
      category: 'Industrial Network',
      image:
        'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 7,
      title: 'AGV robots for smart warehouses',
      excerpt: 'Selecting AGVs, routing design, and WMS integration tips.',
      date: '2026-02-14',
      category: 'Robotics',
      image:
        'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 8,
      title: 'Force sensors in precision assembly',
      excerpt: 'How force sensing improves quality and repeatability.',
      date: '2026-02-18',
      category: 'Sensors',
      image:
        'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 9,
      title: 'Machine safety standard IEC 60204-1',
      excerpt: 'Key considerations for electrical system compliance.',
      date: '2026-02-22',
      category: 'Safety',
      image:
        'https://images.unsplash.com/photo-1581091012184-5c7b6b4e2c39?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 10,
      title: 'HMI/SCADA screen design principles',
      excerpt: 'UX guidelines for faster operation and fewer errors.',
      date: '2026-02-26',
      category: 'SCADA',
      image:
        'https://images.unsplash.com/photo-1518190171695-bbbb69c4a901?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 11,
      title: 'Factory energy monitoring overview',
      excerpt: 'Measurement and optimization strategies for power usage.',
      date: '2026-03-02',
      category: 'Energy',
      image:
        'https://images.unsplash.com/photo-1555617117-08aab73c9ab2?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 12,
      title: 'Predictive maintenance with AI',
      excerpt: 'A practical approach to deploying PdM systems.',
      date: '2026-03-06',
      category: 'AI',
      image:
        'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 13,
      title: 'Control cabinet design standards',
      excerpt: 'Layout, thermal, and wiring practices for reliability.',
      date: '2026-03-10',
      category: 'Electrical',
      image:
        'https://images.unsplash.com/photo-1581092335397-9583eb92c232?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 14,
      title: 'Thermal cameras for maintenance',
      excerpt: 'Detect hot spots early to prevent failures.',
      date: '2026-03-14',
      category: 'AI',
      image:
        'https://images.unsplash.com/photo-1581091215367-59ab6a61766c?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 15,
      title: 'Packaging line optimization',
      excerpt: 'Steps to increase throughput and reduce errors.',
      date: '2026-03-18',
      category: 'Automation',
      image:
        'https://images.unsplash.com/photo-1518190171695-bbbb69c4a901?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 16,
      title: 'Choosing inverters for pumps and fans',
      excerpt: 'Power sizing, efficiency, and selection tips.',
      date: '2026-03-22',
      category: 'Electrical',
      image:
        'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 17,
      title: 'Edge computing for factories',
      excerpt: 'Reduce latency and improve reliability with edge nodes.',
      date: '2026-03-26',
      category: 'IIoT',
      image:
        'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 18,
      title: 'Integrating welding robots',
      excerpt: 'Safety, layout, and programming best practices.',
      date: '2026-03-30',
      category: 'Robotics',
      image:
        'https://images.unsplash.com/photo-1518190171695-bbbb69c4a901?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 19,
      title: 'Synchronizing OT/IT data',
      excerpt: 'Secure PLC to ERP/MES integration approaches.',
      date: '2026-04-03',
      category: 'Industrial Network',
      image:
        'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=900&auto=format&fit=crop'
    },
    {
      id: 20,
      title: 'Standardized project documentation',
      excerpt: 'Templates and checklists to reduce delivery risks.',
      date: '2026-04-07',
      category: 'Project Management',
      image:
        'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=900&auto=format&fit=crop'
    }
  ]
};

export function getCoreCapabilities(locale: string): CoreCapability[] {
  return coreCapabilitiesByLocale[locale as Locale] || coreCapabilitiesByLocale.vi;
}

export function getServices(locale: string): ServiceItem[] {
  return servicesByLocale[locale as Locale] || servicesByLocale.vi;
}

export function getArticles(locale: string): ArticleItem[] {
  return articlesByLocale[locale as Locale] || articlesByLocale.vi;
}
