import { Component, OnInit } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { TestService } from 'src/app/test.service';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-ph-generate',
  templateUrl: './ph-generate.component.html',
  styleUrls: ['./ph-generate.component.css'],
})
export class PhGenerateComponent implements OnInit {
  title = 'New Project';
  pc: string;
  pcnmb: number;
  clients: any[] = [];
  contacts: any[] = [];
  filteredContacts: any[] = [];
  client: any;
  projectName: string;
  location: string;
  clientSelected: string = '5f3a99203233c328b';
  contactSelected: string;
  dutSelected: string = '';
  description: string = '';
  ATVoltajeSelected: number = 69;
  VoltajeSelected: number;
  ICOFF: boolean = false;
  TAOFF: boolean = false;
  DPOFF: boolean = false;
  DPON: boolean = false;
  LF: boolean = false;
  MICOFF: boolean = false;
  MTAOFF: boolean = false;
  MDPOFF: boolean = false;
  MDPON: boolean = false;
  /*MT INICIO*/
  ICOFFM: boolean = false;
  TAOFFM: boolean = false;
  TAOFFMDAC: boolean = false; //new
  DPDACM: boolean = false; //new
  DPOFFM: boolean = false;
  DPONM: boolean = false;
  LFM: boolean = false;
  TD: boolean = false; //new
  MICOFFM: boolean = false;
  MTAOFFM: boolean = false;
  MTAOFFMDAC: boolean = false; //new
  MDPDACM: boolean = false; //new
  MDPOFFM: boolean = false;
  MDPONM: boolean = false;
  /*MT FIN*/
  GISTA: boolean = false;
  GISDP: boolean = false;
  AMSF6OFF: boolean = false;
  MMSF6OFF: boolean = false;
  AASF6OFF: boolean = false;
  MASF6OFF: boolean = false;
  ADSF6OFF: boolean = false;
  ADSF6ON: boolean = false;
  MDSF6OFF: boolean = false;
  MDSF6ON: boolean = false;
  AFSF6OFF: boolean = false;
  MFSF6OFF: boolean = false;
  INTAMSF6OFF: boolean = false;
  INTMMSF6OFF: boolean = false;
  INTAASF6OFF: boolean = false;
  INTMASF6OFF: boolean = false;
  INTADSF6OFF: boolean = false;
  INTMDSF6OFF: boolean = false;
  INTAFSF6OFF: boolean = false;
  INTMFSF6OFF: boolean = false;
  TRFAPAOFF: boolean = false;
  TRFMPAOFF: boolean = false;
  TRFMPAON: boolean = false;
  TRFMRAOFF: boolean = false;
  TRFMRAON: boolean = false;
  EQPMTCAL: boolean = false;
  EQPATCAL: boolean = false;
  EQPMTRTA: boolean = false;
  EQPATRTA: boolean = false;
  EQPMTMTO: boolean = false;
  EQPATMTO: boolean = false;
  EQPMTVTA: boolean = false;
  EQPATVTA: boolean = false;
  EQPMTCAP: boolean = false;
  EQPATCAP: boolean = false;
  FOPHENIX: boolean = false;
  FOHVTEST: boolean = false;
  TipoPH: string = 'aceptacion';
  data: any;

  constructor(
    protected testService: TestService,
    private spinner: NgxSpinnerService,
    private titleService: Title
  ) {
    this.titleService.setTitle('Generador de PH´S');
  }

  showSpinner() {
    this.spinner.show();
  }

  hideSpinner() {
    this.spinner.hide();
  }
  setPC(pc) {
    pc = pc + 1;
    return 'PH' + pc;
  }
  /*
  setPC(pc) {
    const str = '' + pc;
    const pad = '0000';
    const ans = pad.substring(0, pad.length - str.length) + str;
    return 'PC' + ans;
  }*/

  contactFilter() {
    this.contactSelected = undefined;
    this.filteredContacts = this.contacts.filter((contact) => {
      return contact.account_id == this.clientSelected;
    });
    this.contactSelected = this.filteredContacts[0].id;
  }

  onSubmit() {
    this.showSpinner();
    this.data = {
      pc: this.pc,
      name: this.projectName,
      location: this.location,
      description: this.description,
      account_id: this.clientSelected,
      contact_id: this.contactSelected,
      DUT: this.dutSelected,
      ATVoltajeSelected: this.ATVoltajeSelected,
      VoltajeSelected: this.VoltajeSelected,
      ICOFF: this.ICOFF ? 'CBL-AT-A-IC-OFF\n' : '',
      TAOFF: this.TAOFF ? 'CBL-AT-A-TA-OFF\n' : '',
      DPOFF: this.DPOFF ? 'CBL-AT-A-DP-OFF\n' : '',
      DPON: this.DPON ? 'CBL-AT-A-DP-ON\n' : '',
      LF: this.LF ? 'CBL-AT-A-LF-OFF\n' : '',
      MICOFF: this.MICOFF ? 'CBL-AT-M-IC-OFF\n' : '',
      MTAOFF: this.MTAOFF ? 'CBL-AT-M-TA-OFF\n' : '',
      MDPOFF: this.MDPOFF ? 'CBL-AT-M-DP-OFF\n' : '',
      MDPON: this.MDPON ? 'CBL-AT-M-DP-ON\n' : '',
      /*MT INICIO*/
      ICOFFM: this.ICOFFM ? 'CBL-MT-A-IC-OFF\n' : '',
      TAOFFM: this.TAOFFM ? 'CBL-MT-A-TA-OFF\n' : '',
      TAOFFMDAC: this.TAOFFMDAC ? 'CBL-MT-A-TA-DAC\n' : '', //new
      DPDACM: this.DPDACM ? 'CBL-MT-A-DP-DAC\n' : '', //new
      DPOFFM: this.DPOFFM ? 'CBL-MT-A-DP-OFF\n' : '',
      DPONM: this.DPONM ? 'CBL-MT-A-DP-ON\n' : '',
      LFM: this.LFM ? 'CBL-MT-A-LF-OFF\n' : '',
      TD: this.TD ? 'TD-MT\n' : '',
      MICOFFM: this.MICOFFM ? 'CBL-MT-M-IC-OFF\n' : '',
      MTAOFFM: this.MTAOFFM ? 'CBL-MT-M-TA-OFF\n' : '',
      MTAOFFMDAC: this.MTAOFFMDAC ? 'CBL-MT-M-TA-DAC\n' : '', //new
      MDPDACM: this.MDPDACM ? 'CBL-MT-M-DP-DAC\n' : '', //new
      MDPOFFM: this.MDPOFFM ? 'CBL-MT-M-DP-OFF\n' : '',
      MDPONM: this.MDPONM ? 'CBL-MT-M-DP-ON\n' : '',
      /*MT FIN*/
      GISTA: this.GISTA ? 'GIS-AT-A-TA-OFF\n' : '',
      GISDP: this.GISDP ? 'GIS-AT-A-DP-OFF\n' : '',
      AMSF6OFF: this.AMSF6OFF ? 'GIS-AT-A-MSF6-OFF\n' : '',
      MMSF6OFF: this.MMSF6OFF ? 'GIS-AT-M-MSF6-OFF\n' : '',
      AASF6OFF: this.AASF6OFF ? 'GIS-AT-A-ASF6-OFF\n' : '',
      MASF6OFF: this.MASF6OFF ? 'GIS-AT-M-ASF6-OFF\n' : '',
      ADSF6OFF: this.ADSF6OFF ? 'GIS-AT-A-DSF6-OFF\n' : '',
      ADSF6ON: this.ADSF6ON ? 'GIS-AT-A-DSF6-ON\n' : '',
      MDSF6OFF: this.MDSF6OFF ? 'GIS-AT-M-DSF6-OFF\n' : '',
      MDSF6ON: this.MDSF6ON ? 'GIS-AT-M-DSF6-ON\n' : '',
      AFSF6OFF: this.AFSF6OFF ? 'GIS-AT-A-FSF6-OFF\n' : '',
      MFSF6OFF: this.MFSF6OFF ? 'GIS-AT-M-FSF6-OFF\n' : '',
      INTAMSF6OFF: this.INTAMSF6OFF ? 'INT-AT-A-MSF6-OFF\n' : '',
      INTMMSF6OFF: this.INTMMSF6OFF ? 'INT-AT-M-MSF6-OFF\n' : '',
      INTAASF6OFF: this.INTAASF6OFF ? 'INT-AT-A-ASF6-OFF\n' : '',
      INTMASF6OFF: this.INTMASF6OFF ? 'INT-AT-M-ASF6-OFF\n' : '',
      INTADSF6OFF: this.INTADSF6OFF ? 'INT-AT-A-DSF6-OFF\n' : '',
      INTMDSF6OFF: this.INTMDSF6OFF ? 'INT-AT-M-DSF6-OFF\n' : '',
      INTAFSF6OFF: this.INTAFSF6OFF ? 'INT-AT-A-FSF6-OFF\n' : '',
      INTMFSF6OFF: this.INTMFSF6OFF ? 'INT-AT-M-FSF6-OFF\n' : '',
      TRFAPAOFF: this.TRFAPAOFF ? 'TRF-AT-A-PA-OFF\n' : '',
      TRFMPAOFF: this.TRFMPAOFF ? 'TRF-AT-M-PA-OFF\n' : '',
      TRFMPAON: this.TRFMPAON ? 'TRF-AT-M-PA-ON\n' : '',
      TRFMRAOFF: this.TRFMRAOFF ? 'TRF-AT-M-RA-OFF\n' : '',
      TRFMRAON: this.TRFMRAON ? 'TRF-AT-M-RA-ON\n' : '',
      EQPMTRTA: this.EQPMTRTA ? 'EQP-MT-S-RTA-OFF\n' : '',
      EQPATRTA: this.EQPATRTA ? 'EQP-AT-S-RTA-OFF\n' : '',
      EQPMTMTO: this.EQPMTMTO ? 'EQP-MT-S-MTO-OFF\n' : '',
      EQPATMTO: this.EQPATMTO ? 'EQP-AT-S-MTO-OFF\n' : '',
      EQPMTVTA: this.EQPMTVTA ? 'EQP-MT-S-VTA-OFF\n' : '',
      EQPATVTA: this.EQPATVTA ? 'EQP-AT-S-VTA-OFF\n' : '',
      EQPMTCAP: this.EQPMTCAP ? 'EQP-MT-S-CAP-OFF\n' : '',
      EQPATCAP: this.EQPATCAP ? 'EQP-AT-S-CAP-OFF\n' : '',
      EQPMTCAL: this.EQPMTCAL ? 'EQP-MT-S-CAL-OFF\n' : '',
      EQPATCAL: this.EQPATCAL ? 'EQP-AT-S-CAL-OFF\n' : '',
      FOPHENIX: this.FOPHENIX ? 'FOPHENIX\n' : '',
      FOHVTEST: this.FOHVTEST ? 'FOHVTEST\n' : '',
      TipoPH: this.TipoPH,
    };

    var url =
      'http://192.168.1.200:81/phpword/index.php?pc=' +
      `${this.data.pc}` +
      '&nombreproyecto=' +
      `${this.data.name}` +
      '&account_id=' +
      `${this.data.account_id}` +
      '&contact_id=' +
      `${this.data.contact_id}` +
      '&location=' +
      `${this.data.location}` +
      '&description=' +
      `${this.data.description}` +
      '&DUT=' +
      `${this.data.DUT}` +
      '&ATVoltajeSelected=' +
      `${this.data.ATVoltajeSelected}` +
      '&ICOFF=' +
      `${this.data.ICOFF}` +
      '&TAOFF=' +
      `${this.data.TAOFF}` +
      '&DPOFF=' +
      `${this.data.DPOFF}` +
      '&DPON=' +
      `${this.data.DPON}` +
      '&LF=' +
      `${this.data.LF}` +
      '&MICOFF=' +
      `${this.data.MICOFF}` +
      '&MTAOFF=' +
      `${this.data.MTAOFF}` +
      '&MDPOFF=' +
      `${this.data.MDPOFF}` +
      '&MDPON=' +
      `${this.data.MDPON}` +
      '&ICOFFM=' +
      `${this.data.ICOFFM}` +
      '&TAOFFM=' +
      `${this.data.TAOFFM}` +
      '&TAOFFMDAC=' +
      `${this.data.TAOFFMDAC}` +
      '&DPDACM=' +
      `${this.data.DPDACM}` +
      '&DPOFFM=' +
      `${this.data.DPOFFM}` +
      '&DPONM=' +
      `${this.data.DPONM}` +
      '&LFM=' +
      `${this.data.LFM}` +
      '&TD=' +
      `${this.data.TD}` +
      '&MICOFFM=' +
      `${this.data.MICOFFM}` +
      '&MTAOFFM=' +
      `${this.data.MTAOFFM}` +
      '&MTAOFFMDAC=' +
      `${this.data.MTAOFFMDAC}` +
      '&MDPDACM=' +
      `${this.data.MDPDACM}` +
      '&MDPOFFM=' +
      `${this.data.MDPOFFM}` +
      '&MDPONM=' +
      `${this.data.MDPONM}` +
      '&GISTA=' +
      `${this.data.GISTA}` +
      '&GISDP=' +
      `${this.data.GISDP}` +
      '&AMSF6OFF=' +
      `${this.data.AMSF6OFF}` +
      '&MMSF6OFF=' +
      `${this.data.MMSF6OFF}` +
      '&AASF6OFF=' +
      `${this.data.AASF6OFF}` +
      '&MASF6OFF=' +
      `${this.data.MASF6OFF}` +
      '&ADSF6OFF=' +
      `${this.data.ADSF6OFF}` +
      '&ADSF6ON=' +
      `${this.data.ADSF6ON}` +
      '&MDSF6OFF=' +
      `${this.data.MDSF6OFF}` +
      '&MDSF6ON=' +
      `${this.data.MDSF6ON}` +
      '&AFSF6OFF=' +
      `${this.data.AFSF6OFF}` +
      '&MFSF6OFF=' +
      `${this.data.MFSF6OFF}` +
      '&INTAMSF6OFF=' +
      `${this.data.INTAMSF6OFF}` +
      '&INTMMSF6OFF=' +
      `${this.data.INTMMSF6OFF}` +
      '&INTAASF6OFF=' +
      `${this.data.INTAASF6OFF}` +
      '&INTMASF6OFF=' +
      `${this.data.INTMASF6OFF}` +
      '&INTADSF6OFF=' +
      `${this.data.INTADSF6OFF}` +
      '&INTMDSF6OFF=' +
      `${this.data.INTMDSF6OFF}` +
      '&INTAFSF6OFF=' +
      `${this.data.INTAFSF6OFF}` +
      '&INTMFSF6OFF=' +
      `${this.data.INTMFSF6OFF}` +
      '&TRFAPAOFF=' +
      `${this.data.TRFAPAOFF}` +
      '&TRFMPAOFF=' +
      `${this.data.TRFMPAOFF}` +
      '&TRFMPAON=' +
      `${this.data.TRFMPAON}` +
      '&TRFMRAOFF=' +
      `${this.data.TRFMRAOFF}` +
      '&TRFMRAON=' +
      `${this.data.TRFMRAON}` +
      '&EQPMTRTA=' +
      `${this.data.EQPMTRTA}` +
      '&EQPATRTA=' +
      `${this.data.EQPATRTA}` +
      '&EQPMTMTO=' +
      `${this.data.EQPMTMTO}` +
      '&EQPATMTO=' +
      `${this.data.EQPATMTO}` +
      '&EQPMTVTA=' +
      `${this.data.EQPMTVTA}` +
      '&EQPATVTA=' +
      `${this.data.EQPATVTA}` +
      '&EQPMTCAP=' +
      `${this.data.EQPMTCAP}` +
      '&EQPATCAP=' +
      `${this.data.EQPATCAP}` +
      '&EQPMTCAL=' +
      `${this.data.EQPMTCAL}` +
      '&EQPATCAL=' +
      `${this.data.EQPATCAL}` +
      '&FOPHENIX=' +
      `${this.data.FOPHENIX}` +
      '&FOHVTEST=' +
      `${this.data.FOHVTEST}` +
      '&TipoPH=' +
      `${this.data.TipoPH}`;

    window.open(url);

    this.testService.postProyecto(this.data).subscribe(
      (data) => {
        console.log(data);
        location.reload();
      },
      (error) => {
        console.error(error);
      }
    );
  }

  ngOnInit() {
    this.spinner.show();
    setTimeout(() => {
      this.spinner.hide();
    }, 200);
    this.testService.getData().subscribe(
      (data) => {
        // Success
        this.clients = data['accounts'];
        this.contacts = data['contacts'];

        this.contactFilter();
      },
      (error) => {
        console.error(error);
      }
    ),
      this.testService.getPh().subscribe((dataph) => {
        this.pcnmb = dataph['ph'];
        this.pc = this.setPC(dataph['ph']);
      });
  }

  seeClient() {
    var URL;
    URL =
      'http://192.168.1.200:81/CRM/#Contact/view/' + `${this.contactSelected}`;
    window.open(URL);
  }
}
