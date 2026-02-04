let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];   
do{
    let choice = +prompt(`
        --- THƯ VIỆN KHOA HỌC ---

        1. Xem danh sách

        2. Nhập sách mới

        3. Mượn sách (Xóa)

        4. Sửa tên sách

        5. Sắp xếp kệ

        0. Thoát`);
    switch(choice){
        case '1':
            //Cách làm của Thầy An
             for(const index in books){
                console.log(`${index +1}. ${books[index]}`);   
             }
             break;

        case '2':
            let newBook = prompt(`Nhập tên cuốn sách mới:`);
            books.push(newBook);
            break;
        case '3':
            let borrowBook = prompt(`Nhập tên cuốn sách muốn mượn:`);
            let bookIndex = books.indexOf(borrowBook);
            if (bookIndex !== -1) {
                books.splice(bookIndex, 1);
                console.log(`Đã mượn cuốn sách "${borrowBook}"`);
            } else {
                console.log("Không tìm thấy cuốn sách này trong thư viện!");
            }
            break;
        case '4':
            let oldName = prompt(`Nhập tên cuốn sách cần sửa:`);
            let oldIndex = books.indexOf(oldName);
            if (oldIndex !== -1) {
                let newName = prompt(`Nhập tên mới cho cuốn sách "${oldName}":`);
                books[oldIndex] = newName;
                console.log(`Đã cập nhật tên sách thành "${newName}"`);
            } else {
                console.log("Không tìm thấy cuốn sách này trong thư viện!");
            }
            break;
        case '5':
            books.sort();
            console.log("Đã sắp xếp kệ sách theo thứ tự bảng chữ cái.");
            break;
        case '0':
            console.log("Thoát chương trình.");
            break;
        default:
            console.log("Lựa chọn không hợp lệ. Vui lòng chọn lại."); 
             } 
}while(true);

