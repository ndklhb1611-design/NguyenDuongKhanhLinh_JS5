let lateBooks = [];

let numberOfLateBooks = Number(prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn?"));

for (let i = 1; i <= numberOfLateBooks; i++) {
    let bookName = prompt(`Nhập tên cuốn sách bị trả muộn thứ ${i}:`);
    lateBooks.push(bookName);
}

let totalLateBooks = lateBooks.length;
console.log(`Tổng số sách bị trả muộn: ${totalLateBooks}`);

console.log("Danh sách sách bị trả muộn:");
for (let j = 0; j < lateBooks.length; j++) {
    console.log(`${j + 1}. ${lateBooks[j]}`);
}

let longTitleCount = 0;
for (let k = 0; k < lateBooks.length; k++) {
    if (lateBooks[k].length > 20) {
        longTitleCount++;
    }
}
console.log(`Số lượng sách có tên dài hơn 20 ký tự: ${longTitleCount}`);