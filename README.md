# Website AE Việt Nam

Đây là source code frontend cho website AE Việt Nam, được xây dựng bằng Next.js, React, TypeScript và Tailwind CSS.

## 1. Cần cài gì trước?

Trước khi chạy source code, máy cần có:

- Node.js phiên bản 18 trở lên.
- npm. Công cụ này thường được cài sẵn kèm Node.js.

Kiểm tra nhanh bằng lệnh:

```bash
node -v
npm -v
```

Nếu máy chưa có Node.js, hãy cài bản LTS từ trang chính thức của Node.js.

## 2. Cài đặt source code

Mở Terminal, đi vào thư mục frontend:

```bash
cd thuan_co_fe
```

Cài các thư viện cần thiết:

```bash
npm install
```

Nếu trong dự án có file `.env.example`, có thể tạo file `.env` từ file mẫu:

```bash
cp .env.example .env
```

## 3. Chạy website ở môi trường phát triển

Chạy lệnh:

```bash
npm run dev
```

Sau khi chạy thành công, mở trình duyệt và truy cập:

```text
http://localhost:3000
```

Website sẽ tự chuyển về trang tiếng Việt tại:

```text
http://localhost:3000/vi
```

Khi sửa code, trình duyệt thường sẽ tự cập nhật lại mà không cần build lại thủ công.

## 4. Build website để deploy

Build source code:

```bash
npm run build
```

Nếu build thành công, có thể chạy thử bản production bằng lệnh:

```bash
npm run start
```

Sau đó mở:

```text
http://localhost:3000
```

## 5. Build dạng static export

Dự án có hỗ trợ export ra HTML tĩnh khi cần deploy lên hosting static.

Trên macOS hoặc Linux:

```bash
NEXT_OUTPUT=export npm run build
```

Trên Windows PowerShell:

```powershell
$env:NEXT_OUTPUT="export"; npm run build
```

Sau khi build xong, thư mục output là:

```text
out
```

Có thể upload toàn bộ thư mục `out` lên hosting static.

## 6. Các lệnh hay dùng

```bash
npm run dev      # Chạy website khi phát triển
npm run build    # Build website
npm run start    # Chạy bản production sau khi build
npm run lint     # Kiểm tra lint nếu cấu hình lint khả dụng
```

## 7. Cấu trúc thư mục chính

```text
app/          Cấu trúc route theo Next.js App Router
components/   Các component dùng lại trong giao diện
lib/          Cấu hình brand, dữ liệu mock, i18n
public/       Hình ảnh, logo, icon public
```

## 8. Lưu ý cho người mới

- Không sửa trực tiếp trong `node_modules`.
- Code giao diện chính nằm trong `app`, `components` và `lib`.
- Logo website đang nằm trong `public/assets`.
- Nếu gặp lỗi sau khi đổi thư viện, hãy thử chạy lại `npm install`.
