// Memanggil fungsi loadData pertama kali saat halaman selesai dimuat seluruhnya
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    loadDosen();
    loadMatkul();
});

// Menginisialisasi Bootstrap Modal Object dari index.php supaya bisa ditutup/buka via JS
const mModal = new bootstrap.Modal(document.getElementById('jadwalModal'))

// ==========================================
// FUNGSI: READ DATA (Menampilkan ke Tabel HTML)
// ==========================================
function loadData() {
    fetch('api_jadwal.php?action=list')
        .then(response => response.json())
        .then(data => {
            let html = '';
            if (data.length === 0) {
                html = `<tr><td colspan="6" class="text-center text-muted p-4">Belum ada jadwal yang tersimpan.</td></tr>`;
            } else {
                data.forEach((jadwal, index) => {
                    html += `
                        <tr>
                            <td class="ps-3 align-middle">${index + 1}</td>
                            <td class="align-middle">${jadwal.nama_dosen}</td>
                            <td class="align-middle">${jadwal.nama_matkul}</td>
                            <td class="align-middle">${jadwal.waktu}</td>
                            <td class="align-middle">${jadwal.ruang}</td>
                            <td class="text-center align-middle">
                                <button class="btn btn-warning btn-sm me-1" onclick="siapkanEdit(${jadwal.id})">Edit</button>
                                <button class="btn btn-danger btn-sm" onclick="hapusData(${jadwal.id})">Hapus</button>
                            </td>
                        </tr>
                    `;
                });
            }
            document.getElementById('tempat-data-jadwal').innerHTML = html;
        })
        .catch(err => console.error("Gagal memuat data: ", err));
}

// ==========================================
// FUNGSI: PRE-CREATE FORM (Mereset Form Tambah)
// ==========================================
function siapkanTambah() {
    document.getElementById('modalTitle').innerText = 'Tambah Jadwal';
    document.getElementById('formJadwal').reset();
    document.getElementById('jadwal_id').value = ''; // Kosongkan ID penanda
}

// ==========================================
// FUNGSI: PRE-UPDATE FORM (Mengambil Data Lama ke Form)
// ==========================================
function siapkanEdit(id) {
    document.getElementById('modalTitle').innerText = 'Ubah jadwal';
    document.getElementById('formJadwal').reset();

    // Ambil data spesifik berdasarkan ID
    fetch(`api_jadwal.php?action=get_single&id=${id}`)
        .then(response => response.json())
        .then(data => {
            // Isikan data ke dalam input field form modal
            document.getElementById('jadwal_id').value = data.id;
document.getElementById('id_dosen').value = data.id_dosen;
document.getElementById('id_matkul').value = data.id_matkul;
document.getElementById('waktu').value = data.waktu;
document.getElementById('ruang').value = data.ruang;
            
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

    const form = document.getElementById('formJadwal');
    const formData = new FormData(form);

    fetch('api_jadwal.php?action=save', {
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
    if (confirm('Apakah Anda yakin ingin menghapus jadwal ini secara permanen?')) {
        const formData = new FormData();
        formData.append('id', id);

        fetch('api_jadwal.php?action=delete', {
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

function loadDosen() {
    fetch('api_dosen.php?action=list')
        .then(response => response.json())
        .then(data => {

            let html = '<option value="">Pilih Dosen</option>';

            data.forEach(dosen => {
                html += `
                    <option value="${dosen.id}">
                        ${dosen.nama}
                    </option>
                `;
            });

            document.getElementById('id_dosen').innerHTML = html;
        });
}

function loadMatkul() {
    fetch('api_matkul.php?action=list')
        .then(response => response.json())
        .then(data => {

            let html = '<option value="">Pilih Mata Kuliah</option>';

            data.forEach(matkul => {
                html += `
                    <option value="${matkul.id}">
                        ${matkul.matkul}
                    </option>
                `;
            });

            document.getElementById('id_matkul').innerHTML = html;
        });
}

