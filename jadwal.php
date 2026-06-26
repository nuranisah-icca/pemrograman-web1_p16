<?php
session_start();
// Proteksi halaman: Jika belum login, tendang kembali ke halaman login
if (!isset($_SESSION['login'])) {
    header("Location: login.php");
    exit;
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - CRUD Data Jadwal</title>
    <!-- Bootstrap 5 CSS CDN -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
</head>
<body class="bg-light">

    <!-- Navbar -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div class="container">
            <a class="navbar-brand" href="#">SIAKAD Universitas</a>
            <div class="d-flex align-items-center">
                <span class="text-white me-3">Halo, <strong><?= htmlspecialchars($_SESSION['username']); ?></strong></span>
                <a href="logout.php" class="btn btn-danger btn-sm" onclick="return confirm('Apakah Anda yakin ingin keluar?')">Logout</a>
            </div>
        </div>
    </nav>

    <!-- Konten Utama -->
    <div class="container my-5">
        <div class="d-flex justify-content-between align-items-center mb-4">
            <h2>Daftar Jadwal</h2>
            <!-- Tombol untuk memicu Modal Tambah -->
            <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#jadwalModal" onclick="siapkanTambah()">Tambah Jadwal</button>
        </div>

        <!-- Tabel Data -->
        <div class="card shadow-sm border-0">
            <div class="card-body p-0">
                <div class="table-responsive">
                    <table class="table table-hover table-striped mb-0">
                        <thead>
<tr>
    <th>No</th>
    <th>Dosen</th>
    <th>Mata Kuliah</th>
    <th>Waktu</th>
    <th>Ruang</th>
    <th>Aksi</th>
</tr>
</thead>
                        <tbody id="tempat-data-jadwal">
                            <!-- Data akan dimuat otomatis oleh JavaScript melalui API -->
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>

    <!-- Bootstrap Modal untuk Form Tambah / Edit -->
    <div class="modal fade" id="jadwalModal" tabindex="-1" aria-labelledby="modalTitle" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="modalTitle">Form Jadwal</h5>
                    <!-- <button type="button" class="btn-close" data-bs-end="modal" data-bs-dismiss="modal" aria-label="Close"></button> -->
                </div>
                <form id="formJadwal" onsubmit="simpanData(event)">
    <input type="hidden" id="jadwal_id" name="id">

    <div class="mb-3">
        <label>Dosen</label>
        <select id="id_dosen" name="id_dosen" class="form-control" required>
            <option value="">Pilih Dosen</option>
        </select>
    </div>

    <div class="mb-3">
        <label>Mata Kuliah</label>
        <select id="id_matkul" name="id_matkul" class="form-control" required>
            <option value="">Pilih Mata Kuliah</option>
        </select>
    </div>

    <div class="mb-3">
        <label>Waktu</label>
        <input type="text" id="waktu" name="waktu" class="form-control" required>
    </div>

    <div class="mb-3">
        <label>Ruang</label>
        <input type="text" id="ruang" name="ruang" class="form-control" required>
    </div>

    <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
            Batal
        </button>

        <button type="submit" class="btn btn-primary">
            Simpan
        </button>
    </div>
</form>
            </div>
        </div>
    </div>

    <!-- Bootstrap 5 JavaScript Bundle CDN -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <!-- Script Integrasi CRUD JS -->
    <script src="script_jadwal.js"></script>
</body>
</html>