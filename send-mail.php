<?php
// Otomo Solutions — contact form handler (SMTP with safe mail() fallback)
// Place SMTP credentials outside public_html at: ~/otomo-mail.php
declare(strict_types=1);

$defaultTo = 'support@otomosolutions.com';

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

// Load external SMTP config stored outside public_html
$loadSmtpConfig = static function (): ?array {
    $candidates = [dirname(__DIR__) . '/otomo-mail.php'];
    $home = getenv('HOME');
    if (is_string($home) && $home !== '') {
        $candidates[] = rtrim($home, '/\\') . '/otomo-mail.php';
    }
    foreach ($candidates as $file) {
        if (is_file($file) && is_readable($file)) {
            $cfg = require $file;
            if (
                is_array($cfg)
                && !empty($cfg['host'])
                && !empty($cfg['username'])
                && isset($cfg['password'])
                && (string)$cfg['password'] !== ''
            ) {
                return $cfg;
            }
        }
    }
    return null;
};

// Minimal RFC 5321 SMTP client supporting SSL (465) and STARTTLS (587)
$smtpSend = static function (array $cfg, string $subject, string $body, string $replyTo) use ($defaultTo, $clean): array {
    $host = trim((string)$cfg['host']);
    $port = (int)($cfg['port'] ?? 465);
    $encryption = strtolower((string)($cfg['encryption'] ?? ($port === 587 ? 'tls' : 'ssl')));
    $username = trim((string)$cfg['username']);
    $password = (string)$cfg['password'];
    $from = $clean(trim((string)($cfg['from'] ?? $username)));
    $fromName = $clean(trim((string)($cfg['from_name'] ?? 'Otomo Website')));
    $to = $clean(trim((string)($cfg['to'] ?? $defaultTo)));

    if (!filter_var($from, FILTER_VALIDATE_EMAIL) || !filter_var($to, FILTER_VALIDATE_EMAIL)) {
        return [false, 'invalid from/to address in SMTP config'];
    }
    if (!function_exists('stream_socket_client')) {
        return [false, 'stream_socket_client is disabled on host'];
    }

    $remote = ($encryption === 'ssl' ? 'ssl://' : 'tcp://') . $host . ':' . $port;
    $ctx = stream_context_create([
        'ssl' => [
            'verify_peer' => true,
            'verify_peer_name' => true,
            'allow_self_signed' => false,
            'peer_name' => $host,
        ],
    ]);

    $errno = 0;
    $errstr = '';
    $socket = @stream_socket_client($remote, $errno, $errstr, 12, STREAM_CLIENT_CONNECT, $ctx);
    if (!is_resource($socket)) {
        return [false, "SMTP connect failed ({$errno}): {$errstr}"];
    }
    stream_set_timeout($socket, 12);

    $read = static function () use ($socket): string {
        $resp = '';
        while (!feof($socket)) {
            $line = fgets($socket, 515);
            if ($line === false) {
                break;
            }
            $resp .= $line;
            if (isset($line[3]) && $line[3] === ' ') {
                break;
            }
        }
        return $resp;
    };

    $expect = static function (array $codes) use ($read): array {
        $resp = $read();
        $code = (int)substr($resp, 0, 3);
        return [in_array($code, $codes, true), trim($resp)];
    };

    $send = static function (string $cmd) use ($socket): void {
        fwrite($socket, $cmd . "\r\n");
    };

    try {
        [$ok, $resp] = $expect([220]);
        if (!$ok) {
            return [false, 'SMTP greeting rejected: ' . $resp];
        }

        $ehloHost = 'otomosolutions.com';
        $send('EHLO ' . $ehloHost);
        [$ok, $resp] = $expect([250]);
        if (!$ok) {
            return [false, 'EHLO rejected: ' . $resp];
        }

        if ($encryption === 'tls') {
            $send('STARTTLS');
            [$ok, $resp] = $expect([220]);
            if (!$ok) {
                return [false, 'STARTTLS rejected: ' . $resp];
            }
            $cryptoOk = @stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT);
            if ($cryptoOk !== true) {
                return [false, 'STARTTLS negotiation failed'];
            }
            $send('EHLO ' . $ehloHost);
            [$ok, $resp] = $expect([250]);
            if (!$ok) {
                return [false, 'EHLO after STARTTLS rejected: ' . $resp];
            }
        }

        $send('AUTH LOGIN');
        [$ok, $resp] = $expect([334]);
        if (!$ok) {
            return [false, 'AUTH LOGIN rejected: ' . $resp];
        }
        $send(base64_encode($username));
        [$ok, $resp] = $expect([334]);
        if (!$ok) {
            return [false, 'SMTP username rejected: ' . $resp];
        }
        $send(base64_encode($password));
        [$ok, $resp] = $expect([235]);
        if (!$ok) {
            return [false, 'SMTP auth failed: ' . $resp];
        }

        $send('MAIL FROM:<' . $from . '>');
        [$ok, $resp] = $expect([250]);
        if (!$ok) {
            return [false, 'MAIL FROM rejected: ' . $resp];
        }
        $send('RCPT TO:<' . $to . '>');
        [$ok, $resp] = $expect([250, 251]);
        if (!$ok) {
            return [false, 'RCPT TO rejected: ' . $resp];
        }
        $send('DATA');
        [$ok, $resp] = $expect([354]);
        if (!$ok) {
            return [false, 'DATA rejected: ' . $resp];
        }

        $msgId = bin2hex(random_bytes(12)) . '@otomosolutions.com';
        $encodedFrom = '=?UTF-8?B?' . base64_encode($fromName) . '?=';
        $headers = [
            'Date: ' . date('r'),
            'Message-ID: <' . $msgId . '>',
            'MIME-Version: 1.0',
            'From: ' . $encodedFrom . ' <' . $from . '>',
            'To: <' . $to . '>',
            'Reply-To: ' . $clean($replyTo),
            'Subject: ' . $subject,
            'Content-Type: text/plain; charset=UTF-8',
            'Content-Transfer-Encoding: 8bit',
        ];

        $normalizedBody = str_replace(["\r\n", "\r"], "\n", $body);
        $normalizedBody = str_replace("\n", "\r\n", $normalizedBody);
        // RFC 5321 dot-stuffing
        $normalizedBody = preg_replace('/^\./m', '..', $normalizedBody);

        $data = implode("\r\n", $headers) . "\r\n\r\n" . $normalizedBody . "\r\n.";
        $send($data);
        [$ok, $resp] = $expect([250]);
        if (!$ok) {
            return [false, 'SMTP message rejected: ' . $resp];
        }

        $send('QUIT');
        return [true, ''];
    } finally {
        if (is_resource($socket)) {
            @fclose($socket);
        }
    }
};

$sent = false;
$failureDetail = '';

try {
    $smtpConfig = $loadSmtpConfig();
    if ($smtpConfig !== null) {
        [$sent, $failureDetail] = $smtpSend($smtpConfig, $subject, $body, (string)$email);
    } elseif (function_exists('mail')) {
        $headers = [
            'MIME-Version: 1.0',
            'From: Otomo Website <support@otomosolutions.com>',
            'Reply-To: ' . $email,
            'Content-Type: text/plain; charset=UTF-8',
        ];
        $sent = @mail($defaultTo, $subject, $body, implode("\r\n", $headers));
        if (!$sent) {
            $lastError = function_exists('error_get_last') ? error_get_last() : null;
            $failureDetail = 'SMTP config missing; ' . (is_array($lastError) ? ($lastError['message'] ?? 'mail() returned false') : 'mail() returned false');
        }
    } else {
        $failureDetail = 'SMTP config missing (~/otomo-mail.php) and mail() disabled';
    }
} catch (\Throwable $e) {
    $failureDetail = $e->getMessage();
}

if (!$sent && function_exists('error_log')) {
    @error_log('otomo send-mail.php failed (lang=' . $lang . ', topic=' . $interest . '): ' . $failureDetail);
}

$respond($sent, $sent ? 200 : 500, $sent ? '' : 'mail');
