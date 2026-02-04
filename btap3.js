let booksId = [];
let booksName = [];
let inventoryQuantity = [];

let numBooks = parseInt(prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay?"));

for (let i = 0; i < numBooks; i++) {
    let id = prompt(`Nhập mã sách thứ ${i + 1}:`);
    let name = prompt(`Nhập tên sách thứ ${i + 1}:`);
    let quantity = parseInt(prompt(`Nhập số lượng tồn kho của ${name}:`));
    
    booksId.push(id);
    booksName.push(name);
    inventoryQuantity.push(quantity);
}

let lowStockCount = 0;
let outOfStockIds = [];

for (let i = 0; i < inventoryQuantity.length; i++) {
    let currentQuantity = inventoryQuantity[i];
    let currentId = booksId[i];

    if (currentQuantity <= 5) {
        lowStockCount++;
    }

    if (currentQuantity === 0) {
        outOfStockIds.push(currentId);
    }
}

console.log(`Tổng số loại sách đang kiểm tra: ${booksId.length}`);
console.log(`Số lượng sách cần ưu tiên bổ sung (<= 5 bản): ${lowStockCount}`);
console.log(`Các mã sách đã hết hàng (0 bản): ${outOfStockIds}`);

console.log(`Danh sách sách cần xem xét bổ sung (${booksId.length} loại):`);

for (let i = 0; i < booksId.length; i++) {
    let id = booksId[i];
    let name = booksName[i];
    let stock = inventoryQuantity[i];

    console.log(`${i + 1}. Mã: ${id}`);
    console.log(`   Tên: ${name} | Còn: ${stock} bản`);
}