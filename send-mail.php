<?php
// Otomo Solutions — contact form handler (cPanel / PHP mail)
declare(strict_types=1);

$to = 'support@otomosolutions.com';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: /#contact');
    exit;
}

// Honeypot: real users never fill this hidden field
if (!empty($_POST['website'] ?? '')) {
    header('Location: /?sent=1#contact');
    exit;
}

$name     = trim(strip_tags($_POST['name'] ?? ''));
$email    = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$interest = trim(strip_tags($_POST['interest'] ?? ''));
$message  = trim(strip_tags($_POST['message'] ?? ''));

// Strip header-injection attempts
$clean = static fn(string $v): string => str_replace(["\r", "\n", '%0a', '%0d'], '', $v);
$name = $clean($name);
$interest = $clean($interest);

if ($name === '' || $email === false || $message === '') {
    header('Location: /?error=1#contact');
    exit;
}

$subject = 'New project enquiry — ' . ($interest !== '' ? $interest : 'Website');
$body = "New enquiry from otomosolutions.com\n"
      . "--------------------------------\n"
      . "Name: {$name}\n"
      . "Email: {$email}\n"
      . "Interested in: {$interest}\n\n"
      . "Message:\n{$message}\n";

$headers = [
    'From: Otomo Website <support@otomosolutions.com>',
    'Reply-To: ' . $email,
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . phpversion(),
];

$sent = mail($to, $subject, $body, implode("\r\n", $headers));

header('Location: /?' . ($sent ? 'sent=1' : 'error=1') . '#contact');
exit;
