<?php
header('Content-Type: application/json');

// Шлях до папки з сертифікатами (відносно цього PHP-файлу)
$dir = '../certificates/';

// Дозволені розширення
$allowed_extensions = ['jpg', 'jpeg', 'png'];

// Масив для файлів
$files = [];

// Відкриваємо папку
if (is_dir($dir)) {
    if ($dh = opendir($dir)) {
        while (($file = readdir($dh)) !== false) {
            $ext = strtolower(pathinfo($file, PATHINFO_EXTENSION));
            if (in_array($ext, $allowed_extensions)) {
                $files[] = $file;
            }
        }
        closedir($dh);
    }
}

// Відправляємо JSON
echo json_encode($files);
