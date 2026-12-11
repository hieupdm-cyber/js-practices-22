/**
 * HỆ THỐNG XÁC DUYỆT ĐẶT VÉ - SKYTICKET (LEGACY CODE)
 * Tình trạng: Lỗi Arrow Anti-Pattern (if-else lồng nhau quá sâu).
 */
function verifyBooking(user, flight) {
    let status = "";

    // BAD CODE: 5 tầng điều kiện lồng nhau khiến code phình to sang bên phải
    if (user.isLoggedIn === true) {
        if (user.hasValidPassport === true) {
            if (user.age >= 18) {
                if (flight.availableSeats > 0) {
                    if (user.accountBalance >= flight.price) {
                        status = "Thành công: Đặt vé hợp lệ";
                    } else {
                        status = "Từ chối: Số dư không đủ";
                    }
                } else {
                    status = "Từ chối: Chuyến bay đã hết chỗ";
                }
            } else {
                status = "Từ chối: Khách hàng chưa đủ 18 tuổi";
            }
        } else {
            status = "Từ chối: Hộ chiếu không hợp lệ hoặc hết hạn";
        }
    } else {
        status = "Từ chối: Vui lòng đăng nhập để tiếp tục";
    }

    return status;
}

// --- KHU VỰC THỬ NGHIỆM CỦA HỌC VIÊN ---
const testUser = { isLoggedIn: true, hasValidPassport: true, age: 20, accountBalance: 5000 };
const testFlight = { availableSeats: 5, price: 1000 };
console.log("Kết quả:", verifyBooking(testUser, testFlight));