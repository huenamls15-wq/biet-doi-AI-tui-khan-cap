# Biệt đội AI: Chiếc túi khẩn cấp (V8)

Trang web giúp học sinh tiểu học vùng mưa lũ nhận biết đồ vật bằng AI, xếp túi khẩn cấp và luyện tình huống an toàn. Trường Tiểu học Trung học cơ sở Hùng Sơn, xã Tràng Định, tỉnh Lạng Sơn.

## Đưa lên GitHub Pages
1. Giải nén, chọn **tất cả** tệp và hai thư mục `anh`, `chu`, kéo vào trang "Upload files" của kho mã.
2. Bấm "Commit changes", chờ vài phút rồi mở trang. Camera chỉ chạy khi mở bằng địa chỉ https.
3. Hai tệp cũ `mohinh1.js`, `mohinh2.js` không còn dùng, có thể xóa.

## Tệp hay sửa
| Tệp | Dùng để |
| --- | --- |
| `thong-tin.js` | Tên đội, thành viên, trường, khai báo nguồn |
| `du-lieu-doi.js` | Dữ liệu ảnh thật của đội (thay bằng tệp xuất từ mục Dạy AI) |
| `ung-dung.js` | Danh sách đồ vật, câu hỏi, cách AI quyết định |
| `giao-dien.css` | Màu sắc, bố cục |

## Việc của đội: dữ liệu và thử nghiệm
1. **Đo trước.** Chọn "AI trên thiết bị", quét đồ thật, xác nhận đúng hay sai. Mỗi món nên quét ít nhất 10 lần, đổi góc và ánh sáng.
2. **Dạy AI.** Mục Dạy AI: chụp khoảng 30 ảnh thật cho mỗi món trong 8 món cần có, và "Nền trống".
3. **Đo sau.** Chọn "AI trên thiết bị + ảnh đội em dạy", quét lại. Dùng đồ vật hoặc góc chụp **khác** với lúc dạy thì kết quả mới công bằng.
4. **Lấy số liệu.** Mục Nhật ký: xem bảng nhầm lẫn của từng chế độ, tải CSV để đưa vào báo cáo.
5. **Đưa lên web.** Mục Dạy AI, bấm "Xuất cho trang web", chép đè `du-lieu-doi.js` lên GitHub.

## AI trực tuyến (tùy chọn)
Cần Cloudflare Worker riêng của giáo viên. Trang chỉ được phép kết nối tới địa chỉ `*.workers.dev`. **Không ghi mã truy cập vào mã nguồn hoặc GitHub.** Nếu muốn giám khảo dùng thử, tạo mã tạm thời, ghi trong hồ sơ dự thi và hủy sau khi chấm.

## Khai báo
MobileNetV2 huấn luyện sẵn trên ImageNet; TensorFlow.js (Apache 2.0); phông Baloo 2 và Be Vietnam Pro (SIL OFL). Mã chương trình, hình 3D, 138 hình mẫu tổng hợp và phần soạn câu hỏi tình huống có sự hỗ trợ của công cụ AI.
