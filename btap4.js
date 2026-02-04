let booksId = [];
let booksName = [];
let bookStatus = [];

let numBooks = parseInt(prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?"));

for (let i = 0; i < numBooks; i++) {
    let id = prompt(`Nhập mã cuốn sách thứ ${i + 1}:`);
    let name = prompt(`Nhập tên cuốn sách thứ ${i + 1}:`);
    let statusCode = prompt(`Chọn tình trạng cho sách ${name} (1: Hỏng nhẹ, 2: Hỏng nặng, 3: Cần sửa gấp):`);
    
    let statusText = "";
    if (statusCode === "1") statusText = "Hỏng nhẹ";
    else if (statusCode === "2") statusText = "Hỏng nặng";
    else statusText = "Cần sửa gấp";

    booksId.push(id);
    booksName.push(name);
    bookStatus.push(statusText);
}

console.log("--- DANH SÁCH BAN ĐẦU ---");
for (let i = 0; i < booksId.length; i++) {
    console.log(`${i + 1}. Mã: ${booksId[i]} | Tên: ${booksName[i]} | Tình trạng: ${bookStatus[i]}`);
}

let action = "";
while (action !== "0") {
    action = prompt("CHẾ ĐỘ CHỈNH SỬA:\n1: Sửa tình trạng\n2: Loại bỏ sách\n0: Kết thúc và in báo cáo");

    if (action === "1") {
        let searchId = prompt("Nhập mã sách cần sửa:");
        let foundIndex = -1;
        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === searchId) {
                foundIndex = i;
                break;
            }
        }

        if (foundIndex !== -1) {
            let newCode = prompt("Chọn tình trạng mới (1: Hỏng nhẹ, 2: Hỏng nặng, 3: Cần sửa gấp, 4: Đã sửa xong, 5: Loại bỏ):");
            let newStatus = "";
            if (newCode === "1") newStatus = "Hỏng nhẹ";
            else if (newCode === "2") newStatus = "Hỏng nặng";
            else if (newCode === "3") newStatus = "Cần sửa gấp";
            else if (newCode === "4") newStatus = "Đã sửa xong";
            else newStatus = "Loại bỏ";
            
            bookStatus[foundIndex] = newStatus;
            console.log(`Đã cập nhật trạng thái sách mã ${searchId} thành: ${newStatus}`);
        } else {
            console.log("Không tìm thấy mã sách này!");
        }
    } 
    else if (action === "2") {
        let deleteId = prompt("Nhập mã sách cần xóa khỏi danh sách:");
        let deleteIndex = -1;
        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === deleteId) {
                deleteIndex = i;
                break;
            }
        }

        if (deleteIndex !== -1) {
            booksId.splice(deleteIndex, 1);
            booksName.splice(deleteIndex, 1);
            bookStatus.splice(deleteIndex, 1);
            console.log(`Đã xóa sách mã ${deleteId} khỏi hệ thống.`);
        } else {
            console.log("Không tìm thấy mã sách để xóa!");
        }
    }

    if (action !== "0") {
        console.log("--- DANH SÁCH CẬP NHẬT ---");
        for (let i = 0; i < booksId.length; i++) {
            console.log(`${i + 1}. Mã: ${booksId[i]} | Tên: ${booksName[i]} | Tình trạng: ${bookStatus[i]}`);
        }
    }
}

let repairedCount = 0;
let removedCount = 0;
for (let i = 0; i < bookStatus.length; i++) {
    if (bookStatus[i] === "Đã sửa xong") repairedCount++;
    if (bookStatus[i] === "Loại bỏ") removedCount++;
}

console.log("--- BÁO CÁO CUỐI CÙNG ---");
console.log(`Tổng số sách còn lại trong danh sách: ${booksId.length}`);
console.log(`Số lượng sách đã sửa xong: ${repairedCount}`);
console.log(`Số lượng sách cần loại bỏ: ${removedCount}`);
console.log("Chi tiết danh sách còn lại:");
for (let i = 0; i < booksId.length; i++) {
    console.log(`${i + 1}. [${booksId[i]}] ${booksName[i]} - Hiện tại: ${bookStatus[i]}`);
}