<?php
// Inquiry form handler for Dreamhost (PHP mail()).
// TODO before launch: set $TO to the inbox that should receive inquiries.
$TO   = 'CHANGE-ME@remfood.com';
// Dreamhost only delivers mail whose From address is on a domain it hosts.
$FROM = 'website@remfood.com';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: /consulting/#inquiry'); exit; }

// Honeypot: bots fill the hidden "website" field.
if (!empty($_POST['website'])) { header('Location: /thank-you/'); exit; }

function clean($v, $max) { return trim(substr(str_replace(["\r", "\0"], '', (string)$v), 0, $max)); }
$name    = clean($_POST['name'] ?? '', 120);
$email   = clean($_POST['email'] ?? '', 200);
$org     = clean($_POST['organization'] ?? '', 200);
$type    = clean($_POST['type'] ?? '', 80);
$message = clean($_POST['message'] ?? '', 8000);

$valid = $name !== '' && $message !== '' && filter_var($email, FILTER_VALIDATE_EMAIL)
      && strpos($name, "\n") === false && strpos($email, "\n") === false;

if (!$valid || strpos($TO, 'CHANGE-ME') !== false) {
  http_response_code($valid ? 500 : 400);
  echo '<!DOCTYPE html><meta charset="utf-8"><title>Inquiry not sent</title>'
     . '<body style="font-family:Georgia,serif;background:#F5F2EB;color:#242424;max-width:560px;margin:15vh auto;padding:0 24px">'
     . '<h1>We could not send your inquiry.</h1><p>Please go back, check that your name, email and message are filled in, and try again.</p>'
     . '<p><a href="/consulting/#inquiry" style="color:#94774E">Return to the inquiry form</a></p></body>';
  exit;
}

$subject = 'Website inquiry: ' . ($type ?: 'General') . ' – ' . $name;
$body = "Name: $name\nEmail: $email\nOrganization: $org\nInquiry type: $type\n\n$message\n";
$headers = "From: REMfood Website <$FROM>\r\nReply-To: $name <$email>\r\nContent-Type: text/plain; charset=UTF-8";

$ok = mail($TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, '-f' . $FROM);
header('Location: ' . ($ok ? '/thank-you/' : '/consulting/?sent=0#inquiry'));
exit;
