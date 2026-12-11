// Cada emisora: web (reproductor oficial) y stream (enlace directo https, si lo hay).
// Sin stream => modo "vía su web" (2 clics). Con stream => suena dentro de la app.
// Locales: lista de {n, web, stream}. Rellenar stream tras probar cada enlace.
const STATIONS=[
{n:"Cadena SER",web:"https://cadenaser.com/",stream:"",locales:[{n:"SER Madrid",web:"https://cadenaser.com/emisora/radio_madrid/",stream:""},{n:"SER Galicia",web:"https://cadenaser.com/emisora/radio_galicia/",stream:""}]},
{n:"COPE",web:"https://www.cope.es/directos/cope",stream:"",locales:[{n:"COPE Madrid",web:"https://www.cope.es/emisoras/comunidad-de-madrid/madrid/madrid",stream:""}]},
{n:"Onda Cero",web:"https://www.ondacero.es/directo/",stream:""},
{n:"Radio Nacional",web:"https://www.rtve.es/play/audios/directo/radio-nacional/",stream:""},
{n:"Radio 5",web:"https://www.rtve.es/play/audios/directo/radio-5/",stream:""},
{n:"esRadio",web:"https://esradio.libertaddigital.com/directo.html",stream:""},
{n:"Radio Marca",web:"https://www.radiomarca.com/",stream:""},
{n:"Radio Galega",web:"https://www.crtvg.es/rg",stream:""},
{n:"Onda Madrid",web:"https://www.telemadrid.es/ondamadrid/",stream:""},
{n:"LOS40",web:"https://los40.com/",stream:""},
{n:"Rock FM",web:"https://www.rockfm.fm/",stream:""}
];
