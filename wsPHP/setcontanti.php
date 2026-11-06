<?php

if (isset($_SERVER['HTTP_ORIGIN'])) {
  header("Access-Control-Allow-Origin: {$_SERVER['HTTP_ORIGIN']}");
  header('Access-Control-Allow-Credentials: true');
  header('Access-Control-Max-Age: 86400');
}

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {

  if (isset($_SERVER['HTTP_ACCESS_CONTROL_REQUEST_METHOD']))
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");

  if (isset($_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS']))
    header("Access-Control-Allow-Headers: {$_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS']}");
  exit(0);
}

require_once __DIR__ . '/db2.inc.php'; //MYSQLI//

$postdata = file_get_contents("php://input");
$request = json_decode($postdata);

$idutente = isset($request->idutente) ? intval($request->idutente) : 0;
$contanti = isset($request->contanti) ? intval($request->contanti) : -1;

if ( $idutente > 0 && $contanti >= 0 ) {

  $MySql = "UPDATE personaggio SET contanti = $contanti WHERE idutente = $idutente " ;
  $Result = mysqli_query($db, $MySql);

  $Azione = 'ADMIN - Contanti a '. $contanti ;

  $MySql = "INSERT INTO logpx (idutente, px, Azione )
    VALUES ( $idutente, 0 , '$Azione' ) ";
  $Result = mysqli_query($db, $MySql);

  header("HTTP/1.1 200 OK");
  echo json_encode("OK", JSON_UNESCAPED_UNICODE);

} else {
  header("HTTP/1.1 401 Unauthorized");
}

?>
