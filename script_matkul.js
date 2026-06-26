// Memanggil fungsi loadData pertama kali saat halaman selesai dimuat seluruhnya
document.addEventListener('DOMContentLoaded', loadData);

// Menginisialisasi Bootstrap Modal Object dari index.php supaya bisa ditutup/buka via JS
const mModal = new bootstrap.Modal(document.getElementById('matkulModal'));

// ==========================================
// FUNGSI: READ DATA (Menampilkan ke Tabel HTML)
// ==========================================
function loadData() {
    fetch('api_matkul.php?action=list')
        .then(response => response.json())
        .then(data => {
            // console.log(data)
            let html = '';
            if (data.length === 0) {
                html = `<tr><td colspan="6" class="text-center text-muted p-4">Belum ada data mata kuliah..</td></tr>`;
            } else {
                data.forEach((matkul, index) => {
                    html += `
                        <tr>
                            <td class="ps-3 align-middle">${index + 1}</td>
                            <td class="align-middle">${matkul.matkul}</td>
                            <td class="align-middle">${matkul.sks}</td>
                            <td class="text-center align-middle">
                                <button class="btn btn-warning btn-sm me-1" onclick="siapkanEdit(${matkul.id})">Edit</button>
                                <button class="btn btn-danger btn-sm" onclick="hapusData(${matkul.id})">Hapus</button>
                            </td>
                        </tr>
                    `;
                });
            }
            document.getElementById('tempat-data-matkul').innerHTML = html;
        })
        .catch(err => console.error("Gagal memuat data: ", err));
}

// ==========================================
// FUNGSI: PRE-CREATE FORM (Mereset Form Tambah)
// ==========================================
function siapkanTambah() {
    document.getElementById('modalTitle').innerText = 'Tambah Data Mata Kuliah';
    document.getElementById('formMatkul').reset();
    document.getElementById('matkul_id').value = ''; // Kosongkan ID penanda
}

// ==========================================
// FUNGSI: PRE-UPDATE FORM (Mengambil Data Lama ke Form)
// ==========================================
function siapkanEdit(id) {
    document.getElementById('modalTitle').innerText = 'Ubah Data Mata Kuliah';
    document.getElementById('formMatkul').reset();

    // Ambil data spesifik berdasarkan ID
    fetch(`api_matkul.php?action=get_single&id=${id}`)
        .then(response => response.json())
        .then(data => {
    document.getElementById('matkul_id').value = data.id;
    document.getElementById('matkul').value = data.matkul;
    document.getElementById('sks').value = data.sks;

    mModal.show();
})
        .catch(err => console.error("Gagal mengambil data detail: ", err));
}

// ==========================================
// FUNGSI: SAVE DATA (Proses Tambah & Edit via POST)
// ==========================================
function simpanData(event) {
    event.preventDefault(); // Mencegah form melakukan reload halaman bawaan browser

    const form = document.getElementById('formMatkul');
    const formData = new FormData(form);

    fetch('api_matkul.php?action=save', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(res => {
        if (res.status === 'success') {
            alert('Data berhasil disimpan!');
            mModal.hide();     // Sembunyikan modal form
            loadData();         // Refresh konten tabel
        } else {
            alert('Error: ' + res.message);
        }
    })
    .catch(err => console.error("Gagal mengirim data: ", err));
}

// ==========================================
// FUNGSI: DELETE DATA
// ==========================================
function hapusData(id) {
    if (confirm('Apakah Anda yakin ingin menghapus data mata kuliah ini?')) {
        const formData = new FormData();
        formData.append('id', id);

        fetch('api_matkul.php?action=delete', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(res => {
            if (res.status === 'success') {
                alert('Data berhasil dihapus!');
                loadData(); // Refresh konten tabel
            } else {
                alert('Error: ' + res.message);
            }
        })
        .catch(err => console.error("Gagal menghapus data: ", err));
    }
}