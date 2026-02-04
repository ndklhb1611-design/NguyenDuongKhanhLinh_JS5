let booksId = [];
let booksName = [];
let booksCategory = [];
let inventoryQuantity = [];

let numBooks = parseInt(prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay?"));

for (let i = 0; i < numBooks; i++) {
    let id;
    while (true) {
        id = prompt(`Nhập mã sách thứ ${i + 1}:`);
        let isDuplicate = false;
        for (let j = 0; j < booksId.length; j++) {
            if (booksId[j] === id) {
                isDuplicate = true;
                break;
            }
        }
        if (id !== "" && !isDuplicate) break;
        alert("Mã sách không được để trống và không được trùng lặp!");
    }

    let name = prompt(`Nhập tên sách thứ ${i + 1}:`);
    let categories = prompt(`Nhập các thể loại của sách thứ ${i + 1} (cách nhau bởi dấu phẩy):`);
    let quantity = parseInt(prompt(`Nhập số lượng tồn kho của sách thứ ${i + 1}:`));

    booksId.push(id);
    booksName.push(name);
    booksCategory.push(categories);
    inventoryQuantity.push(quantity);
}

let programmingCount = 0;
for (let i = 0; i < booksCategory.length; i++) {
    if (booksCategory[i].toLowerCase().includes("lập trình")) {
        programmingCount++;
    }
}
console.log(`Tổng số sách thuộc thể loại 'Lập trình': ${programmingCount}`);

console.log("Danh sách mã sách thuộc cả hai thể loại 'JavaScript' và 'Web':");
for (let i = 0; i < booksCategory.length; i++) {
    let categoryLower = booksCategory[i].toLowerCase();
    if (categoryLower.includes("javascript") && categoryLower.includes("web")) {
        console.log(booksId[i]);
    }
}

let minStockIndex = 0;
for (let i = 1; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] < inventoryQuantity[minStockIndex]) {
        minStockIndex = i;
    }
}

console.log("Loại sách có số lượng tồn kho thấp nhất:");
console.log(`Mã sách: ${booksId[minStockIndex]}, Tên sách: ${booksName[minStockIndex]}, Tồn kho: ${inventoryQuantity[minStockIndex]}`);