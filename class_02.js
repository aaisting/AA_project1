const firstName = "Aksel";
const lastName = "Aisting";
let oneRandomNumber = 0;

function tellAuthorsName() {
	console.log("Programmi tegi " + firstName + " " + lastName);
}

function generateNumberValue() {
	return Math.round(Math.random() * 10);
}

function dateNowFormattedET() {
	let timeNow = new Date();
	const monthNamesET = ["jaanuar", "veebruar", "märts", "aprill", "mai", "juuni", "juuli", "august", "september", "oktoober", "november", "detsember"];
	return timeNow.getDate() + ". " + monthNamesET[timeNow.getMonth()] + " " + timeNow.getFullYear();
}

function timeNowFormattedET() {
	let timeNow = new Date();
	return timeNow.getHours() + ":" + timeNow.getMinutes() + ":" + timeNow.getSeconds();
}

function weekDayET() {
	let timeNow = new Date();
	const weekdayNamesEt = ["pühapäev", "esmaspäev", "teisipäev", "kolmapäev", "neljapäev", "reede", "laupäev"];
	return weekdayNamesEt[timeNow.getDay()];
}

tellAuthorsName();
oneRandomNumber = generateNumberValue();
console.log("Genereerisin juhusliku arvu " + oneRandomNumber);
console.log("Täna on " + weekDayET() + " " + dateNowFormattedET());
console.log("Kell on " + timeNowFormattedET());

const vanasonad = [
	"Mehe kodu on maailm, naise maailm on kodu.",
	"Metsal ei ole taba ees.",
	"Parem ligidalt tagasi tulla, kui kaugelt kahetseda.",
	"Tarkus tuleb tasapisi.",
	"Tervis on parem kui rikkus.",
	"Silm on hinge peegel.",
	"Parem karta, kui kahetseda.",
	"Kus suitsu, seal tuld.",
	"Kuri keel on teravam kui nuga.",
	"Keelatud vili on magus.",
	"Iga heategu leiab tasu."
];

const index = Math.floor(Math.random() * vanasonad.length);
console.log("Tänane vanasõna: " + vanasonad[index]);