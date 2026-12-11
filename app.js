/**
 * HỆ THỐNG XÁC DUYỆT ĐẶT VÉ - SKYTICKET (LEGACY CODE)
 * Tình trạng: Lỗi Arrow Anti-Pattern (if-else lồng nhau quá sâu).
 */
function verifyBooking(user, flight) {
    if (user.isLoggedIn === false) {
        return "Từ chối: Vui lòng đăng nhập để tiếp tục";
    };

    if (user.hasValidPassport === false) {
        return "Từ chối: Hộ chiếu không hợp lệ hoặc hết hạn";
    };

    if (user.age < 18) {
        return "Từ chối: Khách hàng chưa đủ 18 tuổi";
    };

    if (flight.availableSeats <= 0) {
        return "Từ chối: Chuyến bay đã hết chỗ";
    };

    if (user.accountBalance < flight.price) {
        return "Từ chối: Số dư không đủ";
    };

    return "Thành công: Đặt vé hợp lệ";

}

// --- KHU VỰC THỬ NGHIỆM CỦA HỌC VIÊN ---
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

// Kết quả
// TC01 - Tất cả điều kiện hợp lệ: PASS | Expected: Thành công: Đặt vé hợp lệ | Actual: Thành công: Đặt vé hợp lệ
// TC02 - Người dùng chưa đăng nhập: PASS | Expected: Từ chối: Vui lòng đăng nhập để tiếp tục | Actual: Từ chối: Vui lòng đăng nhập để tiếp tục
// TC03 - Hộ chiếu không hợp lệ: PASS | Expected: Từ chối: Hộ chiếu không hợp lệ hoặc hết hạn | Actual: Từ chối: Hộ chiếu không hợp lệ hoặc hết hạn
// TC04 - Chưa đủ 18 tuổi: PASS | Expected: Từ chối: Khách hàng chưa đủ 18 tuổi | Actual: Từ chối: Khách hàng chưa đủ 18 tuổi
// TC05 - Vừa đủ 18 tuổi: PASS | Expected: Thành công: Đặt vé hợp lệ | Actual: Thành công: Đặt vé hợp lệ
// TC06 - Số dư thấp hơn giá vé: PASS | Expected: Từ chối: Số dư không đủ | Actual: Từ chối: Số dư không đủ
// TC07 - Số dư vừa đủ thanh toán: PASS | Expected: Thành công: Đặt vé hợp lệ | Actual: Thành công: Đặt vé hợp lệ
// TC08 - Chuyến bay hết ghế: PASS | Expected: Từ chối: Chuyến bay đã hết chỗ | Actual: Từ chối: Chuyến bay đã hết chỗ
// TC09 - Chuyến bay chỉ còn một ghế: PASS | Expected: Thành công: Đặt vé hợp lệ | Actual: Thành công: Đặt vé hợp lệ
// TC10 - Giá vé bằng 0: PASS | Expected: Thành công: Đặt vé hợp lệ | Actual: Thành công: Đặt vé hợp lệ
