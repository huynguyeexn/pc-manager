# PC Manager 🖥️

Ứng dụng web quản lý máy tính trong mạng nội bộ (LAN), cho phép kiểm tra trạng thái, bật máy từ xa (Wake-on-LAN) và tắt máy từ hệ điều hành Windows/Linux.

## ✨ Tính năng chính

- **Quản lý danh sách**: Thêm, sửa, xóa máy tính với tên, địa chỉ IP và địa chỉ MAC.
- **Kiểm tra trạng thái**: Tự động ping để kiểm tra máy tính đang Online hay Offline.
- **Wake-on-LAN (WOL)**: Gửi gói tin Magic Packet để khởi động máy tính từ xa qua địa chỉ MAC.
- **Tắt máy từ xa**: Sử dụng lệnh `net rpc` để tắt máy tính chạy Windows trong mạng.
- **Thông báo ntfy.sh**: Tự động gửi thông báo đến điện thoại/máy tính qua ntfy.sh khi PC thay đổi trạng thái Online/Offline (sau 3 lần kiểm tra để đảm bảo chính xác).
- **Bảo mật cơ bản**: Tích hợp Basic Authentication để hạn chế quyền truy cập.
- **Lưu trữ nhẹ nhàng**: Sử dụng file JSON (`pcs.json`) để lưu dữ liệu, không cần cơ sở dữ liệu phức tạp.

## 🛠️ Công nghệ sử dụng

- **Backend**: Node.js, Express.js.
- **Frontend**: Vue.js 3 (Vite), Bootstrap 5, Bootstrap Icons.
- **Thư viện**: `express-basic-auth`, `ping`, `wakeonlan`, `bcryptjs`.

## 🚀 Cài đặt và Chạy

### 1. Yêu cầu hệ thống

- Đã cài đặt [Node.js](https://nodejs.org/).
- Hệ thống cần cài đặt các công cụ dòng lệnh sau để các tính năng Power hoạt động:
  - **Wake-on-LAN**: `sudo apt install wakeonlan` (trên Linux).
  - **Net RPC (cho Shutdown)**: `sudo apt install samba-common-bin` (trên Linux).

### 2. Cài đặt Project

```bash
# 1. Tải project về máy

# 2. Chạy kịch bản triển khai tự động (Tự kiểm tra, cài đặt và build)
npm run setup

# 3. Khởi động ứng dụng
# Chế độ phát triển (Cả Back & Front với Hot-reload)
npm run dev

# HOẶC Chế độ Production (Sau khi đã chạy setup)
npm start
```

Ứng dụng sẽ chạy tại: `http://localhost:3000`

### 4. Đăng nhập

Mặc định (sẽ yêu cầu tạo mới nếu lần đầu khởi chạy):

- **Username**: `admin`
- **Password**: `pcninja` (Hoặc thông tin bạn tự thiết lập)

## 📝 Lưu ý quan trọng

1. **Wake-on-LAN**: Đảm bảo máy mục tiêu đã được bật tính năng "Wake on Magic Packet" trong BIOS/UEFI và Driver Card mạng.
2. **Remote Shutdown**:
   - Máy mục tiêu (Windows) cần cho phép nhận lệnh RPC.
   - Bạn có thể cần cấu hình Registry `LocalAccountTokenFilterPolicy` trên máy Windows để cho phép tắt máy từ xa mà không bị chặn quyền Admin.
3. **Cấu hình**: Bạn có thể thay đổi cổng (Default: 3000) trong `server/server.js` và quản lý người dùng tại `server/data/users.json`.
4. **ntfy.sh**: Để nhận thông báo, hãy tạo một topic trên [ntfy.sh](https://ntfy.sh) (ví dụ: `https://ntfy.sh/my_pc_alerts`) và điền URL này vào phần cấu hình máy tính.

## 📂 Cấu trúc thư mục

- `server/`: Backend (Controller, Routes, Utils, Data).
- `client-vue/`: Frontend nguồn (Vue.js + Vite).
- `client/`: (Legacy) Giao diện cũ bằng Vanilla JS.

---
Phát triển bởi **Antigravity**.
