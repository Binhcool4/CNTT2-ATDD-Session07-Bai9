# Plan: Giới hạn thời lượng theo phòng

| Task | File sẽ sửa | Kết quả mong đợi | Cách kiểm |
|---|---|---|---|
| 1 | `server/duration.js` | `checkDuration(startTime, endTime, roomName)` cho Phòng Mai tối đa 240 phút (4 giờ), phòng khác tối đa 120 phút (2 giờ), tối thiểu 15 phút, báo lỗi rõ giới hạn | Gọi hàm với 14, 15, 120, 121, 240, 241 phút cho Phòng Mai và phòng khác |
| 2 | `server/index.js` | `POST /api/bookings` lấy tên phòng và kiểm thời lượng theo phòng; `PATCH /api/bookings/:id/reschedule` bổ sung gọi `checkDuration` theo phòng (sửa lỗi chưa kiểm khi đổi giờ ở bản cũ) | Đặt mới Phòng Mai 4 giờ (thành công), 4 giờ 1 phút (từ chối); Đổi giờ Phòng Sen 2 giờ 1 phút (từ chối, lịch cũ giữ nguyên) |
| 3 | Không sửa | Build sạch và không đụng dữ liệu lịch đã đặt trước | Chạy `npm run build` và kiểm tra lại các tiêu chí nghiệm thu của spec mới |
