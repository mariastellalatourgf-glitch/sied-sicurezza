// SIED Sicurezza - app.js
var SIED_DATA = {"impianti":[{"id":1,"tipo":"sollevamento","centrale":"CER","doc":"Carroponte \u2014 G.B.S di BIANCHINO GERARDO gru a ponte  CBCP/2T","marca":"G.B.S di BIANCHINO GERARDO","modello":"gru a ponte  CBCP/2T","matricola":"2009/2/000055/TO","ultima_verifica":"2024-07-25","scadenza":"2026-07-15","periodo":24,"vita_residua":null,"note":"","storico":[{"data":"2024-07-25","tipo":"Ultima verifica periodica","anno":2024}]},{"id":2,"tipo":"sollevamento","centrale":"GER","doc":"Carroponte \u2014 G.B.S di BIANCHINO GERARDO gru a ponte CBCP","marca":"G.B.S di BIANCHINO GERARDO","modello":"gru a ponte CBCP","matricola":"2006/2/000031/TO","ultima_verifica":"2024-07-25","scadenza":"2026-07-15","periodo":24,"vita_residua":null,"note":"","storico":[{"data":"2024-07-25","tipo":"Ultima verifica periodica","anno":2024}]},{"id":3,"tipo":"sollevamento","centrale":"MEA","doc":"Carroponte \u2014 G.B.S di BIANCHINO GERARDO gru a ponte CBCP","marca":"G.B.S di BIANCHINO GERARDO","modello":"gru a ponte CBCP","matricola":"2010/2/00683/TO","ultima_verifica":"2025-07-01","scadenza":"2027-06-21","periodo":24,"vita_residua":null,"note":"","storico":[{"data":"2025-07-01","tipo":"Ultima verifica periodica","anno":2025}]},{"id":4,"tipo":"sollevamento","centrale":"VEN","doc":"Carroponte \u2014 G.B.S di BIANCHINO GERARDO gru a ponte  CBCP/2T","marca":"G.B.S di BIANCHINO GERARDO","modello":"gru a ponte  CBCP/2T","matricola":"2006/2/000334/CN","ultima_verifica":"2024-10-28","scadenza":"2026-10-18","periodo":24,"vita_residua":null,"note":"","storico":[{"data":"2024-10-28","tipo":"Ultima verifica periodica","anno":2024}]},{"id":5,"tipo":"sollevamento","centrale":"MOR","doc":"Carroponte \u2014 G.B.S di BIANCHINO GERARDO gru a ponte  CBCP/2T","marca":"G.B.S di BIANCHINO GERARDO","modello":"gru a ponte  CBCP/2T","matricola":"2009/2/00056/NO","ultima_verifica":"2024-07-23","scadenza":"2026-07-13","periodo":24,"vita_residua":null,"note":"","storico":[{"data":"2024-07-23","tipo":"Ultima verifica periodica","anno":2024}]},{"id":6,"tipo":"sollevamento","centrale":"GIA","doc":"Carroponte \u2014 G.B.S di BIANCHINO GERARDO gru a ponte  CBCP","marca":"G.B.S di BIANCHINO GERARDO","modello":"gru a ponte  CBCP","matricola":"2008/2/00055/NO","ultima_verifica":"2024-07-23","scadenza":"2026-07-13","periodo":24,"vita_residua":null,"note":"","storico":[{"data":"2024-07-23","tipo":"Ultima verifica periodica","anno":2024}]},{"id":7,"tipo":"sollevamento","centrale":"ISO","doc":"Carroponte \u2014 G.B.S di BIANCHINO GERARDO gru a ponte  CBCP","marca":"G.B.S di BIANCHINO GERARDO","modello":"gru a ponte  CBCP","matricola":"2009/2/00014/NO","ultima_verifica":"2024-07-23","scadenza":"2026-07-13","periodo":24,"vita_residua":null,"note":"","storico":[{"data":"2024-07-23","tipo":"Ultima verifica periodica","anno":2024}]},{"id":8,"tipo":"sollevamento","centrale":"A_CALCINERE","doc":"Carroponte \u2014 PARACCHI gru a ponte","marca":"PARACCHI","modello":"gru a ponte","matricola":"A0/200060/98","ultima_verifica":"2024-12-02","scadenza":"2026-11-22","periodo":24,"vita_residua":null,"note":"","storico":[{"data":"2024-12-02","tipo":"Ultima verifica periodica","anno":2024}]},{"id":9,"tipo":"sollevamento","centrale":"A_CALCINERE","doc":"Carroponte \u2014 ELEPHANT GPLAU 500","marca":"ELEPHANT","modello":"GPLAU 500","matricola":"2016/2000035/AO","ultima_verifica":"2025-09-29","scadenza":"2027-09-19","periodo":24,"vita_residua":null,"note":"","storico":[{"data":"2025-09-29","tipo":"Ultima verifica periodica","anno":2025}]},{"id":10,"tipo":"sollevamento","centrale":"DON","doc":"Carroponte \u2014 BORGHI gru a portale","marca":"BORGHI","modello":"gru a portale","matricola":"87/155/AO","ultima_verifica":"2025-12-01","scadenza":"2027-11-21","periodo":24,"vita_residua":null,"note":"","storico":[{"data":"2025-12-01","tipo":"Ultima verifica periodica","anno":2025}]},{"id":11,"tipo":"sollevamento","centrale":"OLI","doc":"Carroponte \u2014 OMIS GSB 16/2","marca":"OMIS","modello":"GSB 16/2","matricola":"2006/2/0034/VI","ultima_verifica":"2024-10-22","scadenza":"2026-10-12","periodo":24,"vita_residua":null,"note":"","storico":[{"data":"2024-10-22","tipo":"Ultima verifica periodica","anno":2024}]},{"id":12,"tipo":"sollevamento","centrale":"PDG","doc":"Carroponte \u2014 OMIS gru a ponte GSM 8","marca":"OMIS","modello":"gru a ponte GSM 8","matricola":"TV/200326/06","ultima_verifica":"2024-03-26","scadenza":"2026-03-16","periodo":24,"vita_residua":null,"note":"","storico":[{"data":"2024-03-26","tipo":"Ultima verifica periodica","anno":2024}]},{"id":13,"tipo":"sollevamento","centrale":"SIL","doc":"Carroponte \u2014 OMIS gru a ponte \nGSB 30/5","marca":"OMIS","modello":"gru a ponte \nGSB 30/5","matricola":"TV/200060/06","ultima_verifica":"2024-03-26","scadenza":"2026-03-16","periodo":24,"vita_residua":null,"note":"","storico":[{"data":"2024-03-26","tipo":"Ultima verifica periodica","anno":2024}]},{"id":14,"tipo":"sollevamento","centrale":"MAGNAN","doc":"Carroponte \u2014 OMIS gru a ponte","marca":"OMIS","modello":"gru a ponte","matricola":"UD/200321/06","ultima_verifica":"2024-10-18","scadenza":"2026-10-08","periodo":24,"vita_residua":null,"note":"","storico":[{"data":"2024-10-18","tipo":"Ultima verifica periodica","anno":2024}]},{"id":15,"tipo":"sollevamento","centrale":"S. ANT","doc":"Carroponte \u2014  gru con paranco manuale","marca":"","modello":"gru con paranco manuale","matricola":"-","ultima_verifica":null,"scadenza":null,"periodo":24,"vita_residua":null,"note":"","storico":[]},{"id":16,"tipo":"sollevamento","centrale":"AISONE","doc":"Carroponte \u2014 S.I.F srl gru a ponte serie GBC","marca":"S.I.F srl","modello":"gru a ponte serie GBC","matricola":"04/200135/CN","ultima_verifica":"2025-03-13","scadenza":"2027-03-03","periodo":24,"vita_residua":null,"note":"","storico":[{"data":"2025-03-13","tipo":"Ultima verifica periodica","anno":2025}]},{"id":17,"tipo":"sollevamento","centrale":"PRALI","doc":"Carroponte \u2014 G.B.S di BIANCHINO GERARDO gru a ponte CBCP - 2T","marca":"G.B.S di BIANCHINO GERARDO","modello":"gru a ponte CBCP - 2T","matricola":"2014/2/00535/CN","ultima_verifica":"2023-07-06","scadenza":"2026-07-05","periodo":36,"vita_residua":null,"note":"","storico":[{"data":"2023-07-06","tipo":"Ultima verifica periodica","anno":2023}]},{"id":18,"tipo":"messa_terra","centrale":"CER","doc":"Messa a terra \u2014 centrale","impianto":"centrale","ipod":"IT001E00221435","ente":"MCJ","ultima_verifica":"2024-11-30","scadenza":null,"periodo":24,"note":"IPOD: IT001E00221435","storico":[{"data":"2024-11-30","tipo":"Ultima verifica","anno":2024}]},{"id":19,"tipo":"messa_terra","centrale":"CER","doc":"Messa a terra \u2014 opera di presa","impianto":"opera di presa","ipod":"","ente":"MCJ","ultima_verifica":"2022-07-22","scadenza":null,"periodo":24,"note":"","storico":[{"data":"2022-07-22","tipo":"Ultima verifica","anno":2022}]},{"id":20,"tipo":"messa_terra","centrale":"GER","doc":"Messa a terra \u2014 centrale","impianto":"centrale","ipod":"IT001E00248139","ente":"MCJ","ultima_verifica":"2021-12-02","scadenza":null,"periodo":24,"note":"IPOD: IT001E00248139","storico":[{"data":"2021-12-02","tipo":"Ultima verifica","anno":2021}]},{"id":21,"tipo":"messa_terra","centrale":"GER","doc":"Messa a terra \u2014 opera di presa Funghera","impianto":"opera di presa Funghera","ipod":"","ente":"MCJ","ultima_verifica":"2021-12-02","scadenza":null,"periodo":24,"note":"","storico":[{"data":"2021-12-02","tipo":"Ultima verifica","anno":2021}]},{"id":22,"tipo":"messa_terra","centrale":"GER","doc":"Messa a terra \u2014 galleria - Funghera","impianto":"galleria - Funghera","ipod":"","ente":"MCJ","ultima_verifica":"2021-12-02","scadenza":null,"periodo":24,"note":"","storico":[{"data":"2021-12-02","tipo":"Ultima verifica","anno":2021}]},{"id":23,"tipo":"messa_terra","centrale":"MEA","doc":"Messa a terra \u2014 centrale","impianto":"centrale","ipod":"IT001E02191364","ente":"MCJ","ultima_verifica":"2024-10-30","scadenza":null,"periodo":24,"note":"IPOD: IT001E02191364","storico":[{"data":"2024-10-30","tipo":"Ultima verifica","anno":2024}]},{"id":24,"tipo":"messa_terra","centrale":"VEN","doc":"Messa a terra \u2014 centrale","impianto":"centrale","ipod":"IT001E00218094","ente":"MCJ","ultima_verifica":"2024-10-16","scadenza":null,"periodo":24,"note":"IPOD: IT001E00218094","storico":[{"data":"2024-10-16","tipo":"Ultima verifica","anno":2024}]},{"id":25,"tipo":"messa_terra","centrale":"MOR","doc":"Messa a terra \u2014 centrale","impianto":"centrale","ipod":"IT001E00218046","ente":"MCJ","ultima_verifica":"2021-12-13","scadenza":null,"periodo":24,"note":"IPOD: IT001E00218046","storico":[{"data":"2021-12-13","tipo":"Ultima verifica","anno":2021}]},{"id":26,"tipo":"messa_terra","centrale":"GIA","doc":"Messa a terra \u2014 centrale","impianto":"centrale","ipod":"IT001E02229483","ente":"MCJ","ultima_verifica":"2021-12-13","scadenza":null,"periodo":24,"note":"IPOD: IT001E02229483","storico":[{"data":"2021-12-13","tipo":"Ultima verifica","anno":2021}]},{"id":27,"tipo":"messa_terra","centrale":"ISO","doc":"Messa a terra \u2014 centrale","impianto":"centrale","ipod":"","ente":"MCJ","ultima_verifica":"2021-12-13","scadenza":null,"periodo":24,"note":"","storico":[{"data":"2021-12-13","tipo":"Ultima verifica","anno":2021}]},{"id":28,"tipo":"messa_terra","centrale":"A_CALCINERE","doc":"Messa a terra \u2014 opera di presa Diga Dora","impianto":"opera di presa Diga Dora","ipod":"","ente":"MCJ","ultima_verifica":"2021-12-14","scadenza":null,"periodo":24,"note":"","storico":[{"data":"2021-12-14","tipo":"Ultima verifica","anno":2021}]},{"id":29,"tipo":"messa_terra","centrale":"A_CALCINERE","doc":"Messa a terra \u2014 Presidio Diga Dora","impianto":"Presidio Diga Dora","ipod":"","ente":"MCJ","ultima_verifica":"2021-12-14","scadenza":null,"periodo":24,"note":"","storico":[{"data":"2021-12-14","tipo":"Ultima verifica","anno":2021}]},{"id":30,"tipo":"messa_terra","centrale":"A_CALCINERE","doc":"Messa a terra \u2014 centrale","impianto":"centrale","ipod":"","ente":"MCJ","ultima_verifica":"2024-11-14","scadenza":null,"periodo":24,"note":"","storico":[{"data":"2024-11-14","tipo":"Ultima verifica","anno":2024}]},{"id":31,"tipo":"messa_terra","centrale":"DON","doc":"Messa a terra \u2014 Centrale","impianto":"Centrale","ipod":"","ente":"MCJ","ultima_verifica":"2022-04-19","scadenza":null,"periodo":24,"note":"","storico":[{"data":"2022-04-19","tipo":"Ultima verifica","anno":2022}]},{"id":32,"tipo":"messa_terra","centrale":"DON","doc":"Messa a terra \u2014 Centrale cabina MT","impianto":"Centrale cabina MT","ipod":"","ente":"MCJ","ultima_verifica":"2022-04-19","scadenza":null,"periodo":24,"note":"","storico":[{"data":"2022-04-19","tipo":"Ultima verifica","anno":2022}]},{"id":33,"tipo":"messa_terra","centrale":"DON","doc":"Messa a terra \u2014 Opera di presa","impianto":"Opera di presa","ipod":"","ente":"MCJ","ultima_verifica":"2022-04-19","scadenza":null,"periodo":24,"note":"","storico":[{"data":"2022-04-19","tipo":"Ultima verifica","anno":2022}]},{"id":34,"tipo":"messa_terra","centrale":"OLI","doc":"Messa a terra \u2014 Opera di presa","impianto":"Opera di presa","ipod":"","ente":"MCJ","ultima_verifica":"2021-11-25","scadenza":null,"periodo":24,"note":"","storico":[{"data":"2021-11-25","tipo":"Ultima verifica","anno":2021}]},{"id":35,"tipo":"messa_terra","centrale":"OLI","doc":"Messa a terra \u2014 Centrale","impianto":"Centrale","ipod":"IT001E00215632","ente":"MCJ","ultima_verifica":"2021-11-25","scadenza":null,"periodo":24,"note":"IPOD: IT001E00215632","storico":[{"data":"2021-11-25","tipo":"Ultima verifica","anno":2021}]},{"id":36,"tipo":"messa_terra","centrale":"PDG","doc":"Messa a terra \u2014 Centrale","impianto":"Centrale","ipod":"IT001E34123978","ente":"MCJ","ultima_verifica":"2021-11-24","scadenza":null,"periodo":24,"note":"IPOD: IT001E34123978","storico":[{"data":"2021-11-24","tipo":"Ultima verifica","anno":2021}]},{"id":37,"tipo":"messa_terra","centrale":"SIL","doc":"Messa a terra \u2014 Centrale","impianto":"Centrale","ipod":"IT001E34181107","ente":"MCJ","ultima_verifica":"2021-11-24","scadenza":null,"periodo":24,"note":"IPOD: IT001E34181107","storico":[{"data":"2021-11-24","tipo":"Ultima verifica","anno":2021}]},{"id":38,"tipo":"messa_terra","centrale":"MAGNAN","doc":"Messa a terra \u2014 Centrale","impianto":"Centrale","ipod":"","ente":"MCJ","ultima_verifica":"2021-11-23","scadenza":null,"periodo":24,"note":"","storico":[{"data":"2021-11-23","tipo":"Ultima verifica","anno":2021}]},{"id":39,"tipo":"messa_terra","centrale":"MAGNAN","doc":"Messa a terra \u2014 Vasca di Calma","impianto":"Vasca di Calma","ipod":"","ente":"MCJ","ultima_verifica":"2021-11-23","scadenza":null,"periodo":24,"note":"","storico":[{"data":"2021-11-23","tipo":"Ultima verifica","anno":2021}]},{"id":40,"tipo":"messa_terra","centrale":"MAGNAN","doc":"Messa a terra \u2014 Controllo paratoie Rio Gramulins","impianto":"Controllo paratoie Rio Gramulins","ipod":"","ente":"MCJ","ultima_verifica":"2021-11-23","scadenza":null,"periodo":24,"note":"","storico":[{"data":"2021-11-23","tipo":"Ultima verifica","anno":2021}]},{"id":41,"tipo":"messa_terra","centrale":"MAGNAN","doc":"Messa a terra \u2014 Opera di Presa Ponte Coperto","impianto":"Opera di Presa Ponte Coperto","ipod":"","ente":"MCJ","ultima_verifica":"2021-11-23","scadenza":null,"periodo":24,"note":"","storico":[{"data":"2021-11-23","tipo":"Ultima verifica","anno":2021}]},{"id":42,"tipo":"messa_terra","centrale":"MAGNAN","doc":"Messa a terra \u2014 Cabina di consegna Ovaro","impianto":"Cabina di consegna Ovaro","ipod":"IT001E33640592","ente":"MCJ","ultima_verifica":"2021-11-23","scadenza":null,"periodo":24,"note":"IPOD: IT001E33640592","storico":[{"data":"2021-11-23","tipo":"Ultima verifica","anno":2021}]},{"id":43,"tipo":"messa_terra","centrale":"S. ANT","doc":"Messa a terra \u2014 Opera di Presa","impianto":"Opera di Presa","ipod":"","ente":"MCJ","ultima_verifica":"2021-11-21","scadenza":null,"periodo":24,"note":"","storico":[{"data":"2021-11-21","tipo":"Ultima verifica","anno":2021}]},{"id":44,"tipo":"messa_terra","centrale":"S.ANTO","doc":"Messa a terra \u2014 Vasca di Calma","impianto":"Vasca di Calma","ipod":"","ente":"MCJ","ultima_verifica":"2021-11-21","scadenza":null,"periodo":24,"note":"","storico":[{"data":"2021-11-21","tipo":"Ultima verifica","anno":2021}]},{"id":45,"tipo":"messa_terra","centrale":"S.ANTO","doc":"Messa a terra \u2014 Centrale","impianto":"Centrale","ipod":"","ente":"MCJ","ultima_verifica":"2021-11-21","scadenza":null,"periodo":24,"note":"","storico":[{"data":"2021-11-21","tipo":"Ultima verifica","anno":2021}]},{"id":46,"tipo":"messa_terra","centrale":"AISONE","doc":"Messa a terra \u2014 Centrale","impianto":"Centrale","ipod":"IT001E00221121","ente":"MCJ","ultima_verifica":"2024-10-17","scadenza":null,"periodo":24,"note":"IPOD: IT001E00221121","storico":[{"data":"2024-10-17","tipo":"Ultima verifica","anno":2024}]},{"id":47,"tipo":"messa_terra","centrale":"PRALI","doc":"Messa a terra \u2014 Centrale","impianto":"Centrale","ipod":"","ente":"VENETA INGINEERING","ultima_verifica":"2024-01-03","scadenza":null,"periodo":24,"note":"","storico":[{"data":"2024-01-03","tipo":"Ultima verifica","anno":2024}]},{"id":48,"tipo":"ped","centrale":"A_CALCINERE","doc":"PED \u2014 Recipiente a gas","apparecchio":"Recipiente a gas","matricola":"2019/7/50000/AO","messa_servizio":null,"scadenza":"2028-07-21","periodo":36,"scad_funzionamento":null,"scad_integrita":"2028-07-21","note":"","storico":[]},{"id":49,"tipo":"ped","centrale":"A_CALCINERE","doc":"PED \u2014 Recipiente a gas","apparecchio":"Recipiente a gas","matricola":"2019/7/50001/AO","messa_servizio":null,"scadenza":"2028-07-21","periodo":36,"scad_funzionamento":null,"scad_integrita":"2028-07-21","note":"","storico":[]},{"id":50,"tipo":"ped","centrale":"A_CALCINERE","doc":"PED \u2014 Recipiente a gas","apparecchio":"Recipiente a gas","matricola":"2019/7/50002/AO","messa_servizio":null,"scadenza":"2028-07-21","periodo":36,"scad_funzionamento":null,"scad_integrita":"2028-07-21","note":"","storico":[]},{"id":51,"tipo":"ped","centrale":"A_CALCINERE","doc":"PED \u2014 Recipiente a gas","apparecchio":"Recipiente a gas","matricola":"2019/7/50003/AO","messa_servizio":null,"scadenza":"2028-07-21","periodo":36,"scad_funzionamento":null,"scad_integrita":"2028-07-21","note":"","storico":[]},{"id":52,"tipo":"ped","centrale":"A_CALCINERE","doc":"PED \u2014 Recipiente a gas","apparecchio":"Recipiente a gas","matricola":"2019/7/50004/AO","messa_servizio":null,"scadenza":"2028-07-21","periodo":36,"scad_funzionamento":null,"scad_integrita":"2028-07-21","note":"","storico":[]},{"id":53,"tipo":"ped","centrale":"A_CALCINERE","doc":"PED \u2014 Recipiente a gas","apparecchio":"Recipiente a gas","matricola":"2019/7/50005/AO","messa_servizio":null,"scadenza":"2028-07-21","periodo":36,"scad_funzionamento":null,"scad_integrita":"2028-07-21","note":"","storico":[]},{"id":54,"tipo":"cpi","centrale":"A_CALCINERE","doc":"CPI/SCIA \u2014 Paesana (CN)","impianto":"Paesana (CN)","pratica":"2019-12-16 00:00:00","scadenza":"2024-12-16","periodo":60,"note":"N. pratica: 2019-12-16 00:00:00","storico":[]},{"id":55,"tipo":"cpi","centrale":"A_CALCINERE","doc":"CPI/SCIA \u2014 CALCINERE","impianto":"CALCINERE","pratica":"2023-05-26 00:00:00","scadenza":"2028-05-26","periodo":60,"note":"N. pratica: 2023-05-26 00:00:00","storico":[]},{"id":56,"tipo":"cpi","centrale":"VEN","doc":"CPI/SCIA \u2014 Centrale","impianto":"Centrale","pratica":"Pratica 53356","scadenza":"2027-09-05","periodo":60,"note":"N. pratica: Pratica 53356","storico":[{"data":"2022-09-05","tipo":"Prima presentazione SCIA","anno":2022}]},{"id":57,"tipo":"cpi","centrale":"CER","doc":"CPI/SCIA \u2014 Centrale","impianto":"Centrale","pratica":"Pratica 75630","scadenza":"2028-05-26","periodo":60,"note":"N. pratica: Pratica 75630","storico":[]},{"id":58,"tipo":"cpi","centrale":"MEA","doc":"CPI/SCIA \u2014 Centrale","impianto":"Centrale","pratica":"Pratica 77592","scadenza":"2027-08-23","periodo":60,"note":"N. pratica: Pratica 77592","storico":[]},{"id":59,"tipo":"cpi","centrale":"VERT (","doc":"CPI/SCIA \u2014 Centrale","impianto":"Centrale","pratica":"Pratica 15260","scadenza":"2028-06-16","periodo":60,"note":"N. pratica: Pratica 15260","storico":[{"data":"2023-06-16","tipo":"Prima presentazione SCIA","anno":2023}]},{"id":60,"tipo":"cpi","centrale":"AISONE","doc":"CPI/SCIA \u2014 Centrale","impianto":"Centrale","pratica":"Pratica 54454","scadenza":"2025-07-10","periodo":60,"note":"N. pratica: Pratica 54454","storico":[{"data":"2020-07-10","tipo":"Prima presentazione SCIA","anno":2020}]}],"formazione":[{"nome":"DRO' Ilario","centrale":"CER","qualifica":"Impiegato","sorveglianza_sanitaria":null,"formazione":[{"tipo":"Formazione Specifica","scadenza":"2023-06-11","periodo":60,"storico":[{"data":"2013-06-04","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2018-06-12","tipo":"2\u00b0 aggiornamento","anno":2018}]},{"tipo":"Preposti","scadenza":"2026-09-30","periodo":24,"storico":[{"data":"2016-06-30","tipo":"1\u00b0 aggiornamento","anno":2016},{"data":"2021-10-01","tipo":"2\u00b0 aggiornamento","anno":2021}]},{"tipo":"Antincendio","scadenza":"2025-11-30","periodo":36,"storico":[{"data":"2016-07-01","tipo":"1\u00b0 aggiornamento","anno":2016},{"data":"2022-12-01","tipo":"2\u00b0 aggiornamento","anno":2022}]},{"tipo":"Primo Soccorso","scadenza":"2022-09-22","periodo":36,"storico":[{"data":"2013-07-09","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2019-09-23","tipo":"2\u00b0 aggiornamento","anno":2019}]},{"tipo":"PAV/PES","scadenza":"2026-10-31","periodo":60,"storico":[{"data":"2014-07-16","tipo":"1\u00b0 aggiornamento","anno":2014},{"data":"2022-11-01","tipo":"2\u00b0 aggiornamento","anno":2022}]},{"tipo":"Spazi Confinati","scadenza":"2026-10-31","periodo":60,"storico":[{"data":"2016-11-02","tipo":"1\u00b0 aggiornamento","anno":2016},{"data":"2021-11-01","tipo":"2\u00b0 aggiornamento","anno":2021}]},{"tipo":"DPI Isolanti","scadenza":"2026-05-31","periodo":60,"storico":[{"data":"2016-01-21","tipo":"1\u00b0 aggiornamento","anno":2016},{"data":"2021-06-01","tipo":"2\u00b0 aggiornamento","anno":2021}]},{"tipo":"Formazione 231","scadenza":"2028-03-29","periodo":60,"storico":[{"data":"2018-04-01","tipo":"1\u00b0 aggiornamento","anno":2018},{"data":"2023-03-31","tipo":"2\u00b0 aggiornamento","anno":2023}]}]},{"nome":"BERTOLDO Italo","centrale":"CER","qualifica":"Operaio","sorveglianza_sanitaria":null,"formazione":[{"tipo":"Formazione Specifica","scadenza":"2029-03-13","periodo":60,"storico":[{"data":"2013-06-04","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2024-03-14","tipo":"2\u00b0 aggiornamento","anno":2024}]},{"tipo":"Antincendio","scadenza":"2024-06-29","periodo":36,"storico":[{"data":"2016-07-01","tipo":"1\u00b0 aggiornamento","anno":2016},{"data":"2019-07-01","tipo":"2\u00b0 aggiornamento","anno":2019}]},{"tipo":"Primo Soccorso","scadenza":"2022-09-22","periodo":36,"storico":[{"data":"2013-07-09","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2019-09-23","tipo":"2\u00b0 aggiornamento","anno":2019}]},{"tipo":"PAV/PES","scadenza":"2021-11-30","periodo":60,"storico":[{"data":"2014-07-16","tipo":"1\u00b0 aggiornamento","anno":2014},{"data":"2017-12-01","tipo":"2\u00b0 aggiornamento","anno":2017}]},{"tipo":"DPI Isolanti","scadenza":"2026-05-31","periodo":60,"storico":[{"data":"2016-01-21","tipo":"1\u00b0 aggiornamento","anno":2016}]},{"tipo":"Formazione 231","scadenza":"2028-03-29","periodo":60,"storico":[{"data":"2018-04-01","tipo":"1\u00b0 aggiornamento","anno":2018},{"data":"2023-03-31","tipo":"2\u00b0 aggiornamento","anno":2023}]},{"tipo":"Utilizzo Carroponte","scadenza":"2026-10-27","periodo":60,"storico":[{"data":"2021-10-28","tipo":"2\u00b0 aggiornamento","anno":2021}]}]},{"nome":"RICHIONE Enrico","centrale":"CER","qualifica":"Operaio","sorveglianza_sanitaria":null,"formazione":[{"tipo":"Formazione Specifica","scadenza":"2023-06-11","periodo":60,"storico":[{"data":"2013-06-04","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2018-06-12","tipo":"2\u00b0 aggiornamento","anno":2018}]},{"tipo":"Preposti","scadenza":"2023-10-01","periodo":24,"storico":[{"data":"2016-06-30","tipo":"1\u00b0 aggiornamento","anno":2016},{"data":"2021-10-01","tipo":"2\u00b0 aggiornamento","anno":2021}]},{"tipo":"Antincendio","scadenza":"2022-06-30","periodo":36,"storico":[{"data":"2016-07-01","tipo":"1\u00b0 aggiornamento","anno":2016},{"data":"2019-07-01","tipo":"2\u00b0 aggiornamento","anno":2019}]},{"tipo":"Primo Soccorso","scadenza":"2022-09-22","periodo":36,"storico":[{"data":"2013-07-09","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2019-09-23","tipo":"2\u00b0 aggiornamento","anno":2019}]},{"tipo":"PAV/PES","scadenza":"2021-11-30","periodo":60,"storico":[{"data":"2014-07-16","tipo":"1\u00b0 aggiornamento","anno":2014},{"data":"2017-12-01","tipo":"2\u00b0 aggiornamento","anno":2017}]},{"tipo":"Spazi Confinati","scadenza":"2026-10-31","periodo":60,"storico":[{"data":"2016-11-02","tipo":"1\u00b0 aggiornamento","anno":2016},{"data":"2021-11-01","tipo":"2\u00b0 aggiornamento","anno":2021}]},{"tipo":"DPI Isolanti","scadenza":"2026-05-31","periodo":60,"storico":[{"data":"2016-01-21","tipo":"1\u00b0 aggiornamento","anno":2016},{"data":"2021-06-01","tipo":"2\u00b0 aggiornamento","anno":2021}]},{"tipo":"Formazione 231","scadenza":"2028-03-29","periodo":60,"storico":[{"data":"2018-04-01","tipo":"1\u00b0 aggiornamento","anno":2018},{"data":"2023-03-31","tipo":"2\u00b0 aggiornamento","anno":2023}]},{"tipo":"Abilitazione Drone","scadenza":"2028-10-22","periodo":null,"storico":[{"data":"2023-10-24","tipo":"Formazione","anno":2023}]}]},{"nome":"GIANOTTI Ignazio","centrale":"CER","qualifica":"Operaio","sorveglianza_sanitaria":{"data_visita":"2025-07-23","scadenza":"2026-07-23","periodo":12,"note":"no lav in quota - no spazi conf -  obbligo DPI OTO","storico":[{"data":"2025-07-23","tipo":"Ultima visita medica","anno":2025}]},"formazione":[{"tipo":"Formazione Specifica","scadenza":"2029-03-13","periodo":60,"storico":[{"data":"2013-06-04","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2024-03-14","tipo":"2\u00b0 aggiornamento","anno":2024}]},{"tipo":"Preposti","scadenza":null,"periodo":24,"storico":[{"data":"2025-04-24","tipo":"1\u00b0 aggiornamento","anno":2025},{"data":"2027-04-24","tipo":"2\u00b0 aggiornamento","anno":2027}]},{"tipo":"Antincendio","scadenza":"2022-06-30","periodo":36,"storico":[{"data":"2016-07-01","tipo":"1\u00b0 aggiornamento","anno":2016},{"data":"2019-07-01","tipo":"2\u00b0 aggiornamento","anno":2019}]},{"tipo":"Primo Soccorso","scadenza":"2022-09-22","periodo":36,"storico":[{"data":"2013-07-09","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2019-09-23","tipo":"2\u00b0 aggiornamento","anno":2019}]},{"tipo":"PAV/PES","scadenza":"2021-11-30","periodo":60,"storico":[{"data":"2014-07-16","tipo":"1\u00b0 aggiornamento","anno":2014},{"data":"2017-12-01","tipo":"2\u00b0 aggiornamento","anno":2017}]},{"tipo":"DPI Isolanti","scadenza":"2026-05-31","periodo":60,"storico":[{"data":"2016-01-21","tipo":"1\u00b0 aggiornamento","anno":2016},{"data":"2021-06-01","tipo":"2\u00b0 aggiornamento","anno":2021}]},{"tipo":"Formazione 231","scadenza":"2028-03-29","periodo":60,"storico":[{"data":"2018-04-01","tipo":"1\u00b0 aggiornamento","anno":2018},{"data":"2023-03-31","tipo":"2\u00b0 aggiornamento","anno":2023}]},{"tipo":"Utilizzo Carroponte","scadenza":"2026-05-01","periodo":60,"storico":[{"data":"2021-10-28","tipo":"2\u00b0 aggiornamento","anno":2021}]}]},{"nome":"LOSA Simone","centrale":"GIA","qualifica":"Impiegato Tecnico","sorveglianza_sanitaria":{"data_visita":"2025-07-23","scadenza":"2026-07-23","periodo":12,"note":"utilizzo DPI OTO","storico":[{"data":"2025-07-23","tipo":"Ultima visita medica","anno":2025}]},"formazione":[{"tipo":"Formazione Specifica","scadenza":"2028-10-17","periodo":60,"storico":[{"data":"2013-06-04","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2023-10-19","tipo":"2\u00b0 aggiornamento","anno":2023}]},{"tipo":"Preposti","scadenza":"2026-05-29","periodo":24,"storico":[{"data":"2020-12-11","tipo":"1\u00b0 aggiornamento","anno":2020},{"data":"2024-05-29","tipo":"2\u00b0 aggiornamento","anno":2024}]},{"tipo":"Antincendio","scadenza":"2027-11-30","periodo":36,"storico":[{"data":"2019-09-25","tipo":"1\u00b0 aggiornamento","anno":2019},{"data":"2022-12-01","tipo":"2\u00b0 aggiornamento","anno":2022}]},{"tipo":"Primo Soccorso","scadenza":null,"periodo":36,"storico":[{"data":"2023-03-25","tipo":"1\u00b0 aggiornamento","anno":2023},{"data":"2026-03-24","tipo":"2\u00b0 aggiornamento","anno":2026}]},{"tipo":"PAV/PES","scadenza":"2026-10-31","periodo":60,"storico":[{"data":"2019-09-30","tipo":"1\u00b0 aggiornamento","anno":2019},{"data":"2022-11-01","tipo":"2\u00b0 aggiornamento","anno":2022}]},{"tipo":"Spazi Confinati","scadenza":"2029-09-30","periodo":60,"storico":[{"data":"2020-09-18","tipo":"1\u00b0 aggiornamento","anno":2020},{"data":"2024-10-01","tipo":"2\u00b0 aggiornamento","anno":2024}]},{"tipo":"DPI Isolanti","scadenza":"2026-05-31","periodo":60,"storico":[{"data":"2019-12-01","tipo":"1\u00b0 aggiornamento","anno":2019},{"data":"2021-06-01","tipo":"2\u00b0 aggiornamento","anno":2021}]},{"tipo":"Formazione 231","scadenza":"2029-06-28","periodo":60,"storico":[{"data":"2019-07-01","tipo":"1\u00b0 aggiornamento","anno":2019},{"data":"2024-06-29","tipo":"2\u00b0 aggiornamento","anno":2024}]},{"tipo":"Utilizzo Carroponte","scadenza":"2026-05-01","periodo":60,"storico":[{"data":"2022-10-10","tipo":"2\u00b0 aggiornamento","anno":2022}]}]},{"nome":"AVEROLDI Enrico","centrale":"DON","qualifica":"Impiegato","sorveglianza_sanitaria":null,"formazione":[{"tipo":"Formazione Specifica","scadenza":"2023-06-11","periodo":60,"storico":[{"data":"2013-05-08","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2018-06-12","tipo":"2\u00b0 aggiornamento","anno":2018}]},{"tipo":"Preposti","scadenza":"2023-08-11","periodo":24,"storico":[{"data":"2013-09-01","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2021-08-11","tipo":"2\u00b0 aggiornamento","anno":2021}]},{"tipo":"Antincendio","scadenza":"2025-11-30","periodo":36,"storico":[{"data":"2017-06-01","tipo":"1\u00b0 aggiornamento","anno":2017},{"data":"2022-12-01","tipo":"2\u00b0 aggiornamento","anno":2022}]},{"tipo":"Primo Soccorso","scadenza":"2022-09-23","periodo":36,"storico":[{"data":"2013-06-13","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2019-09-24","tipo":"2\u00b0 aggiornamento","anno":2019}]},{"tipo":"PAV/PES","scadenza":"2026-10-31","periodo":60,"storico":[{"data":"2014-11-01","tipo":"1\u00b0 aggiornamento","anno":2014},{"data":"2022-11-01","tipo":"2\u00b0 aggiornamento","anno":2022}]},{"tipo":"Spazi Confinati","scadenza":"2026-10-31","periodo":60,"storico":[{"data":"2016-11-02","tipo":"1\u00b0 aggiornamento","anno":2016},{"data":"2021-11-01","tipo":"2\u00b0 aggiornamento","anno":2021}]},{"tipo":"DPI Isolanti","scadenza":"2026-05-31","periodo":60,"storico":[{"data":"2016-01-21","tipo":"1\u00b0 aggiornamento","anno":2016},{"data":"2021-06-01","tipo":"2\u00b0 aggiornamento","anno":2021}]},{"tipo":"Formazione 231","scadenza":"2028-03-23","periodo":60,"storico":[{"data":"2018-03-26","tipo":"1\u00b0 aggiornamento","anno":2018},{"data":"2023-03-25","tipo":"2\u00b0 aggiornamento","anno":2023}]},{"tipo":"Utilizzo Carroponte","scadenza":"2026-05-01","periodo":60,"storico":[]}]},{"nome":"MACORI Adriano","centrale":"DON","qualifica":"Operaio","sorveglianza_sanitaria":null,"formazione":[{"tipo":"Formazione Specifica","scadenza":"2023-06-11","periodo":60,"storico":[{"data":"2013-05-08","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2018-06-12","tipo":"2\u00b0 aggiornamento","anno":2018}]},{"tipo":"Antincendio","scadenza":"2023-05-31","periodo":36,"storico":[{"data":"2017-06-01","tipo":"1\u00b0 aggiornamento","anno":2017},{"data":"2020-05-31","tipo":"2\u00b0 aggiornamento","anno":2020}]},{"tipo":"Primo Soccorso","scadenza":"2022-09-23","periodo":36,"storico":[{"data":"2013-06-13","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2019-09-24","tipo":"2\u00b0 aggiornamento","anno":2019}]},{"tipo":"PAV/PES","scadenza":"2021-11-27","periodo":60,"storico":[{"data":"2014-11-01","tipo":"1\u00b0 aggiornamento","anno":2014},{"data":"2017-11-28","tipo":"2\u00b0 aggiornamento","anno":2017}]},{"tipo":"DPI Isolanti","scadenza":"2026-05-31","periodo":60,"storico":[{"data":"2016-01-21","tipo":"1\u00b0 aggiornamento","anno":2016},{"data":"2021-06-01","tipo":"2\u00b0 aggiornamento","anno":2021}]},{"tipo":"Formazione 231","scadenza":"2028-03-23","periodo":60,"storico":[{"data":"2018-03-26","tipo":"1\u00b0 aggiornamento","anno":2018},{"data":"2023-03-25","tipo":"2\u00b0 aggiornamento","anno":2023}]},{"tipo":"Utilizzo Carroponte","scadenza":"2026-05-01","periodo":60,"storico":[]}]},{"nome":"PECCHENINI Paolo","centrale":"DON","qualifica":"Operaio","sorveglianza_sanitaria":{"data_visita":"2025-11-25","scadenza":"2026-11-25","periodo":12,"note":"utilizzo OTO  - Mov Carichi","storico":[{"data":"2025-11-25","tipo":"Ultima visita medica","anno":2025}]},"formazione":[{"tipo":"Formazione Specifica","scadenza":"2029-03-13","periodo":60,"storico":[{"data":"2013-05-08","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2024-03-14","tipo":"2\u00b0 aggiornamento","anno":2024}]},{"tipo":"Preposti","scadenza":null,"periodo":24,"storico":[{"data":"2025-01-31","tipo":"1\u00b0 aggiornamento","anno":2025},{"data":"2027-01-31","tipo":"2\u00b0 aggiornamento","anno":2027}]},{"tipo":"Antincendio","scadenza":"2027-11-30","periodo":36,"storico":[{"data":"2017-06-01","tipo":"1\u00b0 aggiornamento","anno":2017},{"data":"2022-12-01","tipo":"2\u00b0 aggiornamento","anno":2022}]},{"tipo":"Primo Soccorso","scadenza":"2026-03-23","periodo":36,"storico":[{"data":"2013-06-13","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2023-03-24","tipo":"2\u00b0 aggiornamento","anno":2023}]},{"tipo":"PAV/PES","scadenza":"2026-10-31","periodo":60,"storico":[{"data":"2014-11-01","tipo":"1\u00b0 aggiornamento","anno":2014},{"data":"2022-11-01","tipo":"2\u00b0 aggiornamento","anno":2022}]},{"tipo":"Spazi Confinati","scadenza":"2026-10-31","periodo":60,"storico":[{"data":"2016-11-02","tipo":"1\u00b0 aggiornamento","anno":2016},{"data":"2021-11-01","tipo":"2\u00b0 aggiornamento","anno":2021}]},{"tipo":"DPI Isolanti","scadenza":"2026-05-31","periodo":60,"storico":[{"data":"2016-01-21","tipo":"1\u00b0 aggiornamento","anno":2016},{"data":"2021-06-01","tipo":"2\u00b0 aggiornamento","anno":2021}]},{"tipo":"Formazione 231","scadenza":"2028-03-23","periodo":60,"storico":[{"data":"2018-03-26","tipo":"1\u00b0 aggiornamento","anno":2018},{"data":"2023-03-25","tipo":"2\u00b0 aggiornamento","anno":2023}]},{"tipo":"Utilizzo Carroponte","scadenza":"2026-05-01","periodo":60,"storico":[{"data":"2015-08-01","tipo":"1\u00b0 aggiornamento","anno":2015}]},{"tipo":"Utilizzo Sgrigliatore","scadenza":"2033-10-21","periodo":60,"storico":[{"data":"2023-10-24","tipo":"1\u00b0 aggiornamento","anno":2023},{"data":"2028-10-22","tipo":"2\u00b0 aggiornamento","anno":2028}]}]},{"nome":"MONAMI Massimo","centrale":"DON","qualifica":"Operaio","sorveglianza_sanitaria":{"data_visita":"2025-10-08","scadenza":"2026-10-08","periodo":12,"note":"utilizzo OTO","storico":[{"data":"2025-10-08","tipo":"Ultima visita medica","anno":2025}]},"formazione":[{"tipo":"Formazione Specifica","scadenza":"2028-06-29","periodo":60,"storico":[{"data":"2013-05-08","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2023-07-01","tipo":"2\u00b0 aggiornamento","anno":2023}]},{"tipo":"Preposti","scadenza":null,"periodo":24,"storico":[{"data":"2025-01-30","tipo":"1\u00b0 aggiornamento","anno":2025},{"data":"2027-01-30","tipo":"2\u00b0 aggiornamento","anno":2027}]},{"tipo":"Antincendio","scadenza":"2027-11-30","periodo":36,"storico":[{"data":"2017-06-01","tipo":"1\u00b0 aggiornamento","anno":2017},{"data":"2022-12-01","tipo":"2\u00b0 aggiornamento","anno":2022}]},{"tipo":"Primo Soccorso","scadenza":"2026-03-23","periodo":36,"storico":[{"data":"2013-06-13","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2023-03-24","tipo":"2\u00b0 aggiornamento","anno":2023}]},{"tipo":"PAV/PES","scadenza":"2026-10-31","periodo":60,"storico":[{"data":"2014-11-01","tipo":"1\u00b0 aggiornamento","anno":2014},{"data":"2022-11-01","tipo":"2\u00b0 aggiornamento","anno":2022}]},{"tipo":"DPI Isolanti","scadenza":"2026-05-31","periodo":60,"storico":[{"data":"2016-01-21","tipo":"1\u00b0 aggiornamento","anno":2016},{"data":"2021-06-01","tipo":"2\u00b0 aggiornamento","anno":2021}]},{"tipo":"Formazione 231","scadenza":"2028-03-23","periodo":60,"storico":[{"data":"2018-03-26","tipo":"1\u00b0 aggiornamento","anno":2018},{"data":"2023-03-25","tipo":"2\u00b0 aggiornamento","anno":2023}]},{"tipo":"Utilizzo Carroponte","scadenza":"2026-05-01","periodo":60,"storico":[{"data":"2015-08-01","tipo":"1\u00b0 aggiornamento","anno":2015},{"data":"2022-07-22","tipo":"2\u00b0 aggiornamento","anno":2022}]},{"tipo":"Utilizzo Sgrigliatore","scadenza":"2033-10-21","periodo":60,"storico":[{"data":"2023-10-24","tipo":"1\u00b0 aggiornamento","anno":2023},{"data":"2028-10-22","tipo":"2\u00b0 aggiornamento","anno":2028}]}]},{"nome":"BIANCHIN Stefano","centrale":"SIL","qualifica":"Operaio","sorveglianza_sanitaria":{"data_visita":"2024-04-04","scadenza":"2026-04-04","periodo":24,"note":"consigliato Antityetanica e TBE","storico":[{"data":"2024-04-04","tipo":"Ultima visita medica","anno":2024}]},"formazione":[{"tipo":"Formazione Specifica","scadenza":"2026-07-31","periodo":60,"storico":[{"data":"2013-05-14","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2021-08-01","tipo":"2\u00b0 aggiornamento","anno":2021}]},{"tipo":"Preposti","scadenza":"2026-06-19","periodo":24,"storico":[{"data":"2016-04-24","tipo":"1\u00b0 aggiornamento","anno":2016},{"data":"2024-06-19","tipo":"2\u00b0 aggiornamento","anno":2024}]},{"tipo":"Antincendio","scadenza":null,"periodo":36,"storico":[{"data":"2015-09-01","tipo":"1\u00b0 aggiornamento","anno":2015}]},{"tipo":"Primo Soccorso","scadenza":null,"periodo":36,"storico":[{"data":"2013-06-06","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2020-11-11","tipo":"2\u00b0 aggiornamento","anno":2020}]},{"tipo":"PAV/PES","scadenza":null,"periodo":60,"storico":[{"data":"2014-10-02","tipo":"1\u00b0 aggiornamento","anno":2014},{"data":"2017-10-30","tipo":"2\u00b0 aggiornamento","anno":2017}]},{"tipo":"Spazi Confinati","scadenza":null,"periodo":60,"storico":[{"data":"2017-05-02","tipo":"1\u00b0 aggiornamento","anno":2017}]},{"tipo":"DPI Isolanti","scadenza":null,"periodo":60,"storico":[{"data":"2015-12-14","tipo":"1\u00b0 aggiornamento","anno":2015}]},{"tipo":"Formazione 231","scadenza":"2028-03-03","periodo":60,"storico":[{"data":"2018-03-06","tipo":"1\u00b0 aggiornamento","anno":2018},{"data":"2023-03-05","tipo":"2\u00b0 aggiornamento","anno":2023}]},{"tipo":"Utilizzo Carroponte","scadenza":"2026-05-01","periodo":60,"storico":[{"data":"2022-07-01","tipo":"2\u00b0 aggiornamento","anno":2022}]}]},{"nome":"MARANGON Massimo","centrale":"SIL","qualifica":"Operaio","sorveglianza_sanitaria":{"data_visita":"2025-06-25","scadenza":"2026-06-25","periodo":12,"note":"Evitare ativit\u00e0 che richiedano un presa grip importante per la mano DX","storico":[{"data":"2025-06-25","tipo":"Ultima visita medica","anno":2025}]},"formazione":[{"tipo":"Formazione Specifica","scadenza":"2026-07-31","periodo":60,"storico":[{"data":"2013-05-14","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2021-08-01","tipo":"2\u00b0 aggiornamento","anno":2021}]},{"tipo":"Preposti","scadenza":"2026-06-19","periodo":24,"storico":[{"data":"2016-04-24","tipo":"1\u00b0 aggiornamento","anno":2016},{"data":"2024-06-19","tipo":"2\u00b0 aggiornamento","anno":2024}]},{"tipo":"Antincendio","scadenza":"2029-05-07","periodo":36,"storico":[{"data":"2015-09-01","tipo":"1\u00b0 aggiornamento","anno":2015},{"data":"2024-05-08","tipo":"2\u00b0 aggiornamento","anno":2024}]},{"tipo":"Primo Soccorso","scadenza":"2027-01-25","periodo":36,"storico":[{"data":"2013-06-06","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2024-01-26","tipo":"2\u00b0 aggiornamento","anno":2024}]},{"tipo":"PAV/PES","scadenza":"2021-10-29","periodo":60,"storico":[{"data":"2014-10-02","tipo":"1\u00b0 aggiornamento","anno":2014},{"data":"2017-10-30","tipo":"2\u00b0 aggiornamento","anno":2017}]},{"tipo":"Spazi Confinati","scadenza":"2028-01-22","periodo":60,"storico":[{"data":"2017-05-02","tipo":"1\u00b0 aggiornamento","anno":2017},{"data":"2023-01-23","tipo":"2\u00b0 aggiornamento","anno":2023}]},{"tipo":"DPI Isolanti","scadenza":"2025-12-11","periodo":60,"storico":[{"data":"2015-12-14","tipo":"1\u00b0 aggiornamento","anno":2015},{"data":"2020-12-12","tipo":"2\u00b0 aggiornamento","anno":2020}]},{"tipo":"Formazione 231","scadenza":"2028-03-03","periodo":60,"storico":[{"data":"2018-03-06","tipo":"1\u00b0 aggiornamento","anno":2018},{"data":"2023-03-05","tipo":"2\u00b0 aggiornamento","anno":2023}]},{"tipo":"Utilizzo Carroponte","scadenza":"2026-05-01","periodo":60,"storico":[{"data":"2022-07-01","tipo":"2\u00b0 aggiornamento","anno":2022}]}]},{"nome":"GORTANA Vittorio","centrale":"MAG","qualifica":"Operaio","sorveglianza_sanitaria":{"data_visita":"2025-06-23","scadenza":"2026-06-23","periodo":12,"note":"idoneo alla mansione","storico":[{"data":"2025-06-23","tipo":"Ultima visita medica","anno":2025}]},"formazione":[{"tipo":"Formazione Specifica","scadenza":"2026-09-30","periodo":60,"storico":[{"data":"2013-06-18","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2021-10-01","tipo":"2\u00b0 aggiornamento","anno":2021}]},{"tipo":"Preposti","scadenza":"2026-05-29","periodo":24,"storico":[{"data":"2021-10-14","tipo":"1\u00b0 aggiornamento","anno":2021},{"data":"2024-05-29","tipo":"2\u00b0 aggiornamento","anno":2024}]},{"tipo":"Antincendio","scadenza":"2028-09-28","periodo":36,"storico":[{"data":"2016-05-30","tipo":"1\u00b0 aggiornamento","anno":2016},{"data":"2023-09-30","tipo":"2\u00b0 aggiornamento","anno":2023}]},{"tipo":"Primo Soccorso","scadenza":"2025-12-30","periodo":36,"storico":[{"data":"2013-05-20","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2022-12-31","tipo":"2\u00b0 aggiornamento","anno":2022}]},{"tipo":"PAV/PES","scadenza":"2021-10-30","periodo":60,"storico":[{"data":"2014-10-01","tipo":"1\u00b0 aggiornamento","anno":2014},{"data":"2017-10-31","tipo":"2\u00b0 aggiornamento","anno":2017}]},{"tipo":"Spazi Confinati","scadenza":"2028-01-22","periodo":60,"storico":[{"data":"2015-05-17","tipo":"1\u00b0 aggiornamento","anno":2015},{"data":"2023-01-23","tipo":"2\u00b0 aggiornamento","anno":2023}]},{"tipo":"DPI Isolanti","scadenza":"2030-03-18","periodo":60,"storico":[{"data":"2015-12-14","tipo":"1\u00b0 aggiornamento","anno":2015},{"data":"2025-03-19","tipo":"2\u00b0 aggiornamento","anno":2025}]},{"tipo":"Formazione 231","scadenza":"2028-03-16","periodo":60,"storico":[{"data":"2018-03-19","tipo":"1\u00b0 aggiornamento","anno":2018},{"data":"2023-03-18","tipo":"2\u00b0 aggiornamento","anno":2023}]},{"tipo":"Utilizzo Carroponte","scadenza":"2026-05-01","periodo":60,"storico":[{"data":"2022-07-01","tipo":"2\u00b0 aggiornamento","anno":2022}]},{"tipo":"Abilitazione Drone","scadenza":"2028-10-25","periodo":null,"storico":[{"data":"2023-10-25","tipo":"Formazione","anno":2023}]}]},{"nome":"D'AGARO Andrea","centrale":"MAG","qualifica":"Operaio","sorveglianza_sanitaria":null,"formazione":[{"tipo":"Formazione Specifica","scadenza":"2023-06-11","periodo":60,"storico":[{"data":"2013-06-18","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2018-06-12","tipo":"2\u00b0 aggiornamento","anno":2018}]},{"tipo":"Preposti","scadenza":"2023-04-23","periodo":24,"storico":[{"data":"2016-04-24","tipo":"1\u00b0 aggiornamento","anno":2016},{"data":"2021-04-23","tipo":"2\u00b0 aggiornamento","anno":2021}]},{"tipo":"Antincendio","scadenza":"2025-12-30","periodo":36,"storico":[{"data":"2020-12-31","tipo":"2\u00b0 aggiornamento","anno":2020}]},{"tipo":"Primo Soccorso","scadenza":"2023-12-31","periodo":36,"storico":[{"data":"2013-05-20","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2020-12-31","tipo":"2\u00b0 aggiornamento","anno":2020}]},{"tipo":"PAV/PES","scadenza":"2021-10-30","periodo":60,"storico":[{"data":"2014-10-01","tipo":"1\u00b0 aggiornamento","anno":2014},{"data":"2017-10-31","tipo":"2\u00b0 aggiornamento","anno":2017}]},{"tipo":"Spazi Confinati","scadenza":"2025-05-14","periodo":60,"storico":[{"data":"2015-05-17","tipo":"1\u00b0 aggiornamento","anno":2015},{"data":"2020-05-15","tipo":"2\u00b0 aggiornamento","anno":2020}]},{"tipo":"DPI Isolanti","scadenza":"2025-12-11","periodo":60,"storico":[{"data":"2015-12-14","tipo":"1\u00b0 aggiornamento","anno":2015},{"data":"2020-12-12","tipo":"2\u00b0 aggiornamento","anno":2020}]},{"tipo":"Formazione 231","scadenza":"2028-03-16","periodo":60,"storico":[{"data":"2018-03-19","tipo":"1\u00b0 aggiornamento","anno":2018},{"data":"2023-03-18","tipo":"2\u00b0 aggiornamento","anno":2023}]},{"tipo":"Utilizzo Carroponte","scadenza":"2026-05-01","periodo":60,"storico":[]}]},{"nome":"FRUCH Rudy","centrale":"MAG","qualifica":"Operaio","sorveglianza_sanitaria":{"data_visita":"2025-06-23","scadenza":"2026-06-23","periodo":12,"note":"idoneo alla mansione","storico":[{"data":"2025-06-23","tipo":"Ultima visita medica","anno":2025}]},"formazione":[{"tipo":"Formazione Specifica","scadenza":"2026-09-30","periodo":60,"storico":[{"data":"2013-06-18","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2021-10-01","tipo":"2\u00b0 aggiornamento","anno":2021}]},{"tipo":"Preposti","scadenza":"2026-06-19","periodo":24,"storico":[{"data":"2021-10-14","tipo":"1\u00b0 aggiornamento","anno":2021},{"data":"2024-06-19","tipo":"2\u00b0 aggiornamento","anno":2024}]},{"tipo":"Antincendio","scadenza":"2029-08-31","periodo":36,"storico":[{"data":"2005-12-16","tipo":"1\u00b0 aggiornamento","anno":2005},{"data":"2024-09-01","tipo":"2\u00b0 aggiornamento","anno":2024}]},{"tipo":"Primo Soccorso","scadenza":"2027-09-01","periodo":36,"storico":[{"data":"2013-05-20","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2024-09-01","tipo":"2\u00b0 aggiornamento","anno":2024}]},{"tipo":"PAV/PES","scadenza":"2021-10-30","periodo":60,"storico":[{"data":"2014-10-01","tipo":"1\u00b0 aggiornamento","anno":2014},{"data":"2017-10-31","tipo":"2\u00b0 aggiornamento","anno":2017}]},{"tipo":"Spazi Confinati","scadenza":"2028-01-22","periodo":60,"storico":[{"data":"2017-05-02","tipo":"1\u00b0 aggiornamento","anno":2017},{"data":"2023-01-23","tipo":"2\u00b0 aggiornamento","anno":2023}]},{"tipo":"DPI Isolanti","scadenza":"2030-03-18","periodo":60,"storico":[{"data":"2015-12-14","tipo":"1\u00b0 aggiornamento","anno":2015},{"data":"2025-03-19","tipo":"2\u00b0 aggiornamento","anno":2025}]},{"tipo":"Formazione 231","scadenza":"2028-03-16","periodo":60,"storico":[{"data":"2018-03-19","tipo":"1\u00b0 aggiornamento","anno":2018},{"data":"2023-03-18","tipo":"2\u00b0 aggiornamento","anno":2023}]},{"tipo":"Utilizzo Carroponte","scadenza":"2026-05-01","periodo":60,"storico":[{"data":"2022-07-01","tipo":"2\u00b0 aggiornamento","anno":2022}]},{"tipo":"Abilitazione Drone","scadenza":"2028-10-28","periodo":null,"storico":[{"data":"2023-10-28","tipo":"Formazione","anno":2023}]}]},{"nome":"GUAZZONE Andrea","centrale":"A_SIED","qualifica":"Quadro","sorveglianza_sanitaria":{"data_visita":"2025-11-05","scadenza":"2027-11-05","periodo":24,"note":"idoneo alla mansione","storico":[{"data":"2025-11-05","tipo":"Ultima visita medica","anno":2025}]},"formazione":[{"tipo":"Formazione Specifica","scadenza":"2026-04-30","periodo":60,"storico":[{"data":"2013-05-08","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2021-05-01","tipo":"2\u00b0 aggiornamento","anno":2021}]},{"tipo":"Antincendio","scadenza":null,"periodo":36,"storico":[{"data":"2023-03-03","tipo":"1\u00b0 aggiornamento","anno":2023},{"data":"2028-03-01","tipo":"2\u00b0 aggiornamento","anno":2028}]},{"tipo":"Formazione 231","scadenza":null,"periodo":60,"storico":[{"data":"2020-07-24","tipo":"1\u00b0 aggiornamento","anno":2020},{"data":"2025-07-23","tipo":"2\u00b0 aggiornamento","anno":2025}]}]},{"nome":"TESSITORE Maria Grazia","centrale":"A_SIED","qualifica":"Impegata Amm.va","sorveglianza_sanitaria":{"data_visita":"2025-11-12","scadenza":"2027-11-12","periodo":24,"note":"idoneo alla mansione","storico":[{"data":"2025-11-12","tipo":"Ultima visita medica","anno":2025}]},"formazione":[{"tipo":"Formazione Specifica","scadenza":"2027-03-31","periodo":60,"storico":[{"data":"2013-05-17","tipo":"1\u00b0 aggiornamento","anno":2013},{"data":"2022-04-01","tipo":"2\u00b0 aggiornamento","anno":2022}]}]},{"nome":"ALTINA Luca","centrale":"A_SIED","qualifica":"Impiegato Tecnico","sorveglianza_sanitaria":{"data_visita":"2025-11-12","scadenza":"2030-11-11","periodo":60,"note":"idoneo alla mansione","storico":[{"data":"2025-11-12","tipo":"Ultima visita medica","anno":2025}]},"formazione":[{"tipo":"Formazione Specifica","scadenza":null,"periodo":60,"storico":[{"data":"2020-10-29","tipo":"1\u00b0 aggiornamento","anno":2020},{"data":"2025-10-28","tipo":"2\u00b0 aggiornamento","anno":2025}]},{"tipo":"Spazi Confinati","scadenza":null,"periodo":60,"storico":[{"data":"2024-04-14","tipo":"1\u00b0 aggiornamento","anno":2024},{"data":"2029-04-13","tipo":"2\u00b0 aggiornamento","anno":2029}]}]}]};

var IMP = SIED_DATA.impianti || [];
var FORM = SIED_DATA.formazione || [];
var PWD_K = 'sied_pwd';
var CFG_K = 'sied_cfg';
var OV_K = 'sied_ov';
var AUTH_K = 'sied_auth';
var DEFAULT_PWD = 'sied2024';
var sfF = '', sezF = '', itTab = 'tutti', curPg = 1, curId = null;
var PG = 20;
var TL = {sollevamento:'Sollevamento',messa_terra:'Messa a Terra',ped:'PED',cpi:'CPI/SCIA'};
var DC = {r:'#c73535',a:'#d9720a',g:'#1f7045',x:'#e2dfd8'};

function getPwd(){ return localStorage.getItem(PWD_K) || DEFAULT_PWD; }
function isAuth(){ return sessionStorage.getItem(AUTH_K) === '1'; }

function doLogin(){
  var v = document.getElementById('pwd-in').value;
  if(v === getPwd()){
    sessionStorage.setItem(AUTH_K,'1');
    document.getElementById('login').style.display = 'none';
    document.getElementById('app').style.display = 'flex';
    initApp();
  } else {
    document.getElementById('l-err').textContent = 'Password errata. Riprova.';
    document.getElementById('pwd-in').value = '';
    setTimeout(function(){ document.getElementById('l-err').textContent = ''; }, 3000);
  }
}

function doLogout(){
  sessionStorage.removeItem(AUTH_K);
  document.getElementById('app').style.display = 'none';
  document.getElementById('login').style.display = 'flex';
  document.getElementById('pwd-in').value = '';
}

function cambiaPwd(){
  var n1 = document.getElementById('np1').value;
  var n2 = document.getElementById('np2').value;
  var msg = document.getElementById('pwd-msg');
  if(!n1 || n1.length < 4){ msg.innerHTML = '<span style="color:#c73535">Password troppo corta (min. 4 caratteri)</span>'; return; }
  if(n1 !== n2){ msg.innerHTML = '<span style="color:#c73535">Le password non coincidono</span>'; return; }
  localStorage.setItem(PWD_K, n1);
  msg.innerHTML = '<span style="color:#1f7045">Password aggiornata</span>';
  document.getElementById('np1').value = '';
  document.getElementById('np2').value = '';
  setTimeout(function(){ msg.textContent = ''; }, 3000);
}

window.onload = function(){
  document.getElementById('pwd-in').onkeydown = function(e){ if(e.key === 'Enter') doLogin(); };
  if(isAuth()){
    document.getElementById('login').style.display = 'none';
    document.getElementById('app').style.display = 'flex';
    initApp();
  }
};

function applyOv(){
  var ov = JSON.parse(localStorage.getItem(OV_K) || '{}');
  IMP.forEach(function(i){
    if(ov[i.id]){
      if(ov[i.id].s) i.scadenza = ov[i.id].s;
      if(ov[i.id].p) i.periodo = ov[i.id].p;
      if(ov[i.id].n) i.note = ov[i.id].n;
    }
  });
}

function initApp(){
  applyOv();
  popF();
  rSB();
  rDash();
  rImp();
  rDip();
  document.getElementById('app-lnk').textContent = location.href;
  loadCfg();
}

function getToday(){ var d = new Date(); d.setHours(0,0,0,0); return d; }
function pD(s){ if(!s) return null; var p = s.split('-').map(Number); return new Date(p[0],p[1]-1,p[2]); }
function fD(s){ if(!s) return '--'; return pD(s).toLocaleDateString('it-IT',{day:'2-digit',month:'2-digit',year:'numeric'}); }
function dL(s){ if(!s) return null; return Math.ceil((pD(s) - getToday()) / 86400000); }
function st(scad){
  if(!scad) return {k:'x',l:'N/D',d:null};
  var d = dL(scad);
  if(d < 0) return {k:'r',l:'Scaduto '+Math.abs(d)+'gg',d:d};
  if(d <= 45) return {k:'a',l:(d===0?'Oggi':d+'gg'),d:d};
  return {k:'g',l:d+'gg',d:d};
}

function rSB(){
  var sc=0,am=0,ok=0,nd=0;
  IMP.forEach(function(i){ var s=st(i.scadenza); if(s.k==='r')sc++; else if(s.k==='a')am++; else if(s.k==='g')ok++; else nd++; });
  document.getElementById('cnt-all').textContent = IMP.length;
  document.getElementById('cnt-sc').textContent = sc;
  document.getElementById('cnt-am').textContent = am;
  document.getElementById('cnt-ok').textContent = ok;
  document.getElementById('cnt-nd').textContent = nd;
  var cs = [];
  IMP.forEach(function(i){ if(cs.indexOf(i.centrale)<0) cs.push(i.centrale); });
  cs.sort();
  var cm = {};
  IMP.forEach(function(i){ if(!cm[i.centrale]) cm[i.centrale]={t:0,s:0}; cm[i.centrale].t++; if(st(i.scadenza).k==='r') cm[i.centrale].s++; });
  document.getElementById('c-sb').innerHTML = cs.map(function(c){
    return '<div class="sbi" onclick="setC(\'' + c + '\')">' +
      '<span style="font-family:monospace;font-size:10px;font-weight:700;min-width:34px;">' + c + '</span>' +
      '<span class="sbd ' + (cm[c].s?'r':'x') + '">' + cm[c].t + '</span></div>';
  }).join('');
}

function setSF(f, elId){
  sfF = f; sezF = '';
  document.querySelectorAll('.sbi').forEach(function(i){ i.classList.remove('on'); });
  document.getElementById(elId).classList.add('on');
  curPg = 1;
  pg('imp', 'tt-imp');
  rImp();
}
function setSEZ(t){ sezF=t; sfF=''; curPg=1; pg('imp','tt-imp'); rImp(); }
function setC(c){ document.getElementById('ic').value=c; curPg=1; pg('imp','tt-imp'); rImp(); }

function rDash(){
  var today = getToday();
  document.getElementById('d-date').textContent = 'Aggiornato il ' + today.toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  var sc=[],am=[],ok=[],nd=[];
  IMP.forEach(function(i){ var s=st(i.scadenza); if(s.k==='r')sc.push(i); else if(s.k==='a')am.push(i); else if(s.k==='g')ok.push(i); else nd.push(i); });
  document.getElementById('sg').innerHTML =
    '<div class="sc red" onclick="setSF('scaduti','sf-sc');pg('imp','tt-imp')">' +
      '<div class="sc-i">!</div><div class="sc-n">' + sc.length + '</div><div class="sc-l">Documenti scaduti</div></div>' +
    '<div class="sc amb" onclick="setSF('inscad','sf-am');pg('imp','tt-imp')">' +
      '<div class="sc-i">~</div><div class="sc-n">' + am.length + '</div><div class="sc-l">In scadenza (45gg)</div></div>' +
    '<div class="sc grn">' +
      '<div class="sc-i">v</div><div class="sc-n">' + ok.length + '</div><div class="sc-l">Validi</div></div>' +
    '<div class="sc drk" onclick="setSF('nd','sf-nd');pg('imp','tt-imp')">' +
      '<div class="sc-i">?</div><div class="sc-n">' + nd.length + '</div><div class="sc-l">Senza scadenza</div></div>';

  var al = '';
  if(sc.length) al += '<div class="al r"><strong>' + sc.length + ' documenti scaduti</strong> - richiedono aggiornamento immediato</div>';
  if(am.length) al += '<div class="al a"><strong>' + am.length + ' documenti in scadenza</strong> entro 45 giorni</div>';
  if(nd.length) al += '<div class="al b"><strong>' + nd.length + ' documenti senza data</strong> - clicca per inserire la scadenza</div>';
  if(!sc.length && !am.length) al = '<div class="al g">Tutti i documenti con scadenza sono in regola</div>';
  document.getElementById('al-d').innerHTML = al;

  var urg = sc.concat(am).sort(function(a,b){ return dL(a.scadenza)-dL(b.scadenza); }).slice(0,10);
  document.getElementById('d-cnt').textContent = urg.length + ' documenti';
  if(urg.length){
    var rows = urg.map(function(i){
      var s = st(i.scadenza);
      return '<tr onclick="oD(' + i.id + ')" style="cursor:pointer">' +
        '<td style="font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:200px">' + esc(i.doc) + '</td>' +
        '<td><span class="ctag">' + i.centrale + '</span></td>' +
        '<td style="font-size:11px;color:#888">' + (TL[i.tipo]||i.tipo) + '</td>' +
        '<td style="font-family:monospace;font-size:11px">' + fD(i.scadenza) + '</td>' +
        '<td><span class="chip ' + s.k + '">' + s.l + '</span></td>' +
        '<td style="font-size:11px;color:#aaa">' + esc((i.note||'').substring(0,35)) + '</td></tr>';
    }).join('');
    document.getElementById('d-tbl').innerHTML = '<table><thead><tr><th>Documento</th><th>Centrale</th><th>Tipo</th><th>Scadenza</th><th>Stato</th><th>Note</th></tr></thead><tbody>' + rows + '</tbody></table>';
  } else {
    document.getElementById('d-tbl').innerHTML = '<div style="padding:32px;text-align:center;color:#aaa">Nessuna scadenza urgente</div>';
  }
}

function popF(){
  var cs = [];
  IMP.forEach(function(i){ if(cs.indexOf(i.centrale)<0) cs.push(i.centrale); });
  cs.sort();
  var opts = '<option value="">Tutte le centrali</option>' + cs.map(function(c){ return '<option value="' + c + '">' + c + '</option>'; }).join('');
  document.getElementById('ic').innerHTML = opts;
  document.getElementById('dc').innerHTML = '<option value="">Tutte le sedi</option>' + cs.map(function(c){ return '<option value="' + c + '">' + c + '</option>'; }).join('');
}

function setIT(t, el){
  itTab = t; sezF = '';
  document.querySelectorAll('#i-tabs .tab').forEach(function(b){ b.classList.remove('on'); });
  el.classList.add('on');
  curPg = 1; rImp();
}

function fImp(){
  var c = document.getElementById('ic').value;
  var s = document.getElementById('ist').value;
  var q = (document.getElementById('iq').value||'').toLowerCase();
  var tipo = itTab==='tutti' ? sezF : itTab;
  return IMP.filter(function(i){
    if(tipo && i.tipo!==tipo) return false;
    if(c && i.centrale!==c) return false;
    var sv = st(i.scadenza);
    if(sfF==='scaduti' && sv.k!=='r') return false;
    if(sfF==='inscad' && sv.k!=='a') return false;
    if(sfF==='validi' && sv.k!=='g') return false;
    if(sfF==='nd' && i.scadenza) return false;
    if(s==='scaduto' && sv.k!=='r') return false;
    if(s==='in_scadenza' && sv.k!=='a') return false;
    if(s==='valido' && sv.k!=='g') return false;
    if(s==='nd' && i.scadenza) return false;
    if(q && (i.doc||'').toLowerCase().indexOf(q)<0 && i.centrale.toLowerCase().indexOf(q)<0) return false;
    return true;
  }).sort(function(a,b){
    var da = pD(a.scadenza) || new Date(9999,0);
    var db = pD(b.scadenza) || new Date(9999,0);
    return da - db;
  });
}

function rImp(){
  var rows = fImp();
  var tot = rows.length;
  var pages = Math.max(1, Math.ceil(tot/PG));
  if(curPg > pages) curPg = 1;
  var sl = rows.slice((curPg-1)*PG, curPg*PG);
  var html = sl.length ? '<table><thead><tr>' +
    '<th>Documento</th><th>Centrale</th><th>Tipo</th><th>Ultima verifica</th><th>Scadenza</th><th>Stato</th><th>Per.</th><th>Azioni</th>' +
    '</tr></thead><tbody>' +
    sl.map(function(i){
      var sv = st(i.scadenza);
      var sc_color = sv.k==='r'?'color:#c73535;font-weight:700' : sv.k==='a'?'color:#d9720a;font-weight:700' : '';
      return '<tr>' +
        '<td onclick="oD(' + i.id + ')" style="cursor:pointer">' +
          '<div style="font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:180px">' + esc(i.doc) + '</div>' +
          (i.matricola ? '<div style="font-size:10px;color:#bbb;font-family:monospace">' + i.matricola + '</div>' : '') +
        '</td>' +
        '<td><span class="ctag">' + i.centrale + '</span></td>' +
        '<td style="font-size:11px;color:#888">' + (TL[i.tipo]||i.tipo) + '</td>' +
        '<td style="font-family:monospace;font-size:11px;color:#aaa">' + fD(i.ultima_verifica||i.messa_servizio||i.data_presentazione) + '</td>' +
        '<td style="font-family:monospace;font-size:11px;' + sc_color + '">' + fD(i.scadenza) + '</td>' +
        '<td><span class="chip ' + sv.k + '">' + sv.l + '</span></td>' +
        '<td style="font-family:monospace;font-size:11px;color:#aaa">' + (i.periodo?i.periodo+'m':'--') + '</td>' +
        '<td style="white-space:nowrap">' +
          (!i.scadenza ? '<button class="itn" title="Inserisci scadenza" onclick="oEd(' + i.id + ')" style="color:#d9720a">*</button> ' : '') +
          '<button class="itn" title="Storico" onclick="oD(' + i.id + ')">H</button> ' +
          '<button class="itn" title="Modifica" onclick="oEd(' + i.id + ')">E</button>' +
        '</td></tr>';
    }).join('') + '</tbody></table>'
    : '<div style="padding:40px;text-align:center;color:#aaa">Nessun impianto trovato</div>';
  document.getElementById('i-tbl').innerHTML = html;
  document.getElementById('ip-i').textContent = ((curPg-1)*PG+1) + '-' + Math.min(curPg*PG,tot) + ' di ' + tot;
  var btns = '';
  for(var p=1; p<=Math.min(pages,8); p++){
    btns += '<button class="pbn' + (p===curPg?' on':'') + '" onclick="curPg=' + p + ';rImp()">' + p + '</button>';
  }
  document.getElementById('ip-b').innerHTML = btns;
}

function rDip(){
  var c = document.getElementById('dc').value;
  var sv = document.getElementById('dst').value;
  var tp = document.getElementById('dtp').value;
  var q = (document.getElementById('dq').value||'').toLowerCase();
  var COLS = ['#1f48c9','#c73535','#1f7045','#d9720a','#5c28cc','#b89520'];
  var html = '';
  FORM.forEach(function(d){
    if(c && d.centrale!==c) return;
    if(q && d.nome.toLowerCase().indexOf(q)<0) return;
    var ini = d.nome.split(' ').map(function(w){ return w[0]||''; }).slice(0,2).join('');
    var col = COLS[d.nome.charCodeAt(0) % COLS.length];
    var ss = d.sorveglianza_sanitaria;
    var ssS = ss ? st(ss.scadenza) : {k:'x',l:'N/D'};
    var furg = (d.formazione||[]).filter(function(f){ return f.scadenza; }).map(function(f){ return {tipo:f.tipo,scadenza:f.scadenza,sv:st(f.scadenza)}; });
    var hasR = (ss && ssS.k==='r') || furg.some(function(f){ return f.sv.k==='r'; });
    var hasA = (ss && ssS.k==='a') || furg.some(function(f){ return f.sv.k==='a'; });
    var bk = hasR?'r' : hasA?'a' : (ss||(d.formazione||[]).length)?'g' : 'x';
    var bl = hasR?'Scaduto' : hasA?'In scadenza' : (ss||(d.formazione||[]).length)?'In regola' : '--';
    if(sv==='scaduto' && bk!=='r') return;
    if(sv==='in_scadenza' && bk!=='a') return;
    if(sv==='valido' && bk!=='g') return;
    var ssH = tp!=='form' ? '<div class="drow"><span class="dtipo">Sorveglianza sanitaria</span><span class="chip ' + ssS.k + '" style="font-size:10px">' + ssS.l + '</span></div>' +
      (ss&&ss.scadenza ? '<div style="font-size:10px;color:#aaa;font-family:monospace">Scade: ' + fD(ss.scadenza) + '</div>' : '') : '';
    var fH = tp!=='ss' ? furg.slice(0,4).map(function(f){
      return '<div class="drow" style="margin-top:4px"><span class="dtipo" style="font-size:11px">' + f.tipo + '</span><span class="chip ' + f.sv.k + '" style="font-size:10px">' + f.sv.l + '</span></div>';
    }).join('') : '';
    if(!ssH && !fH) return;
    html += '<div class="dc">' +
      '<div class="dc-h">' +
        '<div class="av" style="background:' + col + '">' + ini + '</div>' +
        '<div><div class="dn">' + esc(d.nome) + '</div>' +
        '<div class="dr"><span class="ctag" style="font-size:10px;padding:1px 5px">' + d.centrale + '</span> ' + esc(d.qualifica||'') + '</div></div>' +
        '<div style="margin-left:auto"><span class="sbd ' + bk + '" style="font-size:11px">' + bl + '</span></div>' +
      '</div>' +
      '<div class="db">' + ssH + fH +
        (furg.filter(function(f){ return f.scadenza; }).length>4 ? '<div style="font-size:11px;color:#aaa;text-align:center;margin-top:4px">+' + (furg.filter(function(f){ return f.scadenza; }).length-4) + ' altri corsi</div>' : '') +
      '</div></div>';
  });
  document.getElementById('dg').innerHTML = html || '<div style="padding:40px;text-align:center;color:#aaa;grid-column:1/-1">Nessun dipendente trovato</div>';
}

function oD(id){
  var imp = null;
  for(var i=0;i<IMP.length;i++){ if(IMP[i].id===id){ imp=IMP[i]; break; } }
  if(!imp) return;
  curId = id;
  var sv = st(imp.scadenza);
  document.getElementById('m-t').textContent = imp.doc;
  document.getElementById('m-s').textContent = imp.centrale + ' - ' + (TL[imp.tipo]||imp.tipo);
  var stor = (imp.storico||[]).filter(function(s){ return s.data; });
  var storH = stor.length ?
    '<div style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#aaa;margin:16px 0 10px">STORICO VERIFICHE</div>' +
    '<div>' + stor.map(function(s, idx){
      return '<div style="display:flex;gap:12px;padding:5px 0">' +
        '<div style="display:flex;flex-direction:column;align-items:center">' +
          '<div style="width:9px;height:9px;border-radius:50%;background:' + (idx===0?'#09090f':'#e2dfd8') + ';flex-shrink:0;margin-top:3px"></div>' +
          (idx<stor.length-1?'<div style="flex:1;width:1px;background:#e2dfd8;margin-top:3px"></div>':'') +
        '</div>' +
        '<div style="flex:1;padding-bottom:8px">' +
          '<div style="font-family:monospace;font-size:11px;font-weight:500">' + fD(s.data) + '</div>' +
          '<div style="font-size:11px;color:#888">' + s.tipo + '</div>' +
        '</div></div>';
    }).join('') + '</div>'
    : '<div style="font-size:12px;color:#aaa;margin-top:12px">Nessuno storico disponibile</div>';

  document.getElementById('m-b').innerHTML =
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px">' +
      '<div style="background:#f7f6f2;border-radius:6px;padding:11px">' +
        '<div style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#aaa;margin-bottom:4px">SCADENZA</div>' +
        '<div style="font-family:monospace;font-weight:600;font-size:13px;' + (sv.k==='r'?'color:#c73535':sv.k==='a'?'color:#d9720a':'') + '">' + fD(imp.scadenza) + '</div>' +
        '<span class="chip ' + sv.k + '" style="margin-top:6px;display:inline-block">' + sv.l + '</span>' +
      '</div>' +
      '<div style="background:#f7f6f2;border-radius:6px;padding:11px">' +
        '<div style="font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#aaa;margin-bottom:4px">PERIODICITA</div>' +
        '<div style="font-family:monospace;font-weight:600;font-size:13px">' + (imp.periodo?imp.periodo+' mesi':'--') + '</div>' +
      '</div>' +
    '</div>' +
    (imp.matricola?'<div style="font-size:12px;margin-bottom:7px"><strong>Matricola:</strong> <span style="font-family:monospace">' + imp.matricola + '</span></div>':'') +
    (imp.ultima_verifica?'<div style="font-size:12px;margin-bottom:7px"><strong>Ultima verifica:</strong> <span style="font-family:monospace">' + fD(imp.ultima_verifica) + '</span></div>':'') +
    (imp.vita_residua?'<div style="font-size:12px;margin-bottom:7px"><strong>Vita residua:</strong> <span style="font-family:monospace">' + fD(imp.vita_residua) + '</span></div>':'') +
    (imp.ente?'<div style="font-size:12px;margin-bottom:7px"><strong>Ente:</strong> ' + imp.ente + '</div>':'') +
    (imp.pratica?'<div style="font-size:12px;margin-bottom:7px"><strong>N. pratica:</strong> <span style="font-family:monospace">' + imp.pratica + '</span></div>':'') +
    (imp.note?'<div style="font-size:12px;color:#888;margin-bottom:7px">' + esc(imp.note) + '</div>':'') +
    storH;
  document.getElementById('modal').style.display = 'flex';
}
function cM(){ document.getElementById('modal').style.display = 'none'; }
function oE2(){ cM(); oEd(curId); }
function oEd(id){
  curId = id;
  var imp = null;
  for(var i=0;i<IMP.length;i++){ if(IMP[i].id===id){ imp=IMP[i]; break; } }
  if(!imp) return;
  document.getElementById('e-s').value = imp.scadenza||'';
  document.getElementById('e-p').value = imp.periodo||'';
  document.getElementById('e-n').value = imp.note||'';
  document.getElementById('modal-e').style.display = 'flex';
}
function cE(){ document.getElementById('modal-e').style.display = 'none'; }
function svE(){
  var imp = null;
  for(var i=0;i<IMP.length;i++){ if(IMP[i].id===curId){ imp=IMP[i]; break; } }
  if(!imp) return;
  var ns = document.getElementById('e-s').value;
  var np = document.getElementById('e-p').value;
  var nn = document.getElementById('e-n').value;
  if(ns && ns!==imp.scadenza){
    if(!imp.storico) imp.storico=[];
    if(imp.scadenza) imp.storico.unshift({data:imp.scadenza,tipo:'Scadenza precedente',anno:new Date().getFullYear()});
  }
  if(ns) imp.scadenza = ns;
  if(np) imp.periodo = parseInt(np);
  if(nn) imp.note = nn;
  var ov = JSON.parse(localStorage.getItem(OV_K)||'{}');
  ov[curId] = {s:imp.scadenza, p:imp.periodo, n:imp.note};
  localStorage.setItem(OV_K, JSON.stringify(ov));
  cE(); rSB(); rDash(); rImp();
}

function esportaCSV(){
  var rows = fImp();
  var lines = ['Documento;Centrale;Tipo;Ultima Verifica;Scadenza;Stato;Giorni;Periodicita;Matricola;Note'];
  rows.forEach(function(i){
    var sv = st(i.scadenza);
    lines.push([i.doc, i.centrale, TL[i.tipo]||i.tipo, fD(i.ultima_verifica||''), fD(i.scadenza), sv.l, sv.d!==null?sv.d:'', i.periodo?i.periodo+'m':'', i.matricola||'', i.note||''].join(';'));
  });
  var blob = new Blob([lines.join('\n')], {type:'text/csv;charset=utf-8;'});
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'SIED_' + new Date().toISOString().split('T')[0] + '.csv';
  a.click();
}

function loadCfg(){
  var c = JSON.parse(localStorage.getItem(CFG_K)||'{}');
  if(c.to) document.getElementById('s-to').value = c.to;
  if(c.days) document.getElementById('s-days').value = c.days;
}
function saveCfg(){
  var c = {to:document.getElementById('s-to').value, days:document.getElementById('s-days').value};
  localStorage.setItem(CFG_K, JSON.stringify(c));
  document.getElementById('s-msg').innerHTML = '<span style="color:#1f7045">Salvato</span>';
  setTimeout(function(){ document.getElementById('s-msg').textContent=''; }, 3000);
}
function inviaEmail(){
  var cfg = JSON.parse(localStorage.getItem(CFG_K)||'{}');
  if(!cfg.to){ document.getElementById('s-msg').innerHTML='<span style="color:#d9720a">Inserisci prima i destinatari</span>'; return; }
  var urg = IMP.filter(function(i){ var sv=st(i.scadenza); return sv.k==='r'||sv.k==='a'; });
  if(!urg.length){ document.getElementById('s-msg').innerHTML='<span style="color:#1f7045">Nessuna scadenza urgente</span>'; return; }
  var body = 'Riepilogo scadenze urgenti SIED Sicurezza:\n\n' +
    urg.map(function(i){ return '- ' + i.doc + ' (' + i.centrale + ') -- ' + st(i.scadenza).l; }).join('\n') +
    '\n\nLink app: ' + location.href;
  var dest = cfg.to.split('\n').filter(Boolean).join(',');
  window.open('mailto:' + dest + '?subject=' + encodeURIComponent('SIED Sicurezza -- ' + urg.length + ' scadenze urgenti') + '&body=' + encodeURIComponent(body));
}
function cpLink(){
  navigator.clipboard.writeText(location.href);
  document.getElementById('lnk-msg').innerHTML='<span style="color:#1f7045">Link copiato!</span>';
  setTimeout(function(){ document.getElementById('lnk-msg').textContent=''; }, 2500);
}

function pg(id, btnId){
  document.querySelectorAll('.pg').forEach(function(p){ p.style.display='none'; });
  var el = document.getElementById('page-'+id);
  if(el) el.style.display = 'flex';
  document.querySelectorAll('.tt').forEach(function(t){ t.classList.remove('on'); });
  var btn = document.getElementById(btnId);
  if(btn) btn.classList.add('on');
}
function esc(s){ return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

document.addEventListener('DOMContentLoaded', function(){
  var m = document.getElementById('modal');
  var me = document.getElementById('modal-e');
  if(m) m.addEventListener('click', function(e){ if(e.target===m) cM(); });
  if(me) me.addEventListener('click', function(e){ if(e.target===me) cE(); });
});
