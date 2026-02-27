let student = [
    { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
    { id: 2, name: "Nguyễn Văn B", score: 4.0, gender: "Nữ" },
    { id: 3, name: "Nguyễn Văn C", score: 9.0, gender: "Nam" },
    { id: 4, name: "Nguyễn Văn D", score: 5.5, gender: "Nữ" },
    { id: 5, name: "Nguyễn Văn E", score: 3.8, gender: "Nam" },
];
function hocsinhgioi(studentList) {
    return studentList.filter(s => s.score >= 8.0);
}

function check(studentList) {
    const checksv = studentList.some(s => s.score < 4.0);
    console.log(checksv ? "Có sinh viên yếu" : "Không có sinh viên yếu");
}
function sinhvien(studentList) {
    return studentList.map(s =>
        `Tên: ${s.name} - Điểm: ${s.score}`
    );
}
console.log("Sinh viên xuất sắc:", hocsinhgioi(student));
check(student);
console.log("Chuẩn hóa hiển thị:", sinhvien(student));