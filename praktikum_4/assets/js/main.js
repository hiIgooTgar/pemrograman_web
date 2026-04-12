const prodi = ["Informatika", "Sistem Informasi", "Teknologi Informasi"];

const data_mahasiswa = [
  ["Igo Tegar Prambudhy", prodi[0], 2, 3, 3], // Format: Nama, Prodi, SKS1, SKS2, SKS3
  ["Sofyan Khoiron Mukhlis", prodi[2], 2, 3, 3],
  ["Rizky Julianto", prodi[0], 2, 3, 3],
  ["Wardan Sofyan Basir", prodi[1], 2, 3, 3],
];

function getNH(nilai) {
  if (nilai >= 4) return "A";
  if (nilai >= 3) return "B";
  if (nilai >= 2) return "C";
  if (nilai >= 1) return "D";
  return "E";
}

// Fungsi saat NIM dipilih
function myChoice() {
  let choice_nim = document.getElementById("choice_nim").value;
  let resultDiv = document.getElementById("result");

  let index = -1;
  if (choice_nim === "24SA11A159") index = 0;
  else if (choice_nim === "24SA11A033") index = 1;
  else if (choice_nim === "24SA11A161") index = 2;
  else if (choice_nim === "24SA11A218") index = 3;

  if (index === -1) {
    resultDiv.style.display = "none";
    return;
  }

  let selectedData = data_mahasiswa[index];
  resultDiv.style.display = "block";

  // Set Nama, Prodi, dan SKS statis
  document.getElementById("nama_mahasiswa").innerHTML =
    "Nama : " + selectedData[0];
  document.getElementById("prodi").innerHTML = "Prodi : " + selectedData[1];

  document.getElementById("sks1").innerHTML = selectedData[2];
  document.getElementById("sks2").innerHTML = selectedData[3];
  document.getElementById("sks3").innerHTML = selectedData[4];

  // Reset input nilai setiap ganti NIM
  document.getElementById("input_na1").value = 0;
  document.getElementById("input_na2").value = 0;
  document.getElementById("input_na3").value = 0;

  calculateRealtime(); // Jalankan kalkulasi awal
}

// Fungsi hitung otomatis saat input diisi
function calculateRealtime() {
  // Ambil SKS dari tabel
  let sks1 = parseInt(document.getElementById("sks1").innerHTML);
  let sks2 = parseInt(document.getElementById("sks2").innerHTML);
  let sks3 = parseInt(document.getElementById("sks3").innerHTML);

  // Ambil NA dari input (pastikan angka)
  let na1 = parseFloat(document.getElementById("input_na1").value) || 0;
  let na2 = parseFloat(document.getElementById("input_na2").value) || 0;
  let na3 = parseFloat(document.getElementById("input_na3").value) || 0;

  // Update kolom NH dan NA di tabel
  document.getElementById("na1").innerHTML = na1;
  document.getElementById("nh1").innerHTML = getNH(na1);
  document.getElementById("na2").innerHTML = na2;
  document.getElementById("nh2").innerHTML = getNH(na2);
  document.getElementById("na3").innerHTML = na3;
  document.getElementById("nh3").innerHTML = getNH(na3);

  // Hitung TN
  let tn1 = sks1 * na1;
  let tn2 = sks2 * na2;
  let tn3 = sks3 * na3;
  document.getElementById("tn1").innerHTML = tn1;
  document.getElementById("tn2").innerHTML = tn2;
  document.getElementById("tn3").innerHTML = tn3;

  // Total
  let totalSKS = sks1 + sks2 + sks3;
  let tnFinal = tn1 + tn2 + tn3;
  document.getElementById("total_sks").innerHTML = totalSKS;
  document.getElementById("total_tn").innerHTML = tnFinal;

  // IPK & Predikat
  let ipk = (tnFinal / totalSKS).toFixed(2);
  document.getElementById("ipk").innerHTML = "IPK : " + ipk;

  let predikat = "";
  if (ipk >= 3.5) predikat = "Sangat Memuaskan";
  else if (ipk >= 3.0) predikat = "Memuaskan";
  else if (ipk >= 2.0) predikat = "Cukup";
  else predikat = "Kurang";

  document.getElementById("predikat").innerHTML = "Predikat : " + predikat;
}
