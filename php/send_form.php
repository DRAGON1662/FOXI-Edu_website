<?php
$to = "jura.fostyak@gmail.com, Foxi.edu.ukraine@gmail.com";

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $name = strip_tags(trim($_POST["sender_name"]));
    $email = filter_var(trim($_POST["sender_email"]), FILTER_SANITIZE_EMAIL);
    $phone = strip_tags(trim($_POST["sender_tel"]));
    $service = strip_tags(trim($_POST["service"]));
    $message = strip_tags(trim($_POST["message"]));

    if (empty($name) || empty($email) || empty($phone) || empty($service)) {
        http_response_code(400);
        echo "Будь ласка, заповніть всі обов'язкові поля.";
        exit;
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo "Невірний формат Email.";
        exit;
    }

    $subject = "Нова заявка з сайту Foxi";
    $logo_url = "https://optimpalyvo.com.ua/temp-to-remove-later/img/Foxi-logo-1.png";
    $intro_text = "Надійшла нова заявка з форми на сайті Foxi. Нижче деталі:";

    $htmlContent = "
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
                <tr><th>Послуга</th><td>$service</td></tr>
                <tr><th>Коментар</th><td>$message</td></tr>
            </table>
        </div>
    </body>
    </html>
    ";

    // 🔹 ВАЖЛИВІ ЗАГОЛОВКИ для антисспаму
    $domain = $_SERVER['SERVER_NAME'] ?? 'foxi.com.ua'; // автоматично підтягує домен сайту
    $headers = "MIME-Version: 1.0" . "\r\n";
    $headers .= "Content-type: text/html; charset=UTF-8" . "\r\n";
    $headers .= "From: Foxi Education <no-reply@$domain>" . "\r\n";
    $headers .= "Reply-To: $email" . "\r\n";
    $headers .= "Return-Path: no-reply@$domain" . "\r\n";
    $headers .= "List-Unsubscribe: <mailto:no-reply@$domain?subject=unsubscribe>" . "\r\n";

    if (mail($to, $subject, $htmlContent, $headers)) {
        echo "Дякуємо! Ваша заявка надіслана.";
    } else {
        http_response_code(500);
        echo "На жаль, сталася помилка при відправці.";
    }

} else {
    http_response_code(403);
    echo "Доступ заборонено.";
}
?>
