export type Locale = 'vi' | 'en';

export const locales: Locale[] = ['vi', 'en'];

export const dictionary = {
  vi: {
    brand: {
      name: 'AE Việt Nam',
      tagline: 'Công ty giải pháp công nghệ',
      ariaLabel: 'Công ty giải pháp công nghệ AE Việt Nam'
    },
    nav: {
      home: 'Trang chủ',
      products: 'Sản phẩm',
      services: 'Dịch vụ',
      articles: 'Bài viết kỹ thuật',
      contact: 'Liên hệ',
      contactConsulting: 'Tư vấn / hợp tác',
      contactSupport: 'Đề nghị hỗ trợ',
      login: 'Đăng nhập'
    },
    hero: {
      title: 'Giải pháp điện - điện tử - tự động hóa và AI cho doanh nghiệp',
      subtitle: 'Tư vấn, thiết kế, triển khai hệ thống, cung cấp thiết bị, và chuyển giao kỹ thuật theo chuẩn công nghiệp.',
      ctaPrimary: 'Nhận tư vấn',
      ctaSecondary: 'Xem catalog'
    },
    sections: {
      about: 'Về chúng tôi',
      aboutDesc: 'AE Việt Nam đồng hành cùng doanh nghiệp trong tư vấn, thiết kế và triển khai các giải pháp công nghệ công nghiệp.',
      core: 'Năng lực cốt lõi',
      coreDesc: 'Cách tiếp cận hệ thống, dữ liệu, và thiết bị được đồng bộ trong một hệ sinh thái.',
      products: 'Sản phẩm tiêu biểu',
      productsDesc: 'Chọn lọc các thiết bị nổi bật cho hệ thống tự động hóa và AI.',
      services: 'Các dịch vụ',
      servicesDesc: 'Dịch vụ tư vấn, thiết kế, triển khai và bảo trì trọn gói.',
      partners: 'Các đối tác',
      partnersDesc: 'Đồng hành cùng các hãng công nghệ hàng đầu.'
    },
    homeServices: {
      visualPrefix: 'AE Việt Nam mang đến',
      highlights: [
        ['Khảo sát hiện trạng', 'Thiết kế giải pháp', 'Tối ưu chi phí', 'Giám sát triển khai'],
        ['PLC/SCADA', 'Tích hợp robot', 'Tủ điều khiển', 'Chuẩn hóa vận hành'],
        ['AI Vision', 'Cảnh báo lỗi', 'Phân tích dữ liệu', 'Báo cáo realtime'],
        ['Bảo trì định kỳ', 'Nâng cấp thiết bị', 'Kiểm định hệ thống', 'Giảm thời gian dừng'],
        ['Thiết bị chính hãng', 'Tư vấn lựa chọn', 'Bảo hành rõ ràng', 'Hỗ trợ kỹ thuật'],
        ['Tài liệu vận hành', 'Đào tạo đội ngũ', 'Chuyển giao công nghệ', 'Hỗ trợ sau dự án']
      ]
    },
    aboutHome: {
      eyebrow: 'Đối tác công nghệ cho doanh nghiệp công nghiệp',
      title: 'Kết nối chuyên môn kỹ thuật với mục tiêu vận hành thực tế',
      desc: 'Chúng tôi tập trung vào các giải pháp điện, điện tử, tự động hóa, AI và IIoT giúp doanh nghiệp nâng cao hiệu suất, kiểm soát chất lượng và chuẩn hóa vận hành. Mỗi dự án được tiếp cận từ bài toán thực tế, hiện trạng nhà máy và khả năng mở rộng dài hạn.',
      point1: 'Tư vấn giải pháp theo nhu cầu vận hành cụ thể',
      point2: 'Thiết kế hệ thống rõ ràng, dễ bảo trì và mở rộng',
      point3: 'Đồng hành triển khai, đào tạo và chuyển giao kỹ thuật',
      point4: 'Ưu tiên tính ổn định, an toàn và hiệu quả khi đưa vào vận hành',
      point5: 'Tối ưu chi phí đầu tư theo từng giai đoạn phát triển',
      stat1Value: '50+',
      stat1Label: 'dịch vụ & giải pháp',
      stat2Value: '24h',
      stat2Label: 'phản hồi tư vấn',
      stat3Value: '5+',
      stat3Label: 'nhóm năng lực kỹ thuật'
    },
    pages: {
      products: {
        title: 'Sản phẩm & giải pháp đã triển khai',
        desc: 'Tổng hợp các sản phẩm công nghệ, hệ thống và giải pháp AE Việt Nam đã build hoặc triển khai trong thực tế.',
        search: 'Tìm theo tên sản phẩm hoặc giải pháp',
        all: 'Tất cả',
        allGroups: 'Tất cả nhóm',
        showcaseLabel: 'Showcase công nghệ',
        showcaseCount: 'sản phẩm / giải pháp',
        empty: 'Không tìm thấy sản phẩm hoặc giải pháp phù hợp.',
        sortNew: 'Mới nhất',
        sortOld: 'Cũ nhất',
        sortAsc: 'Giá tăng dần',
        sortDesc: 'Giá giảm dần',
        addToCart: 'Thêm vào giỏ',
        cart: 'Giỏ hàng',
        cartEmpty: 'Chưa có sản phẩm nào.',
        total: 'Tổng'
      },
      services: {
        title: 'Dịch vụ kỹ thuật',
        desc: 'Đội ngũ kỹ sư đồng hành từ khảo sát, thiết kế đến vận hành.'
      },
      articles: {
        title: 'Bài viết kỹ thuật',
        desc: 'Cập nhật giải pháp mới, chia sẻ kinh nghiệm và case study thực tế.',
        search: 'Tìm kiếm bài viết',
        featured: 'Bài viết tiêu biểu',
        all: 'Tất cả lĩnh vực',
        newest: 'Mới nhất',
        latestBlock: 'Các bài viết mới nhất',
        allBlock: 'Tất cả bài viết',
        readMore: 'Đọc thêm'
      },
      contact: {
        title: 'Liên hệ',
        desc: 'Cung cấp thông tin để đội ngũ kỹ sư liên hệ trong 24 giờ.'
      }
    },
    contact: {
      companyTitle: 'Thông tin công ty',
      formTitle: 'Gửi yêu cầu tư vấn',
      name: 'Họ và tên',
      email: 'Email',
      phone: 'Số điện thoại',
      company: 'Tên công ty',
      position: 'Chức vụ / Vai trò',
      industry: 'Ngành nghề / Loại hình',
      product: 'Sản phẩm / Hệ thống cần hỗ trợ',
      issueType: 'Loại vấn đề cần hỗ trợ',
      supportLevel: 'Mức độ ưu tiên',
      message: 'Mô tả yêu cầu',
      submit: 'Gửi thông tin',
      hint: 'Hãy để lại thông tin, đội ngũ kỹ sư sẽ phản hồi sớm nhất.',
      robotCheck: 'Tôi xác nhận mình không phải robot',
      formSwitcherTitle: 'Chọn loại yêu cầu',
      consultingTab: 'Tư vấn / hợp tác',
      supportTab: 'Đề nghị hỗ trợ',
      consultingTitle: 'Gửi yêu cầu tư vấn / hợp tác',
      consultingHint: 'Phù hợp cho nhu cầu tư vấn giải pháp, triển khai dự án hoặc trao đổi hợp tác.',
      consultingSubmit: 'Gửi thông tin',
      supportTitle: 'Gửi đề nghị hỗ trợ',
      supportHint: 'Phù hợp khi cần hỗ trợ kỹ thuật, vận hành, bảo trì hoặc xử lý sự cố hệ thống.',
      supportSubmit: 'Gửi yêu cầu',
      recaptchaLoading: 'Đang tải xác minh reCAPTCHA...',
      recaptchaMissing: 'Thiếu cấu hình reCAPTCHA. Cần cung cấp site key để bật xác minh.',
      recaptchaError: 'Xác minh reCAPTCHA thất bại. Vui lòng thử lại.',
      recaptchaVerified: 'Xác minh reCAPTCHA thành công.',
      commitmentTitle: 'Cam kết',
      commitment1: 'Phản hồi trong 24 giờ làm việc',
      commitment2: 'Tư vấn chuyên gia theo ngành',
      commitment3: 'Bảo mật thông tin doanh nghiệp',
      consultingPoint1: 'Tiếp nhận nhu cầu tư vấn và hợp tác theo từng ngành',
      consultingPoint2: 'Có thể lên lịch khảo sát hoặc họp chuyên môn',
      consultingPoint3: 'Đề xuất hướng triển khai phù hợp với ngân sách',
      supportPoint1: 'Ưu tiên phân loại vấn đề và mức độ ảnh hưởng',
      supportPoint2: 'Kỹ sư phụ trách sẽ liên hệ để xác minh thông tin',
      supportPoint3: 'Hỗ trợ điều phối xử lý từ xa hoặc tại hiện trường'
    },
    login: {
      badge: 'AE Viet Nam Admin',
      title: 'Đăng nhập quản trị hệ thống',
      subtitle: 'Sử dụng tài khoản admin để truy cập hệ thống quản trị.',
      imageTitle: 'Hệ thống quản trị kỹ thuật',
      imageDesc: 'Đăng nhập để quản lý sản phẩm, bài viết và dịch vụ.',
      email: 'Email',
      password: 'Mật khẩu',
      remember: 'Ghi nhớ đăng nhập',
      forgot: 'Quên mật khẩu?',
      robotCheck: 'Xác minh bạn không phải robot để đăng nhập',
      recaptchaLoading: 'Đang tải xác minh reCAPTCHA...',
      recaptchaMissing: 'Thiếu cấu hình reCAPTCHA. Cần cung cấp site key để bật xác minh.',
      recaptchaError: 'Xác minh reCAPTCHA thất bại. Vui lòng thử lại.',
      recaptchaVerified: 'Xác minh reCAPTCHA thành công.'
    },
    footer: {
      linksTitle: 'Liên kết',
      connectTitle: 'Kết nối',
      products: 'Sản phẩm',
      services: 'Dịch vụ',
      articles: 'Bài viết kỹ thuật',
      contact: 'Liên hệ',
      linkedin: 'LinkedIn',
      facebook: 'Facebook',
      youtube: 'YouTube',
      zalo: 'Zalo OA',
      address: 'Địa chỉ: 268 Nguyễn Văn Linh, Q7, TP. HCM',
      worktime: 'Giờ làm việc: 08:00 - 18:00 (Thứ 2 - Thứ 6)',
      hotline: 'Hotline: 0909 123 456',
      emailLabel: 'Email: contact@thuanco.vn'
    },
    labels: {
      service: 'Dịch vụ',
      viewDetail: 'Tìm hiểu thêm',
      contact: 'Liên hệ'
    }
  },
  en: {
    brand: {
      name: 'AE Viet Nam',
      tagline: 'Technology Solutions Company',
      ariaLabel: 'AE Viet Nam Technology Solutions Company'
    },
    nav: {
      home: 'Home',
      products: 'Products',
      services: 'Services',
      articles: 'Technical Articles',
      contact: 'Contact',
      contactConsulting: 'Consulting / Partnership',
      contactSupport: 'Support Request',
      login: 'Login'
    },
    hero: {
      title: 'Electrical, electronics, automation, and AI solutions for industry',
      subtitle: 'Consulting, design, deployment, equipment supply, and technical knowledge transfer with industrial standards.',
      ctaPrimary: 'Get consultation',
      ctaSecondary: 'View catalog'
    },
    sections: {
      about: 'About us',
      aboutDesc: 'AE Viet Nam partners with businesses in consulting, designing, and deploying industrial technology solutions.',
      core: 'Core capabilities',
      coreDesc: 'A system-first approach where data, hardware, and software are unified.',
      products: 'Featured products',
      productsDesc: 'Curated equipment for automation and AI-driven factories.',
      services: 'Services',
      servicesDesc: 'End-to-end consulting, design, deployment, and maintenance.',
      partners: 'Partners',
      partnersDesc: 'Working alongside leading technology brands.'
    },
    homeServices: {
      visualPrefix: 'AE Viet Nam delivers',
      highlights: [
        ['Site assessment', 'Solution design', 'Cost optimization', 'Deployment supervision'],
        ['PLC/SCADA', 'Robot integration', 'Control cabinets', 'Operation standardization'],
        ['AI Vision', 'Defect alerts', 'Data analytics', 'Realtime reporting'],
        ['Preventive maintenance', 'Equipment upgrades', 'System inspection', 'Downtime reduction'],
        ['Authorized equipment', 'Selection consulting', 'Clear warranty', 'Technical support'],
        ['Operation documents', 'Team training', 'Technology handover', 'Post-project support']
      ]
    },
    aboutHome: {
      eyebrow: 'Technology partner for industrial businesses',
      title: 'Connecting engineering expertise with real operational goals',
      desc: 'We focus on electrical, electronics, automation, AI, and IIoT solutions that help businesses improve performance, quality control, and operational standards. Each project starts from real production needs, current site conditions, and long-term scalability.',
      point1: 'Solution consulting based on specific operational needs',
      point2: 'Clear system design that is maintainable and scalable',
      point3: 'Deployment support, training, and technical handover',
      point4: 'Prioritizing stability, safety, and efficiency in operation',
      point5: 'Optimizing investment cost across each growth stage',
      stat1Value: '50+',
      stat1Label: 'services & solutions',
      stat2Value: '24h',
      stat2Label: 'consulting response',
      stat3Value: '5+',
      stat3Label: 'technical capability groups'
    },
    pages: {
      products: {
        title: 'Delivered products & solutions',
        desc: 'A showcase of technology products, systems, and solutions AE Viet Nam has built or deployed in real projects.',
        search: 'Search by product or solution name',
        all: 'All',
        allGroups: 'All groups',
        showcaseLabel: 'Technology showcase',
        showcaseCount: 'products / solutions',
        empty: 'No matching product or solution found.',
        sortNew: 'Newest',
        sortOld: 'Oldest',
        sortAsc: 'Price: low to high',
        sortDesc: 'Price: high to low',
        addToCart: 'Add to cart',
        cart: 'Cart',
        cartEmpty: 'No items yet.',
        total: 'Total'
      },
      services: {
        title: 'Engineering services',
        desc: 'Engineers supporting you from survey, design, to operation.'
      },
      articles: {
        title: 'Technical articles',
        desc: 'Updates on solutions, experience sharing, and real case studies.',
        search: 'Search articles',
        featured: 'Featured articles',
        all: 'All fields',
        newest: 'Newest',
        latestBlock: 'Latest articles',
        allBlock: 'All articles',
        readMore: 'Read more'
      },
      contact: {
        title: 'Contact',
        desc: 'Provide your details and our engineers will reach out within 24 hours.'
      }
    },
    contact: {
      companyTitle: 'Company information',
      formTitle: 'Request consultation',
      name: 'Full name',
      email: 'Email',
      phone: 'Phone number',
      company: 'Company name',
      position: 'Role / Position',
      industry: 'Industry / Business type',
      product: 'Product / System needing support',
      issueType: 'Issue type',
      supportLevel: 'Priority level',
      message: 'Describe your needs',
      submit: 'Send request',
      hint: 'Leave your details and our engineers will respond soon.',
      robotCheck: 'I confirm that I am not a robot',
      formSwitcherTitle: 'Select request type',
      consultingTab: 'Consulting / Partnership',
      supportTab: 'Support Request',
      consultingTitle: 'Send consulting / partnership request',
      consultingHint: 'Use this form for solution consulting, project discussion, or partnership opportunities.',
      consultingSubmit: 'Send information',
      supportTitle: 'Send support request',
      supportHint: 'Use this form for technical support, maintenance, troubleshooting, or operational issues.',
      supportSubmit: 'Send request',
      recaptchaLoading: 'Loading reCAPTCHA verification...',
      recaptchaMissing: 'reCAPTCHA configuration is missing. Provide a site key to enable verification.',
      recaptchaError: 'reCAPTCHA verification failed. Please try again.',
      recaptchaVerified: 'reCAPTCHA verification successful.',
      commitmentTitle: 'Commitment',
      commitment1: 'Response within 24 business hours',
      commitment2: 'Industry-specific expert consultation',
      commitment3: 'Enterprise data confidentiality',
      consultingPoint1: 'Capture consulting and partnership needs by industry',
      consultingPoint2: 'Can arrange a site survey or technical meeting',
      consultingPoint3: 'Recommend a rollout approach aligned with budget',
      supportPoint1: 'Prioritize issue type and operational impact',
      supportPoint2: 'Assigned engineers will contact you to verify details',
      supportPoint3: 'Coordinate remote or onsite support when needed'
    },
    login: {
      badge: 'AE Viet Nam Admin',
      title: 'Login For Administration',
      subtitle: 'Use your admin account to access the administration system.',
      imageTitle: 'Technical admin system',
      imageDesc: 'Sign in to manage products, articles, and services.',
      email: 'Email',
      password: 'Password',
      remember: 'Remember me',
      forgot: 'Forgot password?',
      robotCheck: 'Verify that you are not a robot to sign in',
      recaptchaLoading: 'Loading reCAPTCHA verification...',
      recaptchaMissing: 'reCAPTCHA configuration is missing. Provide a site key to enable verification.',
      recaptchaError: 'reCAPTCHA verification failed. Please try again.',
      recaptchaVerified: 'reCAPTCHA verification successful.'
    },
    footer: {
      linksTitle: 'Links',
      connectTitle: 'Connect',
      products: 'Products',
      services: 'Services',
      articles: 'Technical Articles',
      contact: 'Contact',
      linkedin: 'LinkedIn',
      facebook: 'Facebook',
      youtube: 'YouTube',
      zalo: 'Zalo OA',
      address: 'Address: 268 Nguyen Van Linh, District 7, HCMC',
      worktime: 'Working hours: 08:00 - 18:00 (Mon - Fri)',
      hotline: 'Hotline: 0909 123 456',
      emailLabel: 'Email: contact@thuanco.vn'
    },
    labels: {
      service: 'Service',
      viewDetail: 'View detail',
      contact: 'Contact'
    }
  }
} as const;

export function t(locale: string, keyPath: string) {
  const parts = keyPath.split('.');
  let current: any = dictionary[(locale as Locale) || 'vi'] || dictionary.vi;
  for (const key of parts) {
    current = current?.[key];
  }
  return current || keyPath;
}
