<?php
header('Content-Type: application/json; charset=utf-8');

// Отримуємо JSON
$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["status" => "error", "message" => "No data received"]);
    exit;
}

$quizType = $data['quizType'] ?? 'unknown';
$name = $data['name'] ?? 'N/A';
$email = $data['email'] ?? 'N/A';
$phone = $data['phone'] ?? 'N/A';
$score = $data['score'] ?? 0;
$total = $data['total'] ?? 0;
$courseLevel = $data['courseLevel'] ?? 'N/A';

$to = "jura.fostyak@gmail.com, Foxi.edu.ukraine@gmail.com";  // сюди адресу куди приходить лист
$subject = "Новий результат квізу ($quizType)";
$logo_url = "https://optimpalyvo.com.ua/temp-to-remove-later/img/Foxi-logo-1.png"; // <- ваш логотип
$intro_text = "Надійшла нова заявка з Тесту на сайті Foxi. Нижче деталі:";
$message = "
    <html>
    <head>
        <meta charset='UTF-8'>
        <title>Нова заявка</title>
        <style>
            body { font-family: Arial, sans-serif; background-color: #f9f9f9; padding: 20px; }
            .container { background-color: #ffffff; padding: 20px; border-radius: 8px; }
            .logo { max-width: 200px; margin-bottom: 20px; }
            table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 16px }
            th, td { padding: 10px; border: 1px solid #dddddd; text-align: left; }
            th { background-color: #f2f2f2; width: 30%;  }
        </style>
    </head>
    <body>
        <div class='container'>
            <img src='$logo_url' alt='Logo' class='logo'>
            <h2>$intro_text</h2>
            <table>
                <tr><th>Ім'я</th><td>$name</td></tr>
                <tr><th>Email</th><td>$email</td></tr>
                <tr><th>Телефон</th><td>$phone</td></tr>
                <tr><th>Тип квізу:</th><td>$quizType</td></tr>
                <tr><th>Результат</th><td>$score з $total</td></tr>
                <tr><th>Рекомендований курс:</th><td>$courseLevel</td></tr>
            </table>
        </div>
    </body>
    </html>
    ";

$headers = "MIME-Version: 1.0" . "\r\n";
$headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
$headers .= "From: Quiz Form <no-reply@yourdomain.com>" . "\r\n";

// Відправляємо лист
if (mail($to, $subject, $message, $headers)) {
    echo json_encode(["status" => "success", "message" => "Email sent"]);
} else {
    echo json_encode(["status" => "error", "message" => "Failed to send email"]);
}
?>
