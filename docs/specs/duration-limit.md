# Spec: Giới hạn thời lượng một lịch

## Vấn đề
Có người giữ phòng cả ngày rồi chỉ dùng một tiếng.

## Phạm vi
- Làm: mỗi lịch dài từ 15 phút trở lên, áp dụng khi **đặt mới** và khi **đổi giờ**. Giới hạn tối đa theo phòng: **Phòng Mai** tối đa **4 giờ** (240 phút); các phòng còn lại (**Phòng Sen**, **Phòng Trúc**, và mặc định nếu có phòng khác) tối đa **2 giờ** (120 phút).
- Không làm: hạn mức theo người; tự động sửa hoặc hủy các lịch đã đặt trước đây (kể cả lịch dài quá hạn mức mới).

## Hành vi
- Lịch quá ngắn (< 15 phút) hoặc vượt quá giới hạn tối đa của phòng thì không lưu, hiện lời báo nói rõ giới hạn (ví dụ: tối thiểu 15 phút; tối đa 4 giờ với Phòng Mai hoặc 2 giờ với phòng khác).
- Khi **đổi giờ** một lịch đã có (kể cả lịch cũ trước đây dài hơn hạn mức), giờ mới phải tuân theo đúng giới hạn của phòng đó; nếu vi phạm thì từ chối và giữ nguyên lịch cũ.

## Tiêu chí nghiệm thu
1. **Phòng Mai** đặt mới 4 giờ (08:00-12:00) thì thành công; đặt mới 4 giờ 1 phút (08:00-12:01) thì bị từ chối.
2. **Phòng Sen** / **Phòng Trúc** đặt mới 2 giờ (09:00-11:00) thì thành công; đặt mới 2 giờ 1 phút (09:00-11:01) thì bị từ chối.
3. Đặt mới 15 phút (09:00-09:15) ở bất kỳ phòng nào thì thành công; đặt 14 phút (09:00-09:14) thì bị từ chối.
4. **Phòng Sen** đổi giờ một lịch thành 2 giờ 1 phút (09:00-11:01) thì bị từ chối, lịch cũ giữ nguyên.
5. **Phòng Mai** đổi giờ một lịch thành 4 giờ (08:00-12:00) thì thành công; đổi thành 4 giờ 1 phút (08:00-12:01) thì bị từ chối, lịch cũ giữ nguyên.
6. Các lịch đã đặt trước khi đổi quy tắc vẫn được giữ nguyên trong dữ liệu và hiển thị bình thường.
