import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { SideadmComponent } from '../sideadm/sideadm.component';
import { AdminService } from '../_services/index';
import { Condizione, FullOggetto, Unpaired, Skill, SubSkill} from '../global';
import { ActivatedRoute } from '@angular/router';
import { FormsModule, ReactiveFormsModule, UntypedFormControl, Validators } from '@angular/forms';

export class Attributi {
  idattr = 0;
  nomeattr = '';
}
export class Poteri {
  idpotere = 0;
  livellopot = 0;
  nomepotere = '';
}

export class Discipline {
  iddisciplina = 0;
  nomedisc = '';
}

export class VieT {
  idtaum = 0;
  nometaum = '';
}

export class VieN {
  idnecro = 0;
  nomenecro = '';
}

interface GetCondizioni {
  skill: Skill[];
  otherskill: Skill[];
  poteri: Poteri[];
  attributi: Attributi[];
  discipline: Discipline[];
  vieT: VieT[];
  vieN: VieN[];
}

interface GetUnpaired {
  unpaired: Unpaired[];
}

@Component({
    selector: 'app-cambiaogg',
    templateUrl: './cambiaogg.component.html',
    styleUrls: ['./cambiaogg.component.css'],
    imports: [
        MatButtonModule,
        MatCardModule,
        MatDividerModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatRadioModule,
        MatSelectModule,
        MatSidenavModule,
        MatToolbarModule,
        FormsModule,
        ReactiveFormsModule,
        SideadmComponent,
    ],
})
export class CambiaoggComponent implements OnInit {

  valcondA = new UntypedFormControl('', [
    Validators.required,
    Validators.max(10),
    Validators.min(1)
  ]);
  valcondS = new UntypedFormControl('', [
    Validators.required,
    Validators.max(10),
    Validators.min(1)
  ]);
  valcondD = new UntypedFormControl('', [
    Validators.required,
    Validators.max(10),
    Validators.min(1)
  ]);
  valcondVT = new UntypedFormControl('', [
    Validators.required,
    Validators.max(10),
    Validators.min(1)
  ]);
  valcondVN = new UntypedFormControl('', [
    Validators.required,
    Validators.max(10),
    Validators.min(1)
  ]);
  valcondSS = new UntypedFormControl('', [
    Validators.required,
    Validators.max(10),
    Validators.min(1)
  ]);
  valcondX = new UntypedFormControl('', [
    Validators.required,
    Validators.max(10),
    Validators.min(1)
  ]);


  item = new FullOggetto();

  attributi: Attributi[] = [];
  skill: Skill[] = [];
  otherskill: Skill[] = [];
  poteri: Poteri[] = [];
  discipline: Discipline[] = [];

  subskill: SubSkill[] = [];

  vieT: VieT[] = [];
  vieN: VieN[] = [];

  tabcondA = '';
  tabcondS = '';
  tabcondSS = '';
  tabcondX = '';
  tabcondP = '';
  tabcondD = '';
  tabcondVT = '';
  tabcondVN = '';

  descrizioneA = '';
  descrizioneS = '';
  descrizioneSS = '';
  descrizioneX  = ''; //altri skill
  descrizioneP = '';
  descrizioneD = '';
  descrizioneVT = '';
  descrizioneVN = '';

  idoggetto = 0;
  nomeoggettoIniziale = '';
  descrizioneIniziale = '';

  domanda = '';
  rispSi = '';
  rispNo = '';

  quandoA = 'x';
  quandoS = 'x';
  quandoSS = 'x';
  quandoX = 'x';
  quandoD = 'x';
  quandoVT = 'x';
  quandoVN = 'x';
  quandoP = 'x';
  quando: { id: string, nome: string }[] = [
    {id: 'x', nome: 'Sempre'} ,
    {id: 'S', nome: 'Se SI'} ,
    {id: 'N', nome: 'Se NO'}
  ];

  unpaired: Unpaired[] = [];
  tabpaired = '';
  descrizionePaired = '';

  private route = inject(ActivatedRoute);
  private adminservice = inject(AdminService);
  private cdr = inject(ChangeDetectorRef);

  enigma = '';
  soluzione = '';
  premio = '';

  ngOnInit(): void {

    this.idoggetto = Number ( this.route.snapshot.paramMap.get('id') );
    this.item =  window.history.state.obj ;
    this.nomeoggettoIniziale = this.item.oggetto.nomeoggetto;
    this.descrizioneIniziale = this.item.oggetto.descrizione;

    this.adminservice.getcondizioni<GetCondizioni>().subscribe(
      (data: GetCondizioni) => {
        this.skill = data.skill;
        this.otherskill = data.otherskill;
        this.poteri = data.poteri;
        this.attributi = data.attributi;
        this.discipline = data.discipline;
        this.vieT = data.vieT;
        this.vieN = data.vieN;
        this.cdr.markForCheck();
      }
    );

    this.adminservice.getunpaired<GetUnpaired>(this.idoggetto).subscribe(
      (data: GetUnpaired) => {
        this.unpaired = data.unpaired;
        this.cdr.markForCheck();
      }
    );


  }

  cancellacond(idcond: number){
    this.adminservice.cancellacondizione(idcond).subscribe(
      () => {
        for ( let j = 0 ; j < this.item.condizioni.length ; j++ ){
          if ( this.item.condizioni[j].idcondizione == idcond ) {
            this.item.condizioni.splice(j,1);
          }
        }
        for ( let j = 0 ; j < this.item.condizioni2.length ; j++ ){
          if ( this.item.condizioni2[j].idcondizione == idcond ) {
            this.item.condizioni2.splice(j,1);
          }
        }
        this.cdr.markForCheck();
      }
    );
  }

  addcond(tipo: string){
    let tipocond = '';
    let vc = '' ;
    let tc = '' ;
    let desc = '';
    let mytipocond = '';
    let risp = '';
    let mysubskill = 0;

    switch (tipo) {
      case 'A':
        tipocond = 'A';
        vc = this.valcondA.value;
        tc = this.tabcondA;
        desc = this.descrizioneA;
        for ( const aa of this.attributi) {
          if ( aa.idattr == Number(tc) ){
            mytipocond = aa.nomeattr;
          }
        }
        risp = this.quandoA;
        break;
      case 'X':
        tipocond = 'X';     
        vc = this.valcondX.value;
        tc = this.tabcondX;
        desc = this.descrizioneX;
        for ( const aa of this.otherskill) {
          if ( aa.idskill == Number(tc) ){
            mytipocond = aa.nomeskill;
          }
        }
        risp = this.quandoX;
        break;
      case 'S':
        tipocond = 'S';
        vc = this.valcondS.value;
        tc = this.tabcondS;
        desc = this.descrizioneS;
        for ( const aa of this.skill) {
          if ( aa.idskill == Number(tc) ){
            mytipocond = aa.nomeskill;
          }
        }
        risp = this.quandoS;
        break;
      case 'SS':
        tipocond = 'SS';
        vc = this.valcondSS.value;
        tc = this.tabcondSS;
        desc = this.descrizioneSS;
        for ( const aa of this.subskill) {
          if ( aa.idskill == Number(tc) ){
            mytipocond = aa.nomeskill;
            mysubskill = aa.subskill;
          }
        }
        risp = this.quandoSS;
        break;
      case 'P':
        tipocond = 'P';
        vc = '1';
        tc = this.tabcondP;
        desc = this.descrizioneP;
        for ( const aa of this.poteri) {
          if ( aa.idpotere == Number(tc) ){
            mytipocond = aa.nomepotere;
          }
        }
        risp = this.quandoP;
        break;
      case 'D':
        tipocond = 'D';
        vc = this.valcondD.value;
        tc = this.tabcondD;
        desc = this.descrizioneD;
        for ( const aa of this.discipline) {
          if ( aa.iddisciplina === Number(tc) ){
            mytipocond = aa.nomedisc;
          }
        }
        risp = this.quandoD;
        break;
      case 'VT':
        tipocond = 'VT';
        vc = this.valcondVT.value;
        tc = this.tabcondVT;
        desc = this.descrizioneVT;
        for ( const aa of this.vieT) {
          if ( aa.idtaum === Number(tc) ){
            mytipocond = aa.nometaum;
          }
        }
        risp = this.quandoVT;
        break;  
      case 'VN':
        tipocond = 'VN';
        vc = this.valcondVN.value;
        tc = this.tabcondVN;
        desc = this.descrizioneVN;
        for ( const aa of this.vieN) {
          if ( aa.idnecro === Number(tc) ){
            mytipocond = aa.nomenecro;
          }
        }
        risp = this.quandoVN;
        break;              
    }

    //console.log( "prima di adminservice.addcondizione: ", tipocond, tc, vc, desc, risp, mysubskill);

    this.adminservice.addcondizione<number>(this.idoggetto, tipocond, Number(tc) , Number(vc) , desc , risp, mysubskill).subscribe(
      (data: number) => {
        const mycond = new Condizione();
        mycond.idcondizione = data;
        mycond.idoggetto = this.idoggetto;
        mycond.tipocond = mytipocond;
        mycond.tabcond = Number(tc);
        mycond.valcond = Number(vc);
        mycond.descrX = desc;
        mycond.risp = risp;

        console.log("aggiunta condizione: ", mycond);

        if ( risp == 'x') {
          mycond.risp = '';
          this.item.condizioni.push( mycond );
        } else {
          this.item.condizioni2.push( mycond );
        }
        this.cdr.markForCheck();

      }
    );


    this.tabcondA = '';
    this.tabcondS = '';
    this.tabcondSS = '';
    this.tabcondX = '';
    this.tabcondP = '';
    this.tabcondD = '';
    this.tabcondVT = '';
    this.tabcondVN = '';

    this.descrizioneA = '';
    this.descrizioneS = '';
    this.descrizioneS = '';
    this.descrizioneSS = '';
    this.descrizioneX = '';
    this.descrizioneP = '';
    this.descrizioneD = '';
    this.descrizioneVT = '';
    this.descrizioneVN = '';
    this.valcondA.setValue('');
    this.valcondS.setValue('');
    this.valcondSS.setValue('');
    this.valcondD.setValue('');
    this.valcondVT.setValue('');
    this.valcondVN.setValue('');
    this.valcondX.setValue('');

    this.subskill = [];
  }

  adddomanda(){
    this.adminservice.adddomanda(this.idoggetto, this.domanda, this.rispSi, this.rispNo).subscribe(
      () => {
        this.item.oggetto.domanda = this.domanda;
        this.item.oggetto.r1 = this.rispSi;
        this.item.oggetto.r2 = this.rispNo;
        this.item.oggetto.ifdomanda = 1;
        this.domanda = '';
        this.rispSi = '';
        this.rispNo = '';
        this.cdr.markForCheck();
      }
    );
  }

  cancelladomanda(){
    this.adminservice.cancdomanda(this.idoggetto).subscribe(
      () => {
        this.item.oggetto.domanda = '';
        this.item.oggetto.r1 = '';
        this.item.oggetto.r2 = '';
        this.item.oggetto.ifdomanda = 0;
        this.item.condizioni2.length = 0;
        this.cdr.markForCheck();
      }
    );
  }

  cancellapaired(){
    this.adminservice.cancellapaired(this.idoggetto).subscribe(
      () => {
        this.item.paired.idpaired = 0;
        this.item.paired.descpaired = '';
        this.item.paired.nomepaired = '';
        console.log("cancello paired");

        this.adminservice.getunpaired<GetUnpaired>(this.idoggetto).subscribe(
          (data: GetUnpaired) => {
            this.unpaired = data.unpaired;
            this.cdr.markForCheck();
          }
        );



      } 
    );
  }

  addpaired(){
      console.log("aggiungo paired");
      console.log("idoggetto1: " + this.idoggetto);
      console.log("idoggetto2: " + Number(this.tabpaired));
      console.log("descpaired: " + this.descrizionePaired);

      const result = this.unpaired.find(unpaired => unpaired.idoggetto == Number(this.tabpaired));

      console.log("nomepaired: " + result?.nomeoggetto);

      
      
      this.adminservice.addpaired(this.idoggetto, Number(this.tabpaired), this.descrizionePaired).subscribe(
        () => {
          this.item.paired.idpaired = Number(this.tabpaired);
          this.item.paired.descpaired = this.descrizionePaired;
          this.item.paired.nomepaired = result?.nomeoggetto ?? '';
          console.log("add paired");

          this.tabpaired = '';
          this.descrizionePaired = '';
          this.cdr.markForCheck();
        } 
      );
    
  }

  aggiornaogg(idoggetto: number){
    this.adminservice.cambiaogg(idoggetto, this.item.oggetto.nomeoggetto, this.item.oggetto.descrizione).subscribe(
      () => {
         this.nomeoggettoIniziale = this.item.oggetto.nomeoggetto;
         this.descrizioneIniziale = this.item.oggetto.descrizione;
         console.log("aggiornato oggetto");
         this.cdr.markForCheck();
      }
    );
    

  }

  oggettoModificato(): boolean {
    return this.item.oggetto.nomeoggetto !== this.nomeoggettoIniziale
      || this.item.oggetto.descrizione !== this.descrizioneIniziale;
  }
  aggiornasubskill() {
    //console.log("skill", this.skill);
    //console.log("tabcondS", this.tabcondS);
    const selectedSkill = this.skill.find(skill => skill.idskill == Number(this.tabcondS));
    //console.log("selectedSkill: ", selectedSkill);
    this.subskill = selectedSkill ? selectedSkill.subskill2 : [];  
    //console.log("subskill: ", this.subskill);
  }

  cancellaenigma(){
    this.adminservice.cancellaenigma(this.idoggetto).subscribe(
      () => {
        this.item.oggetto.enigma = '';
        this.item.oggetto.soluzione = '';
        this.item.oggetto.premio = '';
        console.log("cancello enigma");
        this.cdr.markForCheck();
      }
    );
  }

  addenigma(){
    this.adminservice.addenigma(this.idoggetto, this.enigma, this.soluzione, this.premio).subscribe(
      () => {
        this.item.oggetto.enigma = this.enigma;
        this.item.oggetto.soluzione = this.soluzione;
        this.item.oggetto.premio = this.premio;
        console.log("add enigma");
        this.enigma = '';
        this.soluzione = '';
        this.premio = '';
        this.cdr.markForCheck();
      }
    );
  }

}