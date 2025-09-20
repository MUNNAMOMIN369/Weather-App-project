const apiKey = 'ab7c9711ccc5ee8ca98e00039ff87c51';
const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const weatherInfo = document.getElementById('weatherInfo');

// Predefined list of cities in India
const cityList = [
    "Adoni", "Amaravati", "Anantapur", "Chandragiri", "Chittoor", "Dowlaiswaram", "Eluru", "Guntur", "Kadapa", "Kakinada", "Kurnool", "Machilipatnam", "Nagarjunakoṇḍa", "Rajahmundry", "Srikakulam", "Tirupati", "Vijayawada", "Visakhapatnam", "Yemmiganur",
    "Itanagar",
    "Dispur", "Guwahati", "Jorhat", "Nagaon", "Silchar", "Tezpur", "Tinsukia",
    "Patna", "Bhagalpur", "Gaya", "Muzaffarpur", "Munger", "Darbhanga", "Purnia", "Begusarai", "Chapra", "Arrah",
    "Raipur", "Bilaspur", "Korba", "Durg", "Raigarh", "Jagdalpur", "Ambikapur", "Rajnandgaon",
    "Panaji", "Vasco da Gama", "Margao", "Mapusa", "Ponda", "Bicholim", "Cortalim", "Canacona", "Quepem", "Sanguem",
    "Gandhinagar", "Ahmedabad", "Vadodara", "Surat", "Rajkot", "Bhavnagar", "Jamnagar", "Junagadh", "Anand", "Nadiad",
    "Chandigarh", "Gurugram", "Faridabad", "Ambala", "Hisar", "Karnal", "Panipat", "Yamunanagar", "Rohtak", "Sonipat",
    "Shimla", "Dharamsala", "Kullu", "Manali", "Solan", "Mandi", "Hamirpur", "Una", "Bilaspur", "Chamba",
    "Ranchi", "Jamshedpur", "Dhanbad", "Bokaro Steel City", "Deoghar", "Hazaribagh", "Dumka", "Giridih", "Ramgarh", "Chaibasa",
    "Bengaluru", "Mysuru", "Hubballi", "Mangaluru", "Belagavi", "Ballari", "Davangere", "Tumakuru", "Shivamogga", "Chitradurga",
    "Thiruvananthapuram", "Kochi", "Kozhikode", "Kollam", "Thrissur", "Malappuram", "Palakkad", "Kannur", "Kottayam", "Alappuzha",
    "Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain", "Sagar", "Satna", "Khandwa", "Ratlam", "Chhindwara",
    "Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad", "Solapur", "Kolhapur", "Thane", "Navi Mumbai", "Amravati",
    "Imphal", "Thoubal", "Bishnupur", "Churachandpur", "Senapati", "Ukhrul", "Tamenglong", "Chandel", "Jiribam", "Kakching",
    "Shillong", "Tura", "Jowai", "Nongpoh", "Williamnagar", "Baghmara", "Nongstoin", "Mairang", "Resubelpara", "Ampati",
    "Aizawl", "Lunglei", "Champhai", "Serchhip", "Kolasib", "Mamit", "Lawngtlai", "Hnahthial", "Siaha", "Khawzawl",
    "Kohima", "Dimapur", "Mokokchung", "Wokha", "Tuensang", "Mon", "Zunheboto", "Phek", "Peren", "Longleng",
    "Bhubaneswar", "Cuttack", "Berhampur", "Rourkela", "Sambalpur", "Balasore", "Bargarh", "Dhenkanal", "Jeypore", "Kendrapara",
    "Puducherry", "Karaikal", "Mahe", "Yanam",
    "Jaipur", "Udaipur", "Jodhpur", "Kota", "Ajmer", "Bikaner", "Alwar", "Bhilwara", "Sikar", "Chittorgarh",
    "Gangtok", "Namchi", "Mangan", "Rangpo", "Jorethang", "Rhenock", "Singtam", "Chungthang", "Lachung",
    "Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Tirunelveli", "Erode", "Dindigul", "Vellore", "Thanjavur",
    "Hyderabad", "Warangal", "Khammam", "Karimnagar", "Nizamabad", "Mahabubnagar", "Ramagundam", "Adilabad", "Nalgonda",
    "Agartala", "Udaipur", "Dharmanagar", "Ambassa", "Kailashahar", "Belonia", "Sabroom", "Kanchanpur", "Jolaibari", "Melaghar",
    "Lucknow", "Kanpur", "Varanasi", "Agra", "Meerut", "Allahabad", "Bareilly", "Ghaziabad", "Aligarh", "Moradabad",
    "Dehradun", "Haridwar", "Nainital", "Rishikesh", "Roorkee", "Haldwani", "Ramnagar", "Kashipur", "Pauri", "Rudrapur",
    "Kolkata", "Howrah", "Durgapur", "Asansol", "Siliguri", "Jalpaiguri", "Kharagpur", "Malda", "Bardhaman", "Naihati"
];

// Auto-suggest
cityInput.addEventListener('input', () => {
    const value = cityInput.value.trim().toLowerCase();
    const suggestions = cityList.filter(city =>
        city.toLowerCase().startsWith(value) && value.length > 0
    );
    showSuggestions(suggestions);
});

function showSuggestions(suggestions) {
    let suggestionBox = document.getElementById('suggestionBox');
    if (!suggestionBox) {
        suggestionBox = document.createElement('div');
        suggestionBox.id = 'suggestionBox';
        suggestionBox.className = 'suggestion-box';
        cityInput.parentNode.appendChild(suggestionBox);
    }
    suggestionBox.innerHTML = '';
    suggestions.forEach(city => {
        const div = document.createElement('div');
        div.textContent = city;
        div.addEventListener('click', () => {
            cityInput.value = city;
            suggestionBox.innerHTML = '';
            getWeather(city);
        });
        suggestionBox.appendChild(div);
    });

    if (suggestions.length === 0) suggestionBox.innerHTML = '';
}

// Search button
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) getWeather(city);
});

// Fetch weather
async function getWeather(city) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        const data = await response.json();

        if (data.cod === "404") {
            weatherInfo.style.display = 'block';
            weatherInfo.innerHTML = `<p>City not found!</p>`;
            document.body.style.background = 'linear-gradient(to right, #ff5f6d, #ffc371)';
            return;
        }

        weatherInfo.style.display = 'block';
        weatherInfo.innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Feels like: ${data.main.feels_like} °C</p>
            <p>Weather: ${data.weather[0].main} - ${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Pressure: ${data.main.pressure} hPa</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
            <p>Cloudiness: ${data.clouds.all}%</p>
        `;

        // Change background based on weather
        const weather = data.weather[0].main.toLowerCase();
        if (weather.includes('cloud')) document.body.style.background = 'linear-gradient(to right, #bdc3c7, #2c3e50)';
        else if (weather.includes('rain')) document.body.style.background = 'linear-gradient(to right, #4e54c8, #8f94fb)';
        else if (weather.includes('clear')) document.body.style.background = 'linear-gradient(to right, #56ccf2, #2f80ed)';
        else if (weather.includes('snow')) document.body.style.background = 'linear-gradient(to right, #83a4d4, #b6fbff)';
        else if (weather.includes('thunderstorm')) document.body.style.background = 'linear-gradient(to right, #141e30, #243b55)';
        else document.body.style.background = 'linear-gradient(to right, #2980b9, #6dd5fa)';

    } catch (error) {
        weatherInfo.style.display = 'block';
        weatherInfo.innerHTML = `<p>Something went wrong. Try again!</p>`;
        document.body.style.background = 'linear-gradient(to right, #ff5f6d, #ffc371)';
    }
}