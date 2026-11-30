<?php
/**
 * 911 Plumbing America - Residential Lead Dispatch & Notification Handler
 * Page: https://911plumbingamerica.com/residential
 * 
 * Handles incoming leads from the Schedule Service modal and contact forms.
 * Sends email notifications to info@911plumbingamerica.com, records leads, and returns JSON.
 */

// Set headers for JSON response and CORS
header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Destination email addresses for lead notifications
$recipient_emails = [
    'info@911plumbingamerica.com',
    'service@911plumbingamerica.com',
    'dispatch@911plumbingamerica.com'
];

// Fallback / Admin notification email
$primary_email = 'info@911plumbingamerica.com';

// Handle both JSON payload and standard $_POST
$raw_input = file_get_contents('php://input');
$json_data = json_decode($raw_input, true);

$data = is_array($json_data) ? $json_data : $_POST;

// Extract and sanitize input fields
$service   = isset($data['serviceType']) ? trim(htmlspecialchars($data['serviceType'], ENT_QUOTES, 'UTF-8')) : 'Residential Plumbing Service';
$name      = isset($data['fullName']) ? trim(htmlspecialchars($data['fullName'], ENT_QUOTES, 'UTF-8')) : '';
$phone     = isset($data['phone']) ? trim(htmlspecialchars($data['phone'], ENT_QUOTES, 'UTF-8')) : '';
$date      = isset($data['preferredDate']) ? trim(htmlspecialchars($data['preferredDate'], ENT_QUOTES, 'UTF-8')) : '';
$time      = isset($data['preferredTime']) ? trim(htmlspecialchars($data['preferredTime'], ENT_QUOTES, 'UTF-8')) : '';
$address   = isset($data['address']) ? trim(htmlspecialchars($data['address'], ENT_QUOTES, 'UTF-8')) : '';
$source    = isset($data['source']) ? trim(htmlspecialchars($data['source'], ENT_QUOTES, 'UTF-8')) : '911plumbingamerica.com/residential';

// Validate required fields
if (empty($name) || empty($phone)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Please provide your name and phone number.'
    ]);
    exit;
}

$timestamp = date('Y-m-d H:i:s');
$user_ip   = $_SERVER['REMOTE_ADDR'] ?? 'Unknown';

// Prepare lead record for storage
$lead_record = [
    'timestamp'      => $timestamp,
    'fullName'       => $name,
    'phone'          => $phone,
    'serviceType'    => $service,
    'preferredDate'  => $date,
    'preferredTime'  => $time,
    'address'        => $address,
    'sourceUrl'      => $source,
    'ipAddress'      => $user_ip
];

// 1. Persistent Storage Backup (JSON & CSV in residential folder and parent root)
$leads_file_json = __DIR__ . '/leads.json';
$existing_leads = [];
if (file_exists($leads_file_json)) {
    $content = file_get_contents($leads_file_json);
    $decoded = json_decode($content, true);
    if (is_array($decoded)) {
        $existing_leads = $decoded;
    }
}
$existing_leads[] = $lead_record;
@file_put_contents($leads_file_json, json_encode($existing_leads, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));

// Also append to root leads.json if writable
$root_leads_json = dirname(__DIR__) . '/leads.json';
if (file_exists($root_leads_json)) {
    $root_content = file_get_contents($root_leads_json);
    $root_decoded = json_decode($root_content, true);
    if (is_array($root_decoded)) {
        $root_decoded[] = $lead_record;
        @file_put_contents($root_leads_json, json_encode($root_decoded, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
    }
}

$leads_file_csv = __DIR__ . '/leads.csv';
$csv_header = !file_exists($leads_file_csv);
$fp = @fopen($leads_file_csv, 'a');
if ($fp) {
    if ($csv_header) {
        fputcsv($fp, ['Timestamp', 'Full Name', 'Phone', 'Service Needed', 'Preferred Date', 'Preferred Time', 'Address / Zip', 'Source URL', 'IP']);
    }
    fputcsv($fp, [
        $timestamp,
        $name,
        $phone,
        $service,
        $date,
        $time,
        $address,
        $source,
        $user_ip
    ]);
    fclose($fp);
}

// 2. Format and Send Email Notification
$subject = "🚨 NEW RESIDENTIAL SERVICE REQUEST: " . $name . " (" . $phone . ") - " . $service;

$email_html = "<!DOCTYPE html>
<html>
<head>
    <meta charset='utf-8'>
    <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; background-color: #f4f7fb; margin: 0; padding: 20px; color: #1e293b; }
        .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.08); }
        .header { background: #091a2c; color: #ffffff; padding: 24px; text-align: center; border-bottom: 4px solid #ffc700; }
        .header h1 { margin: 0; font-size: 22px; text-transform: uppercase; letter-spacing: 1px; }
        .badge { display: inline-block; background: #ffc700; color: #091a2c; font-weight: bold; font-size: 13px; padding: 4px 12px; border-radius: 20px; margin-top: 8px; }
        .content { padding: 28px 24px; }
        .table-data { width: 100%; border-collapse: collapse; margin-top: 15px; }
        .table-data th, .table-data td { padding: 12px 14px; text-align: left; border-bottom: 1px solid #e2e8f0; font-size: 14px; }
        .table-data th { background: #f8fafc; color: #475569; width: 38%; font-weight: 600; }
        .table-data td { color: #0f172a; font-weight: 500; }
        .phone-highlight { font-size: 18px; font-weight: bold; color: #0066cc; }
        .footer { background: #f8fafc; padding: 16px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; }
        .call-btn { display: inline-block; background: #ffc700; color: #111827; font-weight: 800; text-decoration: none; padding: 12px 24px; border-radius: 6px; margin-top: 20px; text-align: center; }
    </style>
</head>
<body>
    <div class='container'>
        <div class='header'>
            <h1>911 PLUMBING AMERICA</h1>
            <div class='badge'>NEW RESIDENTIAL REQUEST</div>
        </div>
        <div class='content'>
            <p style='font-size: 16px; line-height: 1.5; margin-top: 0;'>
                A new residential plumbing service lead has been submitted via <strong>" . htmlspecialchars($source) . "</strong>.
            </p>
            
            <table class='table-data'>
                <tr>
                    <th>Customer Name:</th>
                    <td><strong>" . htmlspecialchars($name) . "</strong></td>
                </tr>
                <tr>
                    <th>Phone Number:</th>
                    <td class='phone-highlight'><a href='tel:" . htmlspecialchars($phone) . "' style='color: #0066cc; text-decoration: none;'>" . htmlspecialchars($phone) . "</a></td>
                </tr>
                <tr>
                    <th>Service Needed:</th>
                    <td>" . htmlspecialchars($service) . "</td>
                </tr>
                <tr>
                    <th>Preferred Date:</th>
                    <td>" . htmlspecialchars($date) . "</td>
                </tr>
                <tr>
                    <th>Preferred Time:</th>
                    <td>" . htmlspecialchars($time) . "</td>
                </tr>
                <tr>
                    <th>DFW Address / Zip:</th>
                    <td>" . htmlspecialchars($address) . "</td>
                </tr>
                <tr>
                    <th>Submission Time:</th>
                    <td>" . htmlspecialchars($timestamp) . "</td>
                </tr>
            </table>

            <div style='text-align: center; margin-top: 25px;'>
                <a href='tel:" . htmlspecialchars($phone) . "' class='call-btn'>📞 CLICK TO CALL CUSTOMER (" . htmlspecialchars($phone) . ")</a>
            </div>
        </div>
        <div class='footer'>
            &copy; " . date('Y') . " 911 Plumbing America | Residential Plumbing Specialists DFW<br>
            Direct Service Lead Notification System
        </div>
    </div>
</body>
</html>";

$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-type: text/html; charset=UTF-8\r\n";
$headers .= "From: 911 Plumbing America <leads@911plumbingamerica.com>\r\n";
$headers .= "Reply-To: " . $primary_email . "\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// Attempt to send email
$to_string = implode(', ', $recipient_emails);
$mail_sent = @mail($to_string, $subject, $email_html, $headers);

// Respond to frontend
echo json_encode([
    'success'   => true,
    'message'   => 'Thank you, ' . $name . '! Your service request has been scheduled. A technician will contact you immediately at 817-659-5098.',
    'mail_sent' => $mail_sent,
    'lead'      => [
        'name'    => $name,
        'phone'   => $phone,
        'service' => $service
    ]
]);
exit;

