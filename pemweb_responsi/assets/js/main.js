let students = [];
let editIndex = null;
const modalObj = new bootstrap.Modal(document.getElementById("studentModal"));
const form = document.getElementById("studentForm");

function renderTable() {
  const tbody = document.getElementById("studentTableBody");
  tbody.innerHTML = "";
  if (students.length == 0) {
    tbody.innerHTML += `
            <tr>
                <td colspan="5"><div class="d-flex justify-content-center"><h5 style="display: inline-block;" class="bg-primary text-white rounded my-4 p-3 text-center"> <i class="bi bi-file-person"></i> Data Mahasiswa Kosong!</h5></div></td>
            </tr>
        `;
  }
  students.forEach((s, index) => {
    tbody.innerHTML += `
            <tr>
                <td>${s.nim}</td>
                <td>${s.nama}</td>
                <td>${s.tglLahir}</td>
                <td>${s.prodi}</td>
                <td>
                    <button class="btn btn-sm btn-warning" onclick="editData(${index})"><i class="bi bi-pencil-square"></i> Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteData(${index})"><i class="bi bi-trash"></i> Hapus</button>
                </td>
            </tr>
        `;
  });
}

function openModal(mode, index = null) {
  form.classList.remove("was-validated");
  form.reset();

  if (mode === "tambah") {
    document.getElementById("modalHeading").innerText = "Tambah Data Mahasiswa";
    document.getElementById("btnSubmit").innerText = "Submit";
    document.getElementById("nim").disabled = false;
    editIndex = null;
  } else {
    document.getElementById("modalHeading").innerText = "Edit Data Mahasiswa";
    document.getElementById("btnSubmit").innerText = "Update";
    document.getElementById("nim").disabled = true;
    editIndex = index;

    const data = students[index];
    document.getElementById("nim").value = data.nim;
    document.getElementById("nama").value = data.nama;
    document.getElementById("tglLahir").value = data.tglLahir;
    document.getElementById("prodi").value = data.prodi;
  }
  modalObj.show();
}

// Tambahkan fungsi ini di bagian bawah atau atas script Anda
function showAlert(message, type) {
  const alertPlaceholder = document.getElementById("alertPlaceholder");
  const wrapper = document.createElement("div");

  // Tentukan icon berdasarkan tipe
  let icon =
    type === "success"
      ? "bi-check-circle-fill"
      : "bi-exclamation-triangle-fill";
  if (type === "danger") icon = "bi-trash-fill";

  wrapper.innerHTML = [
    `<div class="alert alert-${type} alert-dismissible fade show shadow-sm" role="alert">`,
    `   <div><i class="bi ${icon} me-2"></i> ${message}</div>`,
    '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
    "</div>",
  ].join("");

  alertPlaceholder.append(wrapper);

  // Otomatis hilang dalam 3 detik
  setTimeout(() => {
    const alert = bootstrap.Alert.getOrCreateInstance(
      wrapper.firstElementChild,
    );
    alert.close();
  }, 3000);
}

// MODIFIKASI: Pada form.addEventListener "submit"
form.addEventListener("submit", function (e) {
  e.preventDefault();
  if (!form.checkValidity()) {
    e.stopPropagation();
    form.classList.add("was-validated");
    return;
  }

  const newData = {
    nim: document.getElementById("nim").value,
    nama: document.getElementById("nama").value,
    tglLahir: document.getElementById("tglLahir").value,
    prodi: document.getElementById("prodi").value,
  };

  if (editIndex === null) {
    students.push(newData);
    showAlert("Data mahasiswa berhasil ditambahkan!", "success"); // Panggil Alert
  } else {
    students[editIndex] = newData;
    showAlert("Data mahasiswa berhasil diperbarui!", "info"); // Panggil Alert
  }

  modalObj.hide();
  renderTable();
});

// MODIFIKASI: Pada window.deleteData
window.deleteData = (index) => {
  if (confirm("Apakah anda yakin ingin menghapus data mahasiswa ini?")) {
    students.splice(index, 1);
    renderTable();
    showAlert("Data mahasiswa telah dihapus.", "danger"); // Panggil Alert
  }
};

renderTable();
