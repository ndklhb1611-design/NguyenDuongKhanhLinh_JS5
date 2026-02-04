let bookList = [];

let numberOfBooks = Number(prompt("Bạn muốn trả bao nhiêu cuốn sách?"));

for (let i = 1; i <= numberOfBooks; i++) {
    let bookName = prompt("Nhập tên cuốn sách thứ " + i + ":");
    bookList.push(bookName);
}

let totalBooks = bookList.length;
console.log("Tổng số sách đã được trả: " + totalBooks);

console.log("Danh sách sách đã trả:");

for (let j = 0; j < bookList.length; j++) {
    console.log((j + 1) + ". " + bookList[j]);
}