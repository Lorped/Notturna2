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

require_once __DIR__ . '/db2.inc.php';  //MYSQLI //

	$Atabcond = [
		'ZERO',
		'Forza',
		'Destrezza',
		'Attutimento',
		'Carisma',
		'Persuasione',
		'Saggezza',
		'Prontezza',
		'Intelligenza',
		'Percezione'
	];

	$oggetti = [];

	$MySql = "SELECT * FROM oggetti order by idoggetto ";
	$Result = mysqli_query($db, $MySql);

	while ( $res = mysqli_fetch_array ($Result,MYSQLI_ASSOC) ) {

		$idoggetto = $res['idoggetto'];

		$MySql2 = "SELECT cond_oggetti.*, skill_main.nomeskill AS nome_skill,
			discipline_main.nomedisc AS nome_disciplina, poteri_main.nomepotere AS nome_potere,
			necromanzie_main.nomenecro AS nome_necro,
			taumaturgie_main.nometaum AS nome_taum
			FROM cond_oggetti
			LEFT JOIN skill_main ON cond_oggetti.tipocond IN ('S', 'SS', 'X')
				AND skill_main.idskill = cond_oggetti.tabcond
			LEFT JOIN discipline_main ON cond_oggetti.tipocond = 'D'
				AND discipline_main.iddisciplina = cond_oggetti.tabcond
			LEFT JOIN poteri_main ON cond_oggetti.tipocond = 'P'
				AND poteri_main.idpotere = cond_oggetti.tabcond
			LEFT JOIN taumaturgie_main ON cond_oggetti.tipocond = 'VT'
				AND taumaturgie_main.idtaum = cond_oggetti.tabcond
			LEFT JOIN necromanzie_main ON cond_oggetti.tipocond = 'VN'
				AND necromanzie_main.idnecro = cond_oggetti.tabcond
			WHERE cond_oggetti.idoggetto = $idoggetto";
		$Result2 = mysqli_query($db, $MySql2);

		$condizioni = [];
		$condizioni2 = [];
		while ( $res2 = mysqli_fetch_array ($Result2,MYSQLI_ASSOC) ) {
			$tipocond = $res2['tipocond'];

			switch ( $tipocond ) {
				case 'A':
					$cond = $Atabcond[$res2['tabcond']];
					break;
				case 'S':
				case 'SS':
				case 'X':
					$cond = $res2['nome_skill'];
					break;
				case 'D':
					$cond = $res2['nome_disciplina'];
					break;
				case 'VN':
					$cond = $res2['nome_necro'];
					break;
				case 'VT':
					$cond = $res2['nome_taum'];
					break;
				case 'P':
					$cond = $res2['nome_potere'];
					break;
			}

			unset($res2['nome_skill'], $res2['nome_disciplina'], $res2['nome_potere'], $res2['nome_necro'], $res2['nome_taum']);
			$res2['tipocond'] = $cond;

			if ( $res2['risp'] != '') {
				$condizioni2[] = $res2;
			} else {
				$condizioni[] = $res2;
			}



		}
		$ids=0;
		$descpaired = '';
		$nomepaired = '';
		$Mysqly = "SELECT * FROM paired where IDoggetto1 = $idoggetto or IDoggetto2 = $idoggetto ";
		$Resulty = mysqli_query($db, $Mysqly);
		while ( $resy = mysqli_fetch_array ($Resulty,MYSQLI_ASSOC) ) {
			if ( $resy['IDoggetto1'] == $idoggetto ) {
				$ids = $resy['IDoggetto2'];
			} else {
				$ids = $resy['IDoggetto1'];
			}
			$descpaired = $resy['Paired'];
		}

		$Mysqlx = "SELECT nomeoggetto FROM oggetti WHERE idoggetto = $ids ";
		$Resultx = mysqli_query($db, $Mysqlx);
		$resx = mysqli_fetch_array($Resultx);
		$nomepaired = $resx['nomeoggetto'];
		

		$fulloggetto = [
			'oggetto' => $res,
			'condizioni' => $condizioni,
			'condizioni2' => $condizioni2,

			'paired' => [
				'idpaired' => $ids,
				'nomepaired' => $nomepaired,
				'descpaired' => $descpaired
			]
		];

		$oggetti[] = $fulloggetto;

	}


	$out = [
		'oggetti' => $oggetti
	];

	//print_r( $out);
	//die();
	


header("HTTP/1.1 200 OK");
echo json_encode ($out, JSON_UNESCAPED_UNICODE);

?>
