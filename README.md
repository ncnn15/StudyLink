# StudyLink Hub

**Kho lưu trữ Link & Tài liệu học tập IT**

Bài tập lớn môn Lập trình Web cơ bản • Nhóm 3 sinh viên

| Mục                 | Nội dung                                                      |
| ------------------- | ------------------------------------------------------------- |
| Công nghệ           | HTML5, CSS3, JavaScript (ES6+), Firebase Auth & Firestore     |
| Quy mô              | 9 trang web hoàn chỉnh (3 trang / thành viên)                 |
| Nguyên tắc cân bằng | Mỗi người nhận đúng 1 Khó • 1 Vừa • 1 Dễ                      |
| Chuẩn chấm điểm     | Responsive `>= 1024px` và `<= 480px`, dùng chung CSS & Config |

## Mục lục

1. [Tổng quan phân công](#1-tổng-quan-phân-công)
2. [Quy ước dữ liệu Firestore](#2-quy-ước-dữ-liệu-firestore)
3. [Công việc chi tiết](#3-công-việc-chi-tiết)
4. [Lộ trình thực hiện](#4-lộ-trình-thực-hiện)
5. [Checklist trước khi nộp](#5-checklist-trước-khi-nộp)

## 1. Tổng quan phân công

Mỗi thành viên phụ trách trọn vẹn **3 trang web (1 Khó + 1 Trung bình + 1 Dễ)** kèm **1 nhiệm vụ nền tảng dùng chung**, để khối lượng code JavaScript và thao tác Firestore đồng đều giữa cả 3 người.

| Thành viên                 | Họ tên & MSSV     | Trang Khó                                 | Trang Trung bình                       | Trang Dễ                  | Phần việc chung                               |
| -------------------------- | ----------------- | ----------------------------------------- | -------------------------------------- | ------------------------- | --------------------------------------------- |
| **TV1** (Khám phá & UI)    | _(Phạm Dương Khanh)_       | `links.html` (Tìm kiếm & Lọc)             | `favorites.html` (Tủ link đã ghim)     | `index.html` (Trang chủ)  | Viết `css/global.css`, Navbar & Footer chung  |
| **TV2** (Tương tác & User) | _(Nguyễn Thành Long)_       | `link-detail.html` (Chi tiết & Bình luận) | `profile.html` (Hồ sơ & Thống kê)      | `register.html` (Đăng ký) | Cấu hình Security Rules & nhập 10–12 link mẫu |
| **TV3** (CRUD & Auth)      | _(Trần Đức Minh)_ | `link-form.html` (Form Thêm / Sửa)        | `my-links.html` (Quản lý link cá nhân) | `login.html` (Đăng nhập)  | Tạo `js/firebase-config.js` & trạng thái Auth |

## 2. Quy ước dữ liệu Firestore

Cả nhóm thống nhất dùng đúng tên collection và tên trường dưới đây.

| Collection  | ID bản ghi                    | Các trường (fields)                                                                            |
| ----------- | ----------------------------- | ---------------------------------------------------------------------------------------------- |
| `users`     | Trùng `uid` của Firebase Auth | `fullName`, `email`, `studentClass` (VD: `'67HTTT1'`), `major`, `createdAt`                    |
| `links`     | Tự động (`addDoc`)            | `title`, `url`, `category`, `resourceType`, `description`, `userId`, `authorName`, `createdAt` |
| `favorites` | `${userId}_${linkId}`         | `userId`, `linkId`, `title`, `url`, `category`, `resourceType`, `savedAt`                      |
| `comments`  | Tự động (`addDoc`)            | `linkId`, `userId`, `authorName`, `content`, `createdAt`                                       |

- **`category`:** `'Lập trình Web'`, `'Cơ sở dữ liệu'`, `'Mạng máy tính'`, `'Cấu trúc dữ liệu'`, `'Công cụ & Git'`
- **`resourceType`:** `'Video'`, `'PDF / Slide'`, `'GitHub'`, `'Bài viết'`
- `favorites` lưu kèm tiêu đề và URL để `favorites.html` hiển thị thẳng, không cần truy vấn lồng.

## 3. Công việc chi tiết

Đánh dấu `[x]` khi hoàn thành.

### Thành viên 1: Khám phá, Tủ lưu trữ & Giao diện chung

> **Lợi thế:** Tái sử dụng cùng một mẫu thẻ tài liệu (Card CSS) cho `links.html`, `favorites.html` và `index.html` nên tiết kiệm đáng kể thời gian dựng giao diện.

#### `links.html`: Kho tài liệu, Tìm kiếm & Lọc đa điều kiện (Khó)

- [ ] **Việc khó: Truy vấn & Lọc kết hợp**
  - Dùng `getDocs()` tải danh sách từ `links`, sắp xếp mới nhất trước.
  - Viết hàm lọc phía trình duyệt theo **3 tiêu chí cùng lúc**: từ khóa (khớp `title` hoặc `description`), môn học (`category`) và loại học liệu (`resourceType`).
  - Đọc tham số `?q=...` hoặc `?category=...` trên URL để tự động lọc khi chuyển từ trang chủ sang.
- [ ] **Việc vừa: Quản lý trạng thái giao diện** (3 trạng thái bắt buộc theo tiêu chí chấm điểm)
  - **Loading:** hiển thị hiệu ứng chờ trong lúc đợi Firestore.
  - **Empty:** thông báo rõ ràng kèm nút **"Xóa bộ lọc"**.
  - **Error:** bắt ngoại lệ bằng `try/catch`, hiện thông báo lỗi thân thiện.
- [ ] **Việc dễ: Lưới thẻ & Responsive**
  - CSS Grid: **3 cột** trên Desktop (`>= 1024px`), **1 cột** trên Mobile (`<= 480px`).
  - Mỗi thẻ có nhãn môn học, nút mở link gốc ở tab mới và nút **"Xem chi tiết"** dẫn sang `link-detail.html?id=...`.

#### `favorites.html`: Danh sách link đã ghim (Trung bình)

- [ ] **Việc khó: Đồng bộ xóa tức thì**
  - Nút **"Bỏ ghim"** gọi `deleteDoc()` xóa bản ghi `${uid}_${linkId}` trong `favorites`.
  - Xóa ngay thẻ khỏi DOM và cập nhật bộ đếm, **không tải lại trang**.
- [ ] **Việc vừa: Bảo vệ trang & Truy vấn UID**
  - Kiểm tra `onAuthStateChanged()`: chưa đăng nhập thì chuyển về `login.html`.
  - Truy vấn `favorites` với `where("userId", "==", currentUser.uid)`, kèm thanh lọc nhanh theo môn học.
- [ ] **Việc dễ: Giao diện trống thân thiện**
  - Khi chưa ghim tài liệu nào, hiển thị khung minh họa kèm nút dẫn sang `links.html`.

#### `index.html`: Trang chủ & Khung giao diện chung (Dễ)

- [ ] **Việc vừa: Dữ liệu nổi bật & Tìm kiếm nhanh**
  - Truy vấn **6 bản ghi mới nhất** (`limit(6)`) từ `links` cho mục **"Tài liệu mới chia sẻ"**.
  - Form tìm kiếm chuyển hướng sang `links.html?q=tu_khoa`.
- [ ] **Việc dễ: Khung dùng chung cho nhóm**
  - Viết `css/global.css` (bảng màu, phông chữ, nút bấm), **Navbar** (thu gọn được trên điện thoại) và **Footer** để TV2, TV3 dùng thống nhất.
  - Dựng banner giới thiệu đề tài và **5 ô chọn nhanh môn học IT** dẫn sang trang danh sách tương ứng.

### Thành viên 2: Chi tiết tương tác, Hồ sơ & Đăng ký

> **Lợi thế:** Nắm trọn luồng dữ liệu người dùng, từ lúc tạo ở `register.html`, thống kê ở `profile.html` đến tên tác giả bình luận ở `link-detail.html`.

#### `link-detail.html`: Chi tiết tài liệu, Ghim & Bình luận (Khó)

- [ ] **Việc khó: Tương tác 2 chiều Ghim & Bình luận**
  - Kiểm tra `${uid}_${linkId}` đã có trong `favorites` chưa để tô sáng nút **"Đã ghim"**. Bấm nút sẽ đảo trạng thái (`setDoc` để ghim, `deleteDoc` để bỏ ghim).
  - Khung gửi bình luận vào `comments` (chặn nội dung rỗng, nhắc đăng nhập nếu chưa có phiên Auth), chèn ngay bình luận vừa gửi lên đầu danh sách.
- [ ] **Việc vừa: Đọc URL & Bắt ngoại lệ**
  - Dùng `URLSearchParams` đọc tham số `id`.
  - Gọi `getDoc()` lấy chi tiết từ `links`, `getDocs()` tải bình luận có `linkId` tương ứng.
  - Nếu thiếu `id` hoặc tài liệu đã bị xóa, hiển thị **"Không tìm thấy tài liệu"** kèm nút quay lại trang danh sách.
- [ ] **Việc dễ: Trình bày chi tiết tài liệu**
  - Hiển thị tiêu đề, người đóng góp, ngày đăng, nhãn môn học, loại tài liệu và mô tả.
  - Nút **"Mở tài liệu gốc"** mở tab mới an toàn với `rel="noopener noreferrer"`.

#### `profile.html`: Hồ sơ cá nhân & Thống kê học tập (Trung bình)

- [ ] **Việc khó: Tổng hợp chỉ số thống kê**
  - Đếm theo `currentUser.uid` để hiển thị **3 thẻ thống kê**: số tài liệu đã đóng góp (`links`), đã ghim (`favorites`), số bình luận đã viết (`comments`).
- [ ] **Việc vừa: Cập nhật hồ sơ & Bảo vệ trang**
  - Route Guard: chưa đăng nhập thì chuyển về `login.html`.
  - Tải `users/{uid}` vào biểu mẫu, dùng `updateDoc()` để sửa Họ tên, Lớp, Chuyên ngành, kèm thông báo lưu thành công.
- [ ] **Việc dễ: Giao diện thẻ sinh viên**
  - Ảnh đại diện lấy chữ cái đầu tên, ô Email `readonly`, nút Đăng xuất; bố cục cân đối trên Desktop và Mobile.

#### `register.html`: Đăng ký & Thiết lập bảo mật Firestore (Dễ)

- [ ] **Việc vừa: Tạo tài khoản kép Auth + Firestore**
  - Gọi `createUserWithEmailAndPassword()`.
  - Sau khi thành công, dùng `setDoc(doc(db, "users", user.uid), ...)` lưu Họ tên, Email, Lớp, ngày tạo, rồi chuyển sang `index.html`.
- [ ] **Việc dễ: Validate form, Rules & Dữ liệu mẫu**
  - Kiểm tra bằng JS: Họ tên không trống, Email đúng định dạng, mật khẩu `>= 6` ký tự, mật khẩu nhập lại trùng khớp.
  - Viết **Firebase Security Rules** cơ bản trên Console (ai cũng đọc được link chung, chỉ chủ sở hữu mới sửa/xóa được bài của mình).
  - Nhập sẵn **10–12 link tài liệu IT mẫu** để cả nhóm chạy thử.

### Thành viên 3: Quản lý CRUD cá nhân & Đăng nhập

> **Lợi thế:** Phụ trách trọn vòng đời Thêm / Xem danh sách riêng / Sửa / Xóa tài liệu của người dùng sau khi đăng nhập.

#### `link-form.html`: Thêm mới & Cập nhật tài liệu, 2 trong 1 (Khó)

- [ ] **Việc khó: Hai chế độ Thêm/Sửa & Phân quyền** (dựa vào tham số `?id=...`)
  - **Không có id (Thêm mới):** đổi tiêu đề thành _"Chia sẻ tài liệu mới"_; khi Lưu gọi `addDoc()` vào `links`, kèm `userId: currentUser.uid` và `authorName`.
  - **Có id (Chỉnh sửa):** gọi `getDoc()` đổ dữ liệu cũ vào form; nếu `data.userId !== currentUser.uid` thì chặn và báo không có quyền sửa, hợp lệ thì gọi `updateDoc()`.
- [ ] **Việc vừa: Kiểm tra dữ liệu đầu vào**
  - Tiêu đề tối thiểu 5 ký tự, bắt buộc chọn Môn học và Loại học liệu.
  - Đường dẫn phải bắt đầu bằng `http://` hoặc `https://` (dùng `new URL(input)` trong `try/catch`).
  - Khóa nút **Lưu** (`disabled`) khi đang gửi để tránh bấm đúp tạo bản ghi trùng.
- [ ] **Việc dễ: Giao diện biểu mẫu một cột**
  - Gồm Tiêu đề, URL gốc, menu chọn Môn học & Loại tài liệu, ô Mô tả (`textarea`) và nút Hủy quay về `my-links.html`.

#### `my-links.html`: Quản lý tài liệu của tôi (Trung bình)

- [ ] **Việc khó: Xóa bản ghi & Cập nhật giao diện**
  - Nút **"Xóa"** bật hộp thoại xác nhận trước khi xóa.
  - Gọi `deleteDoc(doc(db, "links", id))`, xóa dòng khỏi DOM và giảm bộ đếm tổng số bài đăng đi 1.
- [ ] **Việc vừa: Truy vấn riêng tư & Điều hướng Sửa**
  - Chưa đăng nhập thì chuyển về `login.html`; truy vấn `links` với `where("userId", "==", currentUser.uid)`.
  - Nút **"Sửa"** trên từng mục dẫn sang `link-form.html?id=...`.
- [ ] **Việc dễ: Bảng / Thẻ thích ứng màn hình**
  - Desktop (`>= 1024px`): **bảng quản trị** (Tiêu đề, Môn học, Loại, Ngày đăng, Thao tác).
  - Mobile (`<= 480px`): chuyển thành **thẻ xếp dọc** bằng CSS, không tràn ngang.

#### `login.html`: Đăng nhập & Cấu hình Firebase (Dễ)

- [ ] **Việc vừa: Xác thực, Bắt lỗi tiếng Việt & Config chung**
  - Gọi `signInWithEmailAndPassword()`, bắt các lỗi phổ biến (`auth/invalid-credential`, `auth/too-many-requests`, lỗi mạng...) và hiện thông báo tiếng Việt dưới ô nhập.
  - Khởi tạo dự án Firebase, viết `js/firebase-config.js` và hàm cập nhật nút **Đăng nhập / Đăng xuất** trên thanh điều hướng cho cả 9 trang.
- [ ] **Việc dễ: Giao diện đăng nhập**
  - Khung căn giữa gồm Email, Mật khẩu, nút ẩn/hiện mật khẩu và đường dẫn sang `register.html`.

## 4. Lộ trình thực hiện

Phần trên xếp từ **Khó → Dễ** để thấy trọng số từng trang. Khi code thực tế, cả 3 thành viên nên làm ngược lại, **Dễ → Trung bình → Khó**, để có sẵn khung CSS, cấu hình Firebase và dữ liệu mẫu ngay từ ngày thứ 2.

| Giai đoạn                                     | Công việc đồng thời                                                                                                                                                          | Mốc kiểm tra                                                                       |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| **1.** Nền tảng & Trang Dễ (2 ngày đầu)       | **TV3:** `js/firebase-config.js` + `login.html`<br>**TV1:** `css/global.css` (Navbar/Footer) + `index.html`<br>**TV2:** `register.html` + nhập 10–12 bản ghi mẫu vào `links` | Có sẵn khung giao diện, tài khoản đăng nhập thật và dữ liệu mẫu trên Firestore     |
| **2.** Trang Trung bình (3–4 ngày giữa)       | **TV1:** `favorites.html`<br>**TV2:** `profile.html`<br>**TV3:** `my-links.html`                                                                                             | Hoàn thiện luồng cá nhân hóa theo `currentUser.uid`                                |
| **3.** Trang Khó & Ghép luồng (4–5 ngày cuối) | **TV1:** bộ lọc kết hợp trên `links.html`<br>**TV2:** Ghim & Bình luận trên `link-detail.html`<br>**TV3:** 2 chế độ Thêm/Sửa trên `link-form.html`                           | Nối thông suốt 9 trang; kiểm thử chéo Desktop (`>= 1024px`) và Mobile (`<= 480px`) |

## 5. Checklist trước khi nộp

- [ ] **Đủ tỷ lệ xử lý JS/Firebase:** cả 3 trang của mỗi thành viên đều có xử lý JavaScript / truy vấn Firestore thực chất (vượt mức tối thiểu 2/3 trang theo quy định chống chia việc đối phó).
- [ ] **Tổ chức thư mục:** tách rõ `css/`, `js/`, `assets/`; cả 9 trang dùng chung `css/global.css` và `js/firebase-config.js`, không copy-paste cấu hình.
- [ ] **Responsive 2 màn hình:** kiểm tra bằng DevTools trên Desktop (`>= 1024px`) và Mobile (`<= 480px`); không vỡ khung, `my-links.html` không tràn ngang trên điện thoại.
- [ ] **Bảo mật & Dữ liệu mẫu:** đã bật Firebase Security Rules (chỉ sửa/xóa được bài có `userId` trùng `uid` đăng nhập), không lộ khóa nhạy cảm có tính phí, có sẵn 10–15 tài liệu mẫu.
