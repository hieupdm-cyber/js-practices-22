# 1. Việc làm phẳng mã nguồn bằng Guard Clauses giúp ích gì cho Cyclomatic Complexity?

Guard Clauses giúp giảm độ phức tạp trong cấu trúc lồng nhau, khiến code dễ đọc và dễ kiểm soát luồng xử lý hơn. Tuy nhiên, nó không làm giảm Cyclomatic Complexity về mặt số lượng nhánh điều kiện, vì mỗi câu lệnh if vẫn tạo thêm một nhánh. Lợi ích chính là giảm Cognitive Complexity (độ khó khi đọc và hiểu code).

# 2. Nếu thêm điều kiện kiểm tra hành khách có nằm trong danh sách cấm bay thì việc chèn code dễ hơn ở điểm nào?

Em chỉ cần thêm một khối if riêng, ví dụ if (user.isBanned) return "Từ chối: Hành khách nằm trong danh sách cấm bay";. Không cần thay đổi các điều kiện hiện tại hoặc lồng thêm if-else. Nhờ đó, code dễ mở rộng, dễ bảo trì và hạn chế ảnh hưởng đến logic cũ.