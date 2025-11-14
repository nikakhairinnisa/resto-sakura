document.getElementById("form-pesanan").addEventListener("submit", function (event) {
    event.preventDefault(); // biar tidak reload halaman

    // Ambil nilai input
    const nama = document.getElementById("nama").value;
    const nohp = document.getElementById("nohp").value;
    const makanan = document.getElementById("menu-makanan").value;
    const minuman = document.getElementById("menu-minuman").value;

    // Buat pesan notifikasi
    const pesan = `
    ✅ Pesanan Anda berhasil dikirim!<br>
    <strong>Nama:</strong> ${nama}<br>
    <strong>No HP:</strong> ${nohp}<br>
    <strong>Menu Makanan:</strong> ${makanan}<br>
    <strong>Menu Minuman:</strong> ${minuman}
  `;

    // Tampilkan notifikasi
    const alertBox = document.getElementById("alertSuccess");
    alertBox.innerHTML = pesan;
    alertBox.classList.remove("d-none");
});

$(document).ready(function () {
    // Tunggu 1.5 detik, lalu fadeout loader
    setTimeout(function () {
        $(".bg-loader").fadeOut(1000);
    }, 1500);
});

AOS.init();

// Validasi Form
document.getElementById("form-pesanan").addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const nohp = document.getElementById("nohp").value.trim();
    const hpPattern = /^08[0-9]{8,}$/;

    let isValid = true;

    if (nama === "") {
        document.getElementById("namaError").textContent = "Nama wajib diisi!";
        isValid = false;
    } else {
        document.getElementById("namaError").textContent = "";
    }

    if (!hpPattern.test(nohp)) {
        document.getElementById("nohpError").textContent = "Nomor HP tidak valid!";
        isValid = false;
    } else {
        document.getElementById("nohpError").textContent = "";
    }

    if (isValid) {
        const alertBox = document.getElementById("alertSuccess");
        alertBox.classList.remove("d-none");
        this.reset();
        setTimeout(() => alertBox.classList.add("d-none"), 4000);
    }
});