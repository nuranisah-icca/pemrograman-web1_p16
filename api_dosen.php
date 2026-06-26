<?php
session_start();
header('Content-Type: application/json');

if (!isset($_SESSION['login'])) {
    echo json_encode([
        'status' => 'error',
        'message' => 'Akses ilegal terdeteksi. Silakan login.'
    ]);
    exit;
}

include 'koneksi.php';

$action = $_GET['action'] ?? '';

/* =========================
   LIST DATA DOSEN
========================= */
if ($action == 'list') {

    $query = mysqli_query($conn,
        "SELECT * FROM dosen ORDER BY id DESC"
    );

    $data = [];

    while ($row = mysqli_fetch_assoc($query)) {
        $data[] = $row;
    }

    echo json_encode($data);
    exit;
}

/* =========================
   AMBIL SATU DATA DOSEN
========================= */
if ($action == 'get_single') {

    $id = intval($_GET['id']);

    $query = mysqli_query($conn,
        "SELECT * FROM dosen WHERE id = $id"
    );

    $data = mysqli_fetch_assoc($query);

    echo json_encode($data);
    exit;
}

/* =========================
   TAMBAH / EDIT DOSEN
========================= */
if ($action == 'save') {

    $id = $_POST['id'] ?? '';

    $nama = mysqli_real_escape_string(
        $conn,
        $_POST['nama']
    );

    $alamat = mysqli_real_escape_string(
        $conn,
        $_POST['alamat']
    );

    if (empty($id)) {

        $sql = "
            INSERT INTO dosen
            (nama, alamat)
            VALUES
            ('$nama', '$alamat')
        ";

    } else {

        $sql = "
            UPDATE dosen
            SET
                nama='$nama',
                alamat='$alamat'
            WHERE id=$id
        ";
    }

    if (mysqli_query($conn, $sql)) {

        echo json_encode([
            'status' => 'success'
        ]);

    } else {

        echo json_encode([
            'status' => 'error',
            'message' => mysqli_error($conn)
        ]);
    }

    exit;
}

/* =========================
   HAPUS DOSEN
========================= */
if ($action == 'delete') {

    $id = intval($_POST['id']);

    $sql = "
        DELETE FROM dosen
        WHERE id = $id
    ";

    if (mysqli_query($conn, $sql)) {

        echo json_encode([
            'status' => 'success'
        ]);

    } else {

        echo json_encode([
            'status' => 'error',
            'message' => mysqli_error($conn)
        ]);
    }

    exit;
}
?>