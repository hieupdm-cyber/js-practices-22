Q1. Clean Code là gì?

Clean Code là cách viết code rõ ràng, dễ đọc, dễ hiểu và dễ bảo trì. Code không chỉ cần chạy đúng mà còn phải giúp lập trình viên khác dễ dàng tiếp quản. Việc đặt tên biến có ý nghĩa và chia nhỏ chức năng giúp hạn chế lỗi. 

Q2. Tại sao nên tách điều kiện phức tạp thành các biến Boolean?

Việc này giúp code dễ đọc và dễ hiểu hơn. Thay vì phải phân tích nhiều điều kiện trong một dòng, em có thể đặt tên cho từng điều kiện theo ý nghĩa nghiệp vụ. Ví dụ isEligible hoặc hasEnoughBalance. Điều này cũng giúp việc debug và bảo trì thuận tiện hơn.

Q3. De Morgan's Laws là gì?

De Morgan's Laws là hai quy luật biến đổi biểu thức logic khi sử dụng phép phủ định. Hai quy luật là !(A && B) = !A || !B và !(A || B) = !A && !B. Khi phủ định biểu thức, ta phải đảo cả từng điều kiện và toán tử logic.

Q4. Tại sao phải chuyển && thành || khi phủ định biểu thức?

Vì chỉ cần một điều kiện sai thì toàn bộ phép AND sẽ sai. Do đó, phủ định của AND là OR giữa các điều kiện phủ định. Điều này giúp biểu diễn chính xác trường hợp ít nhất một điều kiện không được thỏa mãn.

Q5. Nếu áp dụng sai De Morgan's Laws thì sao?

Chương trình có thể trả về kết quả sai dù cú pháp JavaScript hoàn toàn hợp lệ. Ví dụ, hệ thống có thể cho phép đặt vé khi người dùng chưa đăng nhập hoặc không có hộ chiếu hợp lệ. Điều này gây ra lỗi nghiệp vụ và ảnh hưởng đến tính chính xác của hệ thống.

Q6. Tạo cho tôi test cases
const testCases = [
    {
        id: "TC01",
        description: "Tất cả điều kiện hợp lệ",
        user: { isLoggedIn: true, hasValidPassport: true, age: 20, accountBalance: 5000 },
        flight: { availableSeats: 5, price: 1000 },
        expected: "Thành công: Đặt vé hợp lệ"
    },
    {
        id: "TC02",
        description: "Người dùng chưa đăng nhập",
        user: { isLoggedIn: false, hasValidPassport: true, age: 20, accountBalance: 5000 },
        flight: { availableSeats: 5, price: 1000 },
        expected: "Từ chối: Vui lòng đăng nhập để tiếp tục"
    },
    {
        id: "TC03",
        description: "Hộ chiếu không hợp lệ",
        user: { isLoggedIn: true, hasValidPassport: false, age: 20, accountBalance: 5000 },
        flight: { availableSeats: 5, price: 1000 },
        expected: "Từ chối: Hộ chiếu không hợp lệ hoặc hết hạn"
    },
    {
        id: "TC04",
        description: "Chưa đủ 18 tuổi",
        user: { isLoggedIn: true, hasValidPassport: true, age: 17, accountBalance: 5000 },
        flight: { availableSeats: 5, price: 1000 },
        expected: "Từ chối: Khách hàng chưa đủ 18 tuổi"
    },
    {
        id: "TC05",
        description: "Vừa đủ 18 tuổi",
        user: { isLoggedIn: true, hasValidPassport: true, age: 18, accountBalance: 5000 },
        flight: { availableSeats: 5, price: 1000 },
        expected: "Thành công: Đặt vé hợp lệ"
    },
    {
        id: "TC06",
        description: "Số dư thấp hơn giá vé",
        user: { isLoggedIn: true, hasValidPassport: true, age: 20, accountBalance: 999 },
        flight: { availableSeats: 5, price: 1000 },
        expected: "Từ chối: Số dư không đủ"
    },
    {
        id: "TC07",
        description: "Số dư vừa đủ thanh toán",
        user: { isLoggedIn: true, hasValidPassport: true, age: 20, accountBalance: 1000 },
        flight: { availableSeats: 5, price: 1000 },
        expected: "Thành công: Đặt vé hợp lệ"
    },
    {
        id: "TC08",
        description: "Chuyến bay hết ghế",
        user: { isLoggedIn: true, hasValidPassport: true, age: 20, accountBalance: 5000 },
        flight: { availableSeats: 0, price: 1000 },
        expected: "Từ chối: Chuyến bay đã hết chỗ"
    },
    {
        id: "TC09",
        description: "Chuyến bay chỉ còn một ghế",
        user: { isLoggedIn: true, hasValidPassport: true, age: 20, accountBalance: 5000 },
        flight: { availableSeats: 1, price: 1000 },
        expected: "Thành công: Đặt vé hợp lệ"
    },
    {
        id: "TC10",
        description: "Giá vé bằng 0",
        user: { isLoggedIn: true, hasValidPassport: true, age: 20, accountBalance: 5000 },
        flight: { availableSeats: 5, price: 0 },
        expected: "Thành công: Đặt vé hợp lệ"
    }
];

testCases.forEach((test) => {
    const actual = verifyBooking(test.user, test.flight);

    console.log(
        `${test.id} - ${test.description}:`,
        actual === test.expected ? "PASS" : "FAIL",
        "| Expected:", test.expected,
        "| Actual:", actual
    );
});