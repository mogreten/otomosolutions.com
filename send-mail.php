<?php
// Otomo Solutions — contact form handler (cPanel / PHP mail)
declare(strict_types=1);

$to = 'support@otomosolutions.com';

$accept = strtolower((string)($_SERVER['HTTP_ACCEPT'] ?? ''));
$isAjax = strpos($accept, 'application/json') !== false
    || strtolower((string)($_SERVER['HTTP_X_REQUESTED_WITH'] ?? '')) === 'xmlhttprequest';

$lang = (string)($_POST['lang'] ?? 'en');
$basePaths = ['en' => '/', 'tr' => '/tr/', 'de' => '/de/'];
if (!isset($basePaths[$lang])) {
    $lang = 'en';
}
$basePath = $basePaths[$lang];

$respond = static function (bool $ok, int $status = 200, string $code = '') use ($isAjax, $basePath): void {
    if ($isAjax) {
        http_response_code($status);
        header('Content-Type: application/json; charset=UTF-8');
        $payload = ['ok' => $ok];
        if (!$ok && $code !== '') {
            $payload['code'] = $code;
        }
        echo json_encode($payload);
        exit;
    }
    $query = $ok ? 'sent=1' : ('error=' . ($code !== '' ? $code : '1'));
    header('Location: ' . $basePath . '?' . $query . '#contact', true, 303);
    exit;
};

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Location: /#contact', true, 302);
    exit;
}

// Honeypot: real users never fill this hidden field
if (!empty($_POST['website'] ?? '')) {
    $respond(true, 200);
}

// Simple per-IP rate limit: max 5 requests per 10 minutes
$ip = (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown');
$rateFile = rtrim(sys_get_temp_dir(), '/\\') . '/otomo_form_' . hash('sha256', $ip) . '.json';
$now = time();
$window = 600;
$maxRequests = 5;
$timestamps = [];
if (is_file($rateFile)) {
    $raw = @file_get_contents($rateFile);
    $decoded = is_string($raw) ? json_decode($raw, true) : null;
    if (is_array($decoded)) {
        $timestamps = array_values(array_filter(
            $decoded,
            static fn($ts): bool => is_int($ts) && ($now - $ts) < $window
        ));
    }
}
if (count($timestamps) >= $maxRequests) {
    $respond(false, 429, 'rate');
}

$name     = trim(strip_tags((string)($_POST['name'] ?? '')));
$email    = filter_var(trim((string)($_POST['email'] ?? '')), FILTER_VALIDATE_EMAIL);
$interest = trim(strip_tags((string)($_POST['interest'] ?? '')));
$message  = trim(strip_tags((string)($_POST['message'] ?? '')));

// Strip header-injection attempts
$clean = static fn(string $v): string => str_replace(["\r", "\n", '%0a', '%0d'], '', $v);
$name = $clean($name);
$interest = $clean($interest);

$len = static fn(string $v): int => function_exists('mb_strlen') ? mb_strlen($v, 'UTF-8') : strlen($v);

if (
    $name === '' || $email === false || $message === ''
    || $len($name) > 120 || $len((string)$email) > 254
    || $len($interest) > 80 || $len($message) > 5000
) {
    $respond(false, 400, 'invalid');
}

$timestamps[] = $now;
if (function_exists('file_put_contents')) {
    try {
        @file_put_contents($rateFile, json_encode($timestamps), LOCK_EX);
    } catch (\Throwable $e) {
        // Ignore rate-limit write failures rather than breaking form submission.
    }
}

$rawSubject = 'New project enquiry — ' . ($interest !== '' ? $interest : 'Website');
$subject = '=?UTF-8?B?' . base64_encode($rawSubject) . '?=';
$body = "New enquiry from otomosolutions.com ({$lang})\n"
      . "--------------------------------\n"
      . "Name: {$name}\n"
      . "Email: {$email}\n"
      . "Interested in: {$interest}\n\n"
      . "Message:\n{$message}\n";

$headers = [
    'MIME-Version: 1.0',
    'From: Otomo Website <support@otomosolutions.com>',
    'Reply-To: ' . $email,
    'Content-Type: text/plain; charset=UTF-8',
];

$sent = false;
$failureDetail = '';

if (!function_exists('mail')) {
    $failureDetail = 'mail() function is disabled on host';
} else {
    try {
        $sent = @mail($to, $subject, $body, implode("\r\n", $headers));
        if (!$sent) {
            $lastError = function_exists('error_get_last') ? error_get_last() : null;
            $failureDetail = is_array($lastError) ? ($lastError['message'] ?? 'mail() returned false') : 'mail() returned false';
        }
    } catch (\Throwable $e) {
        $failureDetail = $e->getMessage();
    }
}

if (!$sent && function_exists('error_log')) {
    @error_log('otomo send-mail.php failed (lang=' . $lang . ', topic=' . $interest . '): ' . $failureDetail);
}

$respond($sent, $sent ? 200 : 500, $sent ? '' : 'mail');
