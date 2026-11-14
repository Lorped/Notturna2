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

require_once __DIR__ . '/db2.inc.php'; //MYSQL//

$postdata = file_get_contents("php://input");
$request = json_decode($postdata);

$idrubrica = $request -> idrubrica;
$contatto = mysqli_real_escape_string($db, $request -> contatto);

$cell = filter_var($request->cell ?? null, FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE);
$home = filter_var($request->home ?? null, FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE);
$note = mysqli_real_escape_string($db, $request -> note);

if ( isset($postdata) && $idrubrica != ""  ) {





	if ($cell === null || $home === null) {
		http_response_code(400);
		echo json_encode(['error' => 'Valori cell o home non validi']);
		exit;
	}
	$cell = (int) $cell;
	$home = (int) $home;

	$MySql = "UPDATE rubrica SET  contatto = '$contatto' , cell = $cell,  home = $home,  note = '$note'
			WHERE idrubrica = $idrubrica  ";
	$Result = mysqli_query($db, $MySql);
	if (mysqli_errno($db))  die ( mysqli_errno($db).": ".mysqli_error($db)."+". $MySql );




	header("HTTP/1.1 200 OK");

  $out = "OK";
  $out = json_encode ($out, JSON_UNESCAPED_UNICODE);
  echo $out;

} else {
	header("HTTP/1.1 401 Unauthorized");
}


?>
