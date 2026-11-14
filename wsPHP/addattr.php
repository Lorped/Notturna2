<?php

//http://stackoverflow.com/questions/18382740/cors-not-working-php
if (isset($_SERVER['HTTP_ORIGIN'])) {
  header("Access-Control-Allow-Origin: {$_SERVER['HTTP_ORIGIN']}");
  header('Access-Control-Allow-Credentials: true');
  header('Access-Control-Max-Age: 86400');    // cache for 1 day
}

// Access-Control headers are received during OPTIONS requests
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {

  if (isset($_SERVER['HTTP_ACCESS_CONTROL_REQUEST_METHOD']))
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");

  if (isset($_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS']))
    header("Access-Control-Allow-Headers: {$_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS']}");
  exit(0);
}

require_once __DIR__ . '/db2.inc.php'; // mysqli//


$postdata = file_get_contents("php://input");
$request = json_decode($postdata);

$idutente = filter_var($request->idutente ?? null, FILTER_VALIDATE_INT);
$attributo = $request->attributo ?? null;
$au = $request->au ?? null;
$attributi = [
  'forza', 'destrezza', 'attutimento', 'carisma', 'persuasione',
  'saggezza', 'percezione', 'prontezza', 'intelligenza'
];

if ($idutente !== false && $idutente > 0 && in_array($attributo, $attributi, true)) {

	$MySql = "SELECT $attributo as aa FROM personaggio
    WHERE idutente =  $idutente" ;
	$Result = mysqli_query($db, $MySql);

  $res = mysqli_fetch_array($Result);
  if (!$res) {
    http_response_code(404);
    echo json_encode(['error' => 'Personaggio non trovato']);
    exit;
  }

  $newlivello = $res['aa'] + 1;

  $spesapx = $au == 'A' ? 0 : 1;
  $MySql = "UPDATE personaggio SET $attributo = $attributo + 1, xpspesi = xpspesi + $spesapx
    WHERE idutente = $idutente";
  $Result = mysqli_query($db, $MySql);


  $Azione = ucfirst($attributo) . ' a ' . $newlivello ;

  if ( $au == 'A') {
    $Azione = 'ADMIN '.$Azione;
  }





  $MySql = "INSERT INTO logpx (idutente, px, Azione )
    VALUES ( $idutente, $spesapx , '$Azione' ) ";
  $Result = mysqli_query($db, $MySql);
  

  header("HTTP/1.1 200 OK");

  $out = "OK";
  $out = json_encode ($out, JSON_UNESCAPED_UNICODE);
  echo $out;

} else {
	header("HTTP/1.1 401 Unauthorized");
}


?>
