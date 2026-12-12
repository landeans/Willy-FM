// Cada emisora: web (reproductor oficial) y stream (enlace directo https, si lo hay).
// Sin stream => modo "vía su web" (2 clics). Con stream => suena dentro de la app.
// Locales: lista de {n, web, stream}. Rellenar stream tras probar cada enlace.
const STATIONS=[
{n:"Cadena SER",pre:["SER "],web:"https://cadenaser.com/",stream:"https://playerservices.streamtheworld.com/api/livestream-redirect/SER_MAS_MADRID.mp3",locales:[{n:"SER Madrid",web:"https://cadenaser.com/emisora/radio_madrid/",stream:""},{n:"SER Galicia",web:"https://cadenaser.com/emisora/radio_galicia/",stream:""}]},
{n:"COPE",pre:["COPE "],web:"https://www.cope.es/directos/cope",stream:"https://net1-cope-rrcast.flumotion.com/cope/net1-low.mp3",locales:[{n:"COPE Madrid",web:"https://www.cope.es/emisoras/comunidad-de-madrid/madrid/madrid",stream:""}]},
{n:"Onda Cero",pre:["Onda Cero "],web:"https://www.ondacero.es/directo/",stream:"https://atres-live.ondacero.es/live/ondacero/bitrate_1.m3u8"},
{n:"Radio Nacional",pre:["Radio Nacional "],web:"https://www.rtve.es/play/audios/directo/radio-nacional/",stream:"https://dispatcher.rndfnk.com/crtve/rne1/mad/mp3/high"},
{n:"Radio 5",pri:"json",jn:"Radio 5 RNE",pre:["Radio 5 "],web:"https://www.rtve.es/play/audios/directo/radio-5/",stream:"https://d131.rndfnk.com/star/crtve/rne5/main/mp3/128/stream.mp3?aggregator=tunein&cid=01GEP4MW5CAHPYP1EXHVKWFJ8W&sid=2OeE42hivuba6dTGvjnMGjKByQe&token=cdczXcnimVx4AY4iamqYbTMdu3cK7oBxmS2UQN9cWc0&tvf=pdPcDBxuVxdkMTMxLnJuZGZuay5jb20"},
{n:"esRadio",pre:["esRadio "],web:"https://esradio.libertaddigital.com/directo.html",stream:"https://libertaddigital-radio-live1.flumotion.com/libertaddigital/ld-live1-med.aac"},
{n:"Radio Marca",pri:"json",pre:["Radio Marca "],web:"https://www.radiomarca.com/",stream:"https://www.marca.com/radio/geoblock/getSrcApp.php?dial=Nacional&dist=radiomarcaweb"},
{n:"Radio Galega",web:"https://www.crtvg.es/rg",stream:"https://crtvg-radiogalega-hls.flumotion.cloud/chunklist.m3u8"},
{n:"Onda Madrid",pri:"json",pre:["Onda Madrid "],web:"https://www.telemadrid.es/ondamadrid/",stream:"https://live.telemadrid.cross-media.es/6389770485112/eu-central-1/6416060453001/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJob3N0IjoiajI5YjgyLmVncmVzcy5haGc3NmwiLCJhY2NvdW50X2lkIjoiNjQxNjA2MDQ1MzAwMSIsImVobiI6ImxpdmUudGVsZW1hZHJpZC5jcm9zcy1tZWRpYS5lcyIsImlzcyI6ImJsaXZlLXBsYXliYWNrLXNvdXJjZS1hcGkiLCJzdWIiOiJwYXRobWFwdG9rZW4iLCJhdWQiOlsiNjQxNjA2MDQ1MzAwMSJdLCJqdGkiOiI2Mzg5NzcwNDg1MTEyIn0.MZsybG7gZngXIa5TKgjC4kKqA5hzM_oyShyMLKKaohQ/chunklist_audio0.m3u8"},
{n:"LOS40",pre:["LOS40 "],q:"los 40",web:"https://los40.com/",stream:"https://playerservices.streamtheworld.com/api/livestream-redirect/LOS40.mp3"},
{n:"Rock FM",pre:["Rock FM "],web:"https://www.rockfm.fm/",stream:"https://rockfm-cope-rrcast.flumotion.com/cope/rockfm-low.mp3",stream2:"https://rockfm-cope.flumotion.com/playlist.m3u8"}
];
