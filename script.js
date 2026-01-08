let peserta = [];
const maxKuota = 50;

const form = document.getElementById("form");
const message = document.getElementById("message");
const count = document.getElementById("count");
const listPeserta = document.getElementById("peserta");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const hp = document.getElementById("hp").value.trim();
  const kategori = document.getElementById("kategori").value;

  // Validasi input wajib
  if (!nama || !email || !hp || !kategori) {
    message.textContent = "Semua input wajib diisi!";
    return;
  }

  // Validasi email
  if (!email.includes("@")) {
    message.textContent = "Email harus mengandung karakter @";
    return;
  }

  // Validasi nomor HP
  if (isNaN(hp)) {
    message.textContent = "Nomor HP hanya boleh angka";
    return;
  }

  // Validasi kuota
  if (peserta.length >= maxKuota) {
    message.textContent = "Pendaftaran ditutup, kuota sudah penuh";
    return;
  }

  // Simpan peserta
  peserta.push({ nama, email, hp, kategori });

  // Tampilkan ke halaman (DOM)
  const li = document.createElement("li");
  li.textContent = `${nama} - ${kategori}`;
  listPeserta.appendChild(li);

  count.textContent = peserta.length;
  message.textContent = "Pendaftaran berhasil!";

  form.reset();
});
