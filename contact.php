<?php
header('Content-Type: application/json; charset=utf-8');

// ==========================================================
// Configuration — à adapter avant le déploiement
// ==========================================================
$destinataire = "mohametndiaye592@gmail.com"; // <-- remplace par ton email
$sujet_prefixe = "[Portfolio] Nouveau message de ";

// ==========================================================
// On n'accepte que les requêtes POST
// ==========================================================
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Méthode non autorisée.']);
    exit;
}

// ==========================================================
// Récupération et nettoyage des champs
// ==========================================================
function clean($value) {
    return htmlspecialchars(trim($value), ENT_QUOTES, 'UTF-8');
}

$name    = isset($_POST['name']) ? clean($_POST['name']) : '';
$email   = isset($_POST['email']) ? clean($_POST['email']) : '';
$message = isset($_POST['message']) ? clean($_POST['message']) : '';

// ==========================================================
// Validation côté serveur (ne jamais faire confiance au client)
// ==========================================================
$errors = [];

if (strlen($name) < 2) {
    $errors[] = "Le nom est trop court.";
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = "L'adresse email n'est pas valide.";
}

if (strlen($message) < 10) {
    $errors[] = "Le message est trop court.";
}

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => implode(' ', $errors)]);
    exit;
}

// ==========================================================
// Envoi de l'email
// Remarque : la fonction mail() nécessite un serveur configuré
// (souvent indisponible en local — teste une fois déployé).
// ==========================================================
$sujet = $sujet_prefixe . $name;
$corps = "Nom : $name\nEmail : $email\n\nMessage :\n$message";
$headers = "From: no-reply@" . $_SERVER['HTTP_HOST'] . "\r\n";
$headers .= "Reply-To: $email\r\n";

$envoye = @mail($destinataire, $sujet, $corps, $headers);

if ($envoye) {
    echo json_encode(['success' => true, 'message' => 'Message envoyé avec succès.']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => "L'envoi a échoué. Réessaie plus tard."]);
}
