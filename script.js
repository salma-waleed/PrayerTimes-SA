
let cities = [
    "Makkah",
    "Riyadh",
    "Madinah",
    "Jeddah",
    "Dammam",
    "Taif",
    "Tabuk",
    "Hail",
    "Abha",
    "Qatif",
    "Khobar",
    "Buraydah",
    "Khamis Mushait",
    "Yanbu",
    "Najran",
    "Jazan",
    "Al-Jawf",
    "Arar"
];

let selectedCity = cities[0];
const selectionPart = document.getElementById("selectionPart");
for(let city of cities){
    selectionPart.innerHTML += `
        <option value="${city}">${city}</option>
    `;
}

selectionPart.addEventListener("change" , () => {
    selectedCity = selectionPart.value
    console.log(selectedCity)
    getTimes(selectedCity)
})

function getTimes(city){
    let params = {
    country : 'SA',
    city : city
    }

    axios.get("https://api.aladhan.com/v1/timingsByCity" , {
        params : params
    })
    .then((response) => {
        document.getElementById("city").innerHTML = selectedCity

        const date = response.data.data.date.gregorian.date
        const dateName = response.data.data.date.gregorian.weekday.en
        document.getElementById("history").innerHTML = date
        document.getElementById("date").innerHTML = dateName

        const timings = response.data.data.timings;
        fillTime("fagr" , timings.Fajr)
        fillTime("shrouq" , timings.Sunrise)
        fillTime("dhr" , timings.Dhuhr)
        fillTime("asr" , timings.Asr)
        fillTime("maghreb" , timings.Maghrib)
        fillTime("esha" , timings.Isha)
    })
    .catch((error) => {
        console.log(error)
    })
}
getTimes(selectedCity)


function fillTime(id , time){
    document.getElementById(id).innerHTML = time;
}