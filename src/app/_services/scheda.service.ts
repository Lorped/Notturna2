import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Sentiero, Background, Contatti, Alleati, Disciplina, Taumaturgia, Necromanzia, Skill, Basicpg, BasicpgStat, Pregio, FullDisciplina, FullTaumaturgia, FullNecromanzia, Rituale, listaspese } from '../global';

export interface GetScheda {
    user: Basicpg,
    pf: number,
    rp: number,
    discipline: FullDisciplina[],
    taumaturgie: FullTaumaturgia[],
    necromanzie: FullNecromanzia[],
    background: Background[],
    contatti: Contatti[],
    skill: Skill[],
    otherskill: Skill[],
    attitudini: Skill[],
    rituali: Rituale[],
    pregidifetti: Pregio[],
    alleati: Alleati[],
}

export interface GetContattiAlleati {
  contatti: Contatti[];
  alleati: Alleati[];
}

export interface GetRisorse {
  saldo: number;
  lista: listaspese[];
}

export interface GetRituali {
  rituali_t: Rituale[][];
  rituali_n: Rituale[][];
}


export interface PregioDifetto {
  pregi_f: Pregio[];
  pregi_m: Pregio[];
  pregi_s: Pregio[];
  pregi_x: Pregio[];
  difetti_f: Pregio[];
  difetti_m: Pregio[];
  difetti_s: Pregio[];
  difetti_x: Pregio[];
}

export interface GetPregioDifetto {
  pregi: Pregio[];
  difetti: Pregio[];
}


export interface GetBG {
  background: Background[];
}

  interface ListaDisciplineVie  {
    disc_vie: string; // D o V
    id: number;
    nome: string;
    focus: number;
  }

  export interface GetSentiero {
    sentieri: Sentiero[];
    idsentiero: number;
    valsentiero: number;
    fdvmax: number;
  }

  export interface GetNecroTaum {
    necromanzie: Necromanzia[];
    taumaturgie: Taumaturgia[];
  }

  export interface GetOtherDisc {
    otherdisc: Disciplina[];
  }

  export interface GetFama {
  fama1: number;
  fama2: number;
  fama3: number;
}

export interface BioData {
  bio: string;
  note: string;
  notemaster: string;
  rifugio: string;
  zona: string;
}



@Injectable({
  providedIn: 'root'
})
export class SchedaService {

  private http = inject(HttpClient);


  getregistra<T>() {
    return this.http.get<T>('https://www.roma-by-night.it/Notturna2/wsPHP/getregistra.php' );
  }

  putregistra( aPG: Basicpg , bg: Background[] , cont: Contatti[] , alleati: Alleati[],
    discipline: Disciplina[] , taumaturgie: Taumaturgia[] , necromanzie: Necromanzia[] ,
    attitudini: Skill[] , skill: Skill[] , skillother: Skill[] , new_p: number , new_d: number , bp: number , focus: ListaDisciplineVie[] ,
    lineadisangue: number) {

    const idutente = sessionStorage.getItem('NotturnaUser');


    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/putregistra.php', {
      idutente: idutente,
      aPG: aPG,
      bg: bg,
      cont: cont,
      alleati: alleati,
      discipline: discipline,
      taumaturgie: taumaturgie,
      necromanzie: necromanzie,
      attitudini: attitudini,
      skill: skill,
      skillother: skillother,
      new_p: new_p,
      new_d: new_d,
      bp: bp,
      focus: focus,
      lineadisangue: lineadisangue
      //influenze: influenze
    });
  }

  getscheda<GetScheda>(idutente: number) {
    return this.http.get<GetScheda>('https://www.roma-by-night.it/Notturna2/wsPHP/getscheda.php'+'?idutente='+idutente );
  }

  checkpoteri(idutente: number) {
    return this.http.get<number>('https://www.roma-by-night.it/Notturna2/wsPHP/checkpoteri.php'+'?idutente='+idutente );
  }
  checkavanzamenti(idutente: number) {
    return this.http.get<number>('https://www.roma-by-night.it/Notturna2/wsPHP/checkavanzamenti.php'+'?idutente='+idutente );
  }

  getpoteri<GetPoteri>(idutente: number) {
    return this.http.get<GetPoteri>('https://www.roma-by-night.it/Notturna2/wsPHP/poteri.php'+'?idutente='+idutente );
  }

  addpotere(idutente: number , idpotere: number ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/addpotere.php',{
      idutente: idutente,
      idpotere: idpotere
    });
  }

  getlogpx<GetLogPx>(idutente: number) {
    return this.http.get<GetLogPx>('https://www.roma-by-night.it/Notturna2/wsPHP/getlogpx.php'+'?idutente='+idutente );
  }

  geteventi<GetEventi>(idutente: number) {
    return this.http.get<GetEventi>('https://www.roma-by-night.it/Notturna2/wsPHP/geteventi.php'+'?idutente='+idutente );
  }

  getnecrotaum<GetNecroTaum>(idutente: number) {
    return this.http.get<GetNecroTaum>('https://www.roma-by-night.it/Notturna2/wsPHP/getnecrotaum.php'+'?idutente='+idutente );
  }

  addattr(idutente: number , attributo: string, au: string ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/addattr.php',{
      idutente: idutente,
      attributo: attributo,
      au: au
    });
  }

  addpx(idutente: number , px: number ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/addpx.php',{
      idutente: idutente,
      px: px
    });
  }

  adddisciplina(idutente: number , iddisciplina: number ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/adddisciplina.php',{
      idutente: idutente,
      iddisciplina: iddisciplina
    });
  }

  addtaum(idutente: number , idtaum: number ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/addtaum.php',{
      idutente: idutente,
      idtaum: idtaum
    });
  }

  newtaum(idutente: number , idtaum: number , principale: number) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/newtaum.php',{
      idutente: idutente,
      idtaum: idtaum,
      principale: principale
    });
  }

  addnecro(idutente: number , idnecro: number ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/addnecro.php',{
      idutente: idutente,
      idnecro: idnecro
    });
  }

  newnecro(idutente: number , idnecro: number , principale: number) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/newnecro.php',{
      idutente: idutente,
      idnecro: idnecro,
      principale: principale
    });
  }

  getotherdisc<GetOtherDisc>(idutente: number) {
    return this.http.get<GetOtherDisc>('https://www.roma-by-night.it/Notturna2/wsPHP/getotherdisc.php'+'?idutente='+idutente );
  }

  newdisc(idutente: number , iddisciplina: number ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/newdisc.php',{
      idutente: idutente,
      iddisciplina: iddisciplina
    });
  }

  getrituali<GetRituali>(idutente: number) {
    return this.http.get<GetRituali>('https://www.roma-by-night.it/Notturna2/wsPHP/getrituali.php'+'?idutente='+idutente );
  }

  newrituale(idutente: number , idrituale: number, necrotaum: string ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/newrituale.php',{
      idutente: idutente,
      idrituale: idrituale,
      necrotaum: necrotaum
    });
  }

  addskill(idutente: number , idskill: number, tipologia: number ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/addskill.php',{
      idutente: idutente,
      idskill: idskill,
      tipologia: tipologia
    });
  }

  addbp(idutente: number  ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/addbp.php',{
      idutente: idutente
    });
  }

  addfdv(idutente: number  ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/addfdv.php',{
      idutente: idutente
    });
  }

  getpregidifetti<GetPregiDifetti>(idutente: number ) {
    return this.http.get<GetPregiDifetti>('https://www.roma-by-night.it/Notturna2/wsPHP/getpregidifetti.php'+'?idutente='+idutente );
  }

  getpregi<GetPregi>(idutente: number ) {
    return this.http.get<GetPregi>('https://www.roma-by-night.it/Notturna2/wsPHP/getpregi.php'+'?idutente='+idutente );
  }

  addpregio(idutente: number , idpregio: number ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/addpregio.php',{
      idutente: idutente,
      idpregio: idpregio
    });
  }

  getpx<GetPx>(idutente: number ) {
    return this.http.get<GetPx>('https://www.roma-by-night.it/Notturna2/wsPHP/getpx.php'+'?idutente='+idutente );
  }

  getbio<GetBio>(idutente: number) {
    return this.http.get<GetBio>('https://www.roma-by-night.it/Notturna2/wsPHP/getbio.php'+'?idutente='+idutente );
  }

  putbio(idutente: number , bio: string, note: string  ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/putbio.php',{
      idutente: idutente,
      bio: bio,
      note: note,
    });
  }

  putrifugio(idutente: number , rifugio: string, zona: string , au: string ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/putrifugio.php',{
      idutente: idutente,
      rifugio: rifugio,
      zona: zona,
      au: au
    });
  }

  getfama<GetFama>(idutente: number) {
    return this.http.get<GetFama>('https://www.roma-by-night.it/Notturna2/wsPHP/getfama.php'+'?idutente='+idutente );
  }

  putfama (idutente: number , fama1: number, fama2: number , fama3: number, au: string ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/putfama.php',{
      idutente: idutente,
      fama1: fama1,
      fama2: fama2,
      fama3: fama3,
      au: au
    });
  }

  getbg<GetBg>(idutente: number) {
    return this.http.get<GetBg>('https://www.roma-by-night.it/Notturna2/wsPHP/getbg.php'+'?idutente='+idutente );
  }

  putbg(idutente: number , idback: number, livello: number , au: string ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/putbg.php',{
      idutente: idutente,
      idback: idback,
      livello: livello,
      au: au
    });
  }

 

  getcontatti<GetContattiAlleati>(idutente: number) {
    return this.http.get<GetContattiAlleati>('https://www.roma-by-night.it/Notturna2/wsPHP/getcontatti.php'+'?idutente='+idutente );
  }

  putalleati(idutente: number , idalleato: number, livello: number, au: string  ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/putalleati.php',{
      idutente: idutente,
      idalleato: idalleato,
      livello: livello,
      au: au
    });
  }

  putcontatti(idutente: number , idcontatto: number, livello: number, au: string  ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/putcontatti.php',{
      idutente: idutente,
      idcontatto: idcontatto,
      livello: livello,
      au: au
    });
  }

  newalleato(idutente: number , nomealleato: string, au: string ) {
    return this.http.post<number>('https://www.roma-by-night.it/Notturna2/wsPHP/newalleato.php',{
      idutente: idutente,
      nomealleato: nomealleato,
      au: au
    });
  }

  newcontatto(idutente: number , nomecontatto: string, au: string ) {
    return this.http.post<number>('https://www.roma-by-night.it/Notturna2/wsPHP/newcontatto.php',{
      idutente: idutente,
      nomecontatto: nomecontatto,
      au: au
    });
  }

  getpassaggiostatus<GetPassaggioStatus>(idutente: number  ) {
    return this.http.get<GetPassaggioStatus>('https://www.roma-by-night.it/Notturna2/wsPHP/getpassaggiostatus.php'+'?idutente='+idutente );
  }

  getskill<GetSkill>(idutente: number) {
    return this.http.get<GetSkill>('https://www.roma-by-night.it/Notturna2/wsPHP/getskill.php'+'?idutente='+idutente );
  }

  cambiastatus(idutente: number , lista: Skill[] ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/cambiastatus.php',{
      idutente: idutente,
      lista: lista
    });
  }

  getsentiero<GetSentiero>(idutente: number) {
    return this.http.get<GetSentiero>('https://www.roma-by-night.it/Notturna2/wsPHP/getsentiero.php'+'?idutente='+idutente );
  }

  putfdvsentiero(idutente: number , fdv: number, sentiero: number , au: string) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/putfdvsentiero.php',{
      idutente: idutente,
      fdv: fdv,
      sentiero: sentiero,
      au: au
    });
  }

  newsentiero(idutente: number ,  idsentiero: number | string, au: string ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/newsentiero.php',{
      idutente: idutente,
      idsentiero: idsentiero,
      au: au
    });
  }

  cancellascheda(idutente: number  ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/cancella.php',{
      idutente: idutente
    });
  }

  getclan<GetClan>(idutente: number) {
    return this.http.get<GetClan>('https://www.roma-by-night.it/Notturna2/wsPHP/getclan.php'+'?idutente='+idutente );
  }

  putgen(idutente: number, generazione: number, au: string ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/putgen.php',{
      idutente: idutente,
      generazione: generazione,
      au: au
    });
  }

  addprimariataum (idutente: number ,  idtaum: number ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/addprimariataum.php',{
      idutente: idutente,
      idtaum: idtaum
    });
  }
  addprimarianecro (idutente: number ,  idnecro: number ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/addprimarianecro.php',{
      idutente: idutente,
      idnecro: idnecro
    });
  }




  getrisorse<GetRisorse>(idutente: number) {
    return this.http.get<GetRisorse>('https://www.roma-by-night.it/Notturna2/wsPHP/getrisorse.php'+'?idutente='+idutente );
  }

  addspesa(idutente: number , spesa: number|null , recupero: number|null ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/addspesa.php',{
      idutente: idutente,
      spesa: spesa,
      recupero: recupero
    });
  }

  addcontanti(idutente: number  ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/addcontanti.php',{
      idutente: idutente
    });
  }
  setcontanti(idutente: number, contanti: number ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/setcontanti.php',{
      idutente: idutente,
      contanti: contanti
    });
  }
  mincontanti(idutente: number  ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/mincontanti.php',{
      idutente: idutente
    });
  }

  changeattr_master(idutente: number , attributo: BasicpgStat , valore: number|null ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/changeattr-master.php',{
      idutente: idutente,
      attributo: attributo,
      valore: valore
    });
  }

  changeskill_master(idutente: number , skill: number|null , valore: number|null ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/changeskill-master.php',{
      idutente: idutente,
      skill: skill,
      valore: valore
    });
  }

  changedisc_master(idutente: number , disc: number|null , valore: number|null ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/changedisc-master.php',{
      idutente: idutente,
      disciplina: disc,
      valore: valore
    });
  }

  adddisciplina_master(idutente: number , disc: number ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/adddisciplina-master.php',{
      idutente: idutente,
      iddisciplina: disc
    });
  }

  diclan_master(idutente: number , iddisciplina: number ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/diclan-master.php',{
      idutente: idutente,
      iddisciplina: iddisciplina
    });
  }

  cancdisciplina_master(idutente: number , iddisciplina: number ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/cancdisc-master.php',{
      idutente: idutente,
      iddisciplina: iddisciplina
    });
  }

  addnecrotaum_master(idutente: number , necrotaum: string , iddisciplina: number ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/addnecrotaum-master.php',{
      idutente: idutente,
      necrotaum: necrotaum,
      iddisciplina: iddisciplina
    });
  }

  cancellavia_master(idutente: number, necrotaum: string, iddisciplina: number) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/cancellavia-master.php', {
      idutente: idutente,
      necrotaum: necrotaum,
      iddisciplina: iddisciplina
    });
  }

  changenecrotaum_master(idutente: number ,  iddisciplina: number , change: number , necrotaum: string ) {
    return this.http.post('https://www.roma-by-night.it/Notturna2/wsPHP/changenecrotaum-master.php',{
      idutente: idutente,
      necrotaum: necrotaum,
      iddisciplina: iddisciplina,
      change: change
    });
  }

  getBGClan<T>(idutente: number) {
    return this.http.get<T>('https://www.roma-by-night.it/Notturna2/wsPHP/getDT.php?idutente=' + idutente);
  }


}
