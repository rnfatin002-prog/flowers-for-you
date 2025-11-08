// 🎯 Ini hanya bisa jalan di BROWSER, bukan di Node.js!
const tombol = document.querySelector('#btn-kirim');
const areaBunga = document.querySelector('#area-bunga');

let jumlahBunga = 0;

tombol.addEventListener('click', function() {
  jumlahBunga++;
  
  // Buat elemen bunga baru
  const bungaBaru = document.createElement('span');
  bungaBaru.textContent = '🌸';
  bungaBaru.classList.add('bunga');
  
  // Tambahkan ke halaman
  areaBunga.appendChild(bungaBaru);
  
  // Opsional: ganti teks tombol
  tombol.textContent = `Kirim Bunga Lagi! (${jumlahBunga})`;
});