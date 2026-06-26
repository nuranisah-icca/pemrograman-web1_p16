// Memanggil fungsi loadData pertama kali saat halaman selesai dimuat seluruhnya
document.addEventListener('DOMContentLoaded', loadData);

// Menginisialisasi Bootstrap Modal Object dari index.php supaya bisa ditutup/buka via JS
const mModal = new bootstrap.Modal(document.getElementById('dosenModal'));

// ==========================================
// FUNGSI: READ DATA (Menampilkan ke Tabel HTML)
// ==========================================
function loadData() {
    fetch('api_dosen.php?action=list')
        .then(response => response.json())
        .then(data => {
            let html = '';
            if (data.length === 0) {
                html = `<tr><td colspan="6" class="text-center text-muted p-4">Belum ada data Dosen.</td></tr>`;
            } else {
                data.forEach((dosen, index) => {
    html += `
<tr>
    <td>${index + 1}</td>
    <td>${dosen.nama}</td>
    <td>${dosen.alamat}</td>
    <td>
        <button onclick="siapkanEdit(${dosen.id})">Edit</button>
        <button onclick="hapusData(${dosen.id})">Hapus</button>
    </td>
</tr>
`;
});
            }
            document.getElementById('tempat-data-dosen').innerHTML = html;
        })
        .catch(err => console.error("Gagal memuat data: ", err));
}

// ==========================================
// FUNGSI: PRE-CREATE FORM (Mereset Form Tambah)
// ==========================================
function siapkanTambah() {
    document.getElementById('modalTitle').innerText = 'Tambah Data Dosen';
    document.getElementById('formDosen').reset();
    document.getElementById('dosen_id').value = ''; // Kosongkan ID penanda
}

// ==========================================
// FUNGSI: PRE-UPDATE FORM (Mengambil Data Lama ke Form)
// ==========================================
function siapkanEdit(id) {
    document.getElementById('modalTitle').innerText = 'Tambah Data Dosen';
    document.getElementById('formDosen').reset();

    // Ambil data spesifik berdasarkan ID
    fetch(`api_dosen.php?action=get_single&id=${id}`)
        .then(response => response.json())
        .then(data => {
            // Isikan data ke dalam input field form modal
            document.getElementById('nama').value = data.nama;
document.getElementById('alamat').value = data.alamat;
            
            // Tampilkan modal setelah data terisi
            mModal.show();
        })
        .catch(err => console.error("Gagal mengambil data detail: ", err));
}

// ==========================================
// FUNGSI: SAVE DATA (Proses Tambah & Edit via POST)
// ==========================================
function simpanData(event) {
    event.preventDefault(); // Mencegah form melakukan reload halaman bawaan browser

    const form = document.getElementById('formDosen');
    const formData = new FormData(form);

    fetch('api_dosen.php?action=save', {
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
    if (confirm('Apakah Anda yakin ingin menghapus data dosen ini?')) {
        const formData = new FormData();
        formData.append('id', id);

        fetch('api_dosen.php?action=delete', {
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