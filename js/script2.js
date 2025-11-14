// Script ini akan mengaktifkan 'active' state pada navbar saat scrolling
        window.addEventListener('DOMContentLoaded', event => {
            var navbarShrink = function () {
                const navbarCollapsible = document.body.querySelector('.navbar');
                if (!navbarCollapsible) {
                    return;
                }
                if (window.scrollY === 0) {
                    navbarCollapsible.classList.remove('navbar-shrink');
                } else {
                    navbarCollapsible.classList.add('navbar-shrink');
                }
            };  
            navbarShrink();
            document.addEventListener('scroll', navbarShrink);
        });

        // Contoh validasi form sederhana
        const form = document.getElementById('form-pesanan');
        const alertSuccess = document.getElementById('alertSuccess');

        form.addEventListener('submit', function (e) {
            e.preventDefault(); // Mencegah form dikirim

            const nama = document.getElementById('nama').value;
            const nohp = document.getElementById('nohp').value;
            const makanan = document.getElementById('menu-makanan').value;
            const minuman = document.getElementById('menu-minuman').value;

            // Validasi sederhana
            if (nama && nohp && makanan && minuman) {
                // Tampilkan notifikasi sukses
                alertSuccess.textContent = `Terima kasih, ${nama}! Pesanan Anda untuk ${makanan} dan ${minuman} telah kami terima. Kami akan menghubungi Anda di ${nohp}.`;
                alertSuccess.classList.remove('d-none');
                
                // Reset form
                form.reset();
                
                // Sembunyikan notifikasi setelah beberapa detik
                setTimeout(() => {
                    alertSuccess.classList.add('d-none');
                }, 10000); // 10 detik

            } else {
                alert('Harap isi semua kolom yang wajib diisi.');
            }


            

        });