function hitung(operasi) {
    let n1 = parseFloat(document.getElementById("num1").value);
    let n2 = parseFloat(document.getElementById("num2").value);
    let hasil = 0;

    // Cek input kosong
    if (isNaN(n1) || isNaN(n2)) {
        document.getElementById("hasil").innerText = "Isi angka!";
        return;
    }

    // Operasi matematika
    if (operasi === 'tambah') hasil = n1 + n2;
    if (operasi === 'kurang') hasil = n1 - n2;
    if (operasi === 'kali') hasil = n1 * n2;
    if (operasi === 'bagi') hasil = n1 / n2;

    // Tampilkan hasil
    document.getElementById("hasil").innerText = hasil;
}