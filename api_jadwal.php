<?php
session_start();
header('Content-Type: application/json');

// Proteksi API: Jika tidak ada session login, cegah akses
if (!isset($_SESSION['login'])) {
    echo json_encode(['status' => 'error', 'message' => 'Akses ilegal terdeteksi. Silakan login.']);
    exit;
}

include 'koneksi.php';

$action = $_GET['action'] ?? '';

// ==========================================
// ACTION: READ (Mengambil Seluruh Data)
// ==========================================
if ($action == 'list') {
    $query = mysqli_query($conn, "
    SELECT
        jadwal.*,
        dosen.nama AS nama_dosen,
        matkul.matkul AS nama_matkul
    FROM jadwal
    JOIN dosen ON jadwal.id_dosen = dosen.id
    JOIN matkul ON jadwal.id_matkul = matkul.id
    ORDER BY jadwal.id DESC
");
    $data = [];
    while ($row = mysqli_fetch_assoc($query)) {
        $data[] = $row;
    }
    echo json_encode($data);
    exit;
}

// ==========================================
// ACTION: GET SINGLE (Mengambil Satu Data untuk Form Edit)
// ==========================================
if ($action == 'get_single') {
    $id = intval($_GET['id']);
    $query = mysqli_query($conn, "SELECT * FROM jadwal WHERE id = $id");
    $data = mysqli_fetch_assoc($query);
    echo json_encode($data);
    exit;
}

// ==========================================
// ACTION: CREATE & UPDATE (Menyimpan Data)
// ==========================================
if ($action == 'save') {
    $id        = $_POST['id'] ?? '';
$id_dosen  = mysqli_real_escape_string($conn, $_POST['id_dosen']);
$id_matkul = mysqli_real_escape_string($conn, $_POST['id_matkul']);
$waktu     = mysqli_real_escape_string($conn, $_POST['waktu']);
$ruang     = mysqli_real_escape_string($conn, $_POST['ruang']);

    if (empty($id)) {
        // Jika ID kosong, tandanya adalah proses Tambah Baru (CREATE)
        $sql = "INSERT INTO jadwal
(id_dosen, id_matkul, waktu, ruang)
VALUES
('$id_dosen', '$id_matkul', '$waktu', '$ruang')";
    } else {
        // Jika ID ada isinya, tandanya adalah proses Pembaruan (UPDATE)
        $sql = "UPDATE jadwal
SET
id_dosen='$id_dosen',
id_matkul='$id_matkul',
waktu='$waktu',
ruang='$ruang'
WHERE id=$id";
    }

    if (mysqli_query($conn, $sql)) {
        echo json_encode(['status' => 'success']);
    } else {
        echo json_encode(['status' => 'error', 'message' => mysqli_error($conn)]);
    }
    exit;
}

// ==========================================
// ACTION: DELETE (Menghapus Data)
// ==========================================
if ($action == 'delete') {
    $id = intval($_POST['id']);
    $sql = "DELETE FROM jadwal WHERE id = $id";

    if (mysqli_query($conn, $sql)) {
        echo json_encode(['status' => 'success']);
    } else {
        echo json_encode(['status' => 'error', 'message' => mysqli_error($conn)]);
    }
    exit;
}
?>