/* ==========================================================================
   Pluvia Concepts Simulator Logic
   Engine: JavaScript State & Simulation Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------------
    // 1. STATE & DATABASES
    // ----------------------------------------------------------------------
    const districts = {
        'sub-utara': {
            id: 'sub-utara',
            name: 'Bogor Utara',
            coords: 'Lat: -6.5584, Lon: 106.8061',
            lat: -6.5584,
            lon: 106.8061,
            weather: 'sunny', // Default starting weather
            routes: {
                'kebun-raya': [
                    {
                        name: 'Angkot 09 (Baranangsiang - Ciparigi)',
                        duration: '18 min',
                        isSheltered: false,
                        steps: ['Utara', 'Tengah'],
                        exposure: 0, // dynamic
                        shelteredRatio: '35%',
                        notes: 'Rute cepat langsung menyusuri jalan arteri, tanpa naungan atap transit.'
                    },
                    {
                        name: 'Pluvia Sheltered Path (08 + Underpass)',
                        duration: '22 min',
                        isSheltered: true,
                        steps: ['Utara', 'Tengah (Stasiun)'],
                        exposure: 0, // dynamic
                        shelteredRatio: '92%',
                        notes: 'Menggunakan koridor penghubung beratap dan pemberhentian dekat JPO.'
                    }
                ],
                'baranangsiang': [
                    {
                        name: 'Angkot 09 (Direct)',
                        duration: '12 min',
                        isSheltered: false,
                        steps: ['Utara', 'Timur'],
                        exposure: 0,
                        shelteredRatio: '40%',
                        notes: 'Menyusuri Pajajaran tanpa perlindungan penyeberangan.'
                    },
                    {
                        name: 'Pluvia Covered Bus Stop Route',
                        duration: '15 min',
                        isSheltered: true,
                        steps: ['Utara', 'Timur (Terminal)'],
                        exposure: 0,
                        shelteredRatio: '88%',
                        notes: 'Transit di halte terintegrasi dengan kanopi pelindung hujan.'
                    }
                ],
                'bunderan-yasmin': [
                    {
                        name: 'Angkot 16 (Bubulak - Ciparigi)',
                        duration: '24 min',
                        isSheltered: false,
                        steps: ['Utara', 'Tanah Sareal'],
                        exposure: 0,
                        shelteredRatio: '20%',
                        notes: 'Sering terjadi hambatan genangan air di kawasan Sholeh Iskandar.'
                    },
                    {
                        name: 'Pluvia Flyover Transit',
                        duration: '28 min',
                        isSheltered: true,
                        steps: ['Utara', 'Tanah Sareal'],
                        exposure: 0,
                        shelteredRatio: '85%',
                        notes: 'Jalur alternatif melewati area bawah flyover berteduh.'
                    }
                ]
            }
        },
        'sub-tengah': {
            id: 'sub-tengah',
            name: 'Bogor Tengah',
            coords: 'Lat: -6.5944, Lon: 106.7972',
            lat: -6.5944,
            lon: 106.7972,
            weather: 'rain', // Starts raining in Tengah
            routes: {
                'kebun-raya': [
                    {
                        name: 'Jalan Kaki Langsung (Pedestrian)',
                        duration: '8 min',
                        isSheltered: false,
                        steps: ['Tengah'],
                        exposure: 0,
                        shelteredRatio: '15%',
                        notes: 'Jalur trotoar terbuka langsung tanpa kanopi.'
                    },
                    {
                        name: 'Pluvia Canopy Walkway',
                        duration: '11 min',
                        isSheltered: true,
                        steps: ['Tengah'],
                        exposure: 0,
                        shelteredRatio: '95%',
                        notes: 'Menggunakan jalur beratap kanopi di sepanjang Kebun Raya.'
                    }
                ],
                'baranangsiang': [
                    {
                        name: 'Angkot 03 (Bubulak - Baranangsiang)',
                        duration: '10 min',
                        isSheltered: false,
                        steps: ['Tengah', 'Timur'],
                        exposure: 0,
                        shelteredRatio: '30%',
                        notes: 'Transit langsung di pinggir jalan terbuka.'
                    },
                    {
                        name: 'Pluvia Mall-Transit Connection',
                        duration: '14 min',
                        isSheltered: true,
                        steps: ['Tengah', 'Timur'],
                        exposure: 0,
                        shelteredRatio: '90%',
                        notes: 'Jalur transit terlindung melalui lorong stasiun & mal.'
                    }
                ],
                'bunderan-yasmin': [
                    {
                        name: 'Angkot 07 (Merdeka - Ciparigi)',
                        duration: '20 min',
                        isSheltered: false,
                        steps: ['Tengah', 'Tanah Sareal'],
                        exposure: 0,
                        shelteredRatio: '25%',
                        notes: 'Melewati ruas rawan cipratan air saat hujan lebat.'
                    },
                    {
                        name: 'Pluvia Sheltered Corridor Route',
                        duration: '23 min',
                        isSheltered: true,
                        steps: ['Tengah', 'Tanah Sareal'],
                        exposure: 0,
                        shelteredRatio: '80%',
                        notes: 'Jalur aman melingkar dengan halte terproteksi.'
                    }
                ]
            }
        },
        'sub-timur': {
            id: 'sub-timur',
            name: 'Bogor Timur',
            coords: 'Lat: -6.6022, Lon: 106.8208',
            lat: -6.6022,
            lon: 106.8208,
            weather: 'drizzle', // Starts with drizzle
            routes: {
                'kebun-raya': [
                    {
                        name: 'Angkot 02 (Sukasari - Bubulak)',
                        duration: '12 min',
                        isSheltered: false,
                        steps: ['Timur', 'Tengah'],
                        exposure: 0,
                        shelteredRatio: '30%',
                        notes: 'Jalur cepat namun halte transit tanpa atap.'
                    },
                    {
                        name: 'Pluvia Underpass Route',
                        duration: '15 min',
                        isSheltered: true,
                        steps: ['Timur', 'Tengah'],
                        exposure: 0,
                        shelteredRatio: '85%',
                        notes: 'Melewati halte berteduh dan jembatan penyeberangan tertutup.'
                    }
                ],
                'baranangsiang': [
                    {
                        name: 'Jalan Kaki Langsung',
                        duration: '6 min',
                        isSheltered: false,
                        steps: ['Timur'],
                        exposure: 0,
                        shelteredRatio: '10%',
                        notes: 'Jalur trotoar terbuka.'
                    },
                    {
                        name: 'Pluvia Covered Bus Stop Route',
                        duration: '9 min',
                        isSheltered: true,
                        steps: ['Timur'],
                        exposure: 0,
                        shelteredRatio: '95%',
                        notes: 'Menggunakan kanopi terminal Baranangsiang.'
                    }
                ],
                'bunderan-yasmin': [
                    {
                        name: 'Angkot 03 + Angkot 16',
                        duration: '28 min',
                        isSheltered: false,
                        steps: ['Timur', 'Tengah', 'Tanah Sareal'],
                        exposure: 0,
                        shelteredRatio: '20%',
                        notes: 'Dua kali transit di terminal terbuka.'
                    },
                    {
                        name: 'Pluvia Sheltered Dual-Transit',
                        duration: '32 min',
                        isSheltered: true,
                        steps: ['Timur', 'Tengah', 'Tanah Sareal'],
                        exposure: 0,
                        shelteredRatio: '85%',
                        notes: 'Transit ganda terproteksi di dalam terminal stasiun beratap.'
                    }
                ]
            }
        },
        'sub-barat': {
            id: 'sub-barat',
            name: 'Bogor Barat',
            coords: 'Lat: -6.5898, Lon: 106.7725',
            lat: -6.5898,
            lon: 106.7725,
            weather: 'storm', // Starts with storm
            routes: {
                'kebun-raya': [
                    {
                        name: 'Angkot 03 (Bubulak - Baranangsiang)',
                        duration: '22 min',
                        isSheltered: false,
                        steps: ['Barat', 'Tengah'],
                        exposure: 0,
                        shelteredRatio: '35%',
                        notes: 'Jalanan padat rawan genangan.'
                    },
                    {
                        name: 'Pluvia High-Ground Sheltered',
                        duration: '26 min',
                        isSheltered: true,
                        steps: ['Barat', 'Tengah'],
                        exposure: 0,
                        shelteredRatio: '90%',
                        notes: 'Jalur bebas genangan dengan transit kanopi penuh.'
                    }
                ],
                'baranangsiang': [
                    {
                        name: 'Angkot 03 (Direct)',
                        duration: '25 min',
                        isSheltered: false,
                        steps: ['Barat', 'Tengah', 'Timur'],
                        exposure: 0,
                        shelteredRatio: '30%',
                        notes: 'Jalur arteri terbuka penuh.'
                    },
                    {
                        name: 'Pluvia Covered Bus Stop Route',
                        duration: '29 min',
                        isSheltered: true,
                        steps: ['Barat', 'Tengah', 'Timur'],
                        exposure: 0,
                        shelteredRatio: '85%',
                        notes: 'Melewati pemberhentian dalam stasiun beratap tinggi.'
                    }
                ],
                'bunderan-yasmin': [
                    {
                        name: 'Angkot 16 Direct',
                        duration: '15 min',
                        isSheltered: false,
                        steps: ['Barat', 'Tanah Sareal'],
                        exposure: 0,
                        shelteredRatio: '25%',
                        notes: 'Rawan genangan di jembatan penyeberangan.'
                    },
                    {
                        name: 'Pluvia Flyover Transit',
                        duration: '18 min',
                        isSheltered: true,
                        steps: ['Barat', 'Tanah Sareal'],
                        exposure: 0,
                        shelteredRatio: '88%',
                        notes: 'Menggunakan jalur bawah flyover terlindung badai.'
                    }
                ]
            }
        },
        'sub-selatan': {
            id: 'sub-selatan',
            name: 'Bogor Selatan',
            coords: 'Lat: -6.6264, Lon: 106.8078',
            lat: -6.6264,
            lon: 106.8078,
            weather: 'drizzle',
            routes: {
                'kebun-raya': [
                    {
                        name: 'Angkot 02 (Sukasari - Bubulak)',
                        duration: '14 min',
                        isSheltered: false,
                        steps: ['Selatan', 'Tengah'],
                        exposure: 0,
                        shelteredRatio: '30%',
                        notes: 'Ruas jalur sempit dan terbuka.'
                    },
                    {
                        name: 'Pluvia Canopy Walkway',
                        duration: '17 min',
                        isSheltered: true,
                        steps: ['Selatan', 'Tengah'],
                        exposure: 0,
                        shelteredRatio: '88%',
                        notes: 'Jalur bertenda kanopi interkoneksi pejalan kaki.'
                    }
                ],
                'baranangsiang': [
                    {
                        name: 'Angkot 02 + Angkot 09',
                        duration: '18 min',
                        isSheltered: false,
                        steps: ['Selatan', 'Tengah', 'Timur'],
                        exposure: 0,
                        shelteredRatio: '25%',
                        notes: 'Dua kali transit di area terbuka.'
                    },
                    {
                        name: 'Pluvia Sheltered Connection',
                        duration: '22 min',
                        isSheltered: true,
                        steps: ['Selatan', 'Tengah', 'Timur'],
                        exposure: 0,
                        shelteredRatio: '85%',
                        notes: 'Transit aman terproteksi di selasar pertokoan beratap.'
                    }
                ],
                'bunderan-yasmin': [
                    {
                        name: 'Angkot 02 + Angkot 16',
                        duration: '30 min',
                        isSheltered: false,
                        steps: ['Selatan', 'Tengah', 'Tanah Sareal'],
                        exposure: 0,
                        shelteredRatio: '20%',
                        notes: 'Perjalanan panjang melewati titik rawan genangan.'
                    },
                    {
                        name: 'Pluvia Flyover Transit',
                        duration: '35 min',
                        isSheltered: true,
                        steps: ['Selatan', 'Tengah', 'Tanah Sareal'],
                        exposure: 0,
                        shelteredRatio: '80%',
                        notes: 'Menerapkan rute melingkar dengan kanopi halte terpadu.'
                    }
                ]
            }
        },
        'sub-tanah-sareal': {
            id: 'sub-tanah-sareal',
            name: 'Tanah Sareal',
            coords: 'Lat: -6.5615, Lon: 106.7786',
            lat: -6.5615,
            lon: 106.7786,
            weather: 'sunny',
            routes: {
                'kebun-raya': [
                    {
                        name: 'Angkot 07 (Ciparigi - Merdeka)',
                        duration: '16 min',
                        isSheltered: false,
                        steps: ['Tanah Sareal', 'Tengah'],
                        exposure: 0,
                        shelteredRatio: '30%',
                        notes: 'Menyeberang jalan arteri tanpa atap penyeberangan.'
                    },
                    {
                        name: 'Pluvia Underpass Route',
                        duration: '20 min',
                        isSheltered: true,
                        steps: ['Tanah Sareal', 'Tengah'],
                        exposure: 0,
                        shelteredRatio: '90%',
                        notes: 'Melewati penyeberangan JPO tertutup kaca dan halte beratap.'
                    }
                ],
                'baranangsiang': [
                    {
                        name: 'Angkot 16 + Angkot 03',
                        duration: '25 min',
                        isSheltered: false,
                        steps: ['Tanah Sareal', 'Tengah', 'Timur'],
                        exposure: 0,
                        shelteredRatio: '25%',
                        notes: 'Tingkat kebasahan tinggi saat transit di jalan raya.'
                    },
                    {
                        name: 'Pluvia Mall-Transit Route',
                        duration: '29 min',
                        isSheltered: true,
                        steps: ['Tanah Sareal', 'Tengah', 'Timur'],
                        exposure: 0,
                        shelteredRatio: '85%',
                        notes: 'Lokasi transit memanfaatkan lobbi gedung berteduh.'
                    }
                ],
                'bunderan-yasmin': [
                    {
                        name: 'Jalan Kaki Langsung',
                        duration: '7 min',
                        isSheltered: false,
                        steps: ['Tanah Sareal'],
                        exposure: 0,
                        shelteredRatio: '15%',
                        notes: 'Jalan pedestrian terbuka.'
                    },
                    {
                        name: 'Pluvia Flyover Transit',
                        duration: '10 min',
                        isSheltered: true,
                        steps: ['Tanah Sareal'],
                        exposure: 0,
                        shelteredRatio: '95%',
                        notes: 'Mengarahkan melalui terowongan pejalan kaki terpadu.'
                    }
                ]
            }
        }
    };

    const weatherPresets = {
        sunny: {
            temp: '30°C',
            label: 'Cerah Benderang',
            icon: '☀️',
            precipProb: '10%',
            precipVal: 10,
            intensity: '0 mm/h',
            humidity: '72%',
            wind: '10 km/h',
            chartBars: [4, 4, 3, 2, 2, 3],
            desc: 'Langit cerah. Kondisi aman untuk beraktivitas luar ruangan.'
        },
        drizzle: {
            temp: '26°C',
            label: 'Gerimis Berawan',
            icon: '🌦️',
            precipProb: '45%',
            precipVal: 45,
            intensity: '4.2 mm/h',
            humidity: '88%',
            wind: '14 km/h',
            chartBars: [15, 20, 28, 30, 22, 18],
            desc: 'Gerimis ringan lokal. Disarankan membawa payung saku.'
        },
        rain: {
            temp: '24°C',
            label: 'Hujan Lebat',
            icon: '🌧️',
            precipProb: '85%',
            precipVal: 85,
            intensity: '28.5 mm/h',
            humidity: '94%',
            wind: '22 km/h',
            chartBars: [55, 68, 80, 75, 60, 50],
            desc: 'Hujan lebat disertai angin. Gunakan Rute Teduh Pluvia!'
        },
        storm: {
            temp: '23°C',
            label: 'Badai Petir',
            icon: '⛈️',
            precipProb: '98%',
            precipVal: 98,
            intensity: '56.0 mm/h',
            humidity: '98%',
            wind: '32 km/h',
            chartBars: [85, 95, 100, 90, 80, 75],
            desc: 'Badai & Kilat ekstrem. Berteduhlah segera di transit shelter terdekat!'
        }
    };

    let activeDistrictId = 'sub-utara';

    // ----------------------------------------------------------------------
    // 2. DOM ELEMENT CACHING
    // ----------------------------------------------------------------------
    const activeDistrictNameEl = document.getElementById('active-district-name');
    const activeDistrictCoordsEl = document.getElementById('active-district-coords');
    
    // Preset Buttons
    const btnSunny = document.getElementById('btn-sunny');
    const btnDrizzle = document.getElementById('btn-drizzle');
    const btnRain = document.getElementById('btn-rain');
    const btnStorm = document.getElementById('btn-storm');
    const presetButtons = [btnSunny, btnDrizzle, btnRain, btnStorm];

    // iPhone Elements
    const iphoneRainOverlay = document.getElementById('iphone-rain-overlay');
    const iphoneFlashOverlay = document.getElementById('iphone-flash-overlay');
    const dynamicIsland = document.getElementById('dynamic-island');
    const islandEmoji = dynamicIsland.querySelector('.island-emoji');
    const islandText = dynamicIsland.querySelector('.island-text');
    
    const iphoneWeatherIcon = document.getElementById('iphone-weather-icon');
    const iphoneWeatherTemp = document.getElementById('iphone-weather-temp');
    const iphoneWeatherCondition = document.getElementById('iphone-weather-condition');
    const iphoneWeatherLoc = document.getElementById('iphone-weather-loc');
    
    const statPrecipProb = document.getElementById('stat-precip-prob');
    const statPrecipIntensity = document.getElementById('stat-precip-intensity');
    const statHumidity = document.getElementById('stat-humidity');
    const statWind = document.getElementById('stat-wind');
    const iphoneForecastAlert = document.getElementById('iphone-forecast-alert');
    const precipChartBarsContainer = document.getElementById('precip-chart-bars');

    const routeOriginEl = document.getElementById('route-origin');
    const destinationSelect = document.getElementById('route-destination-select');
    const routesListContainer = document.getElementById('routes-list');

    // Apple Watch Elements
    const watchLocEl = document.getElementById('watch-loc');
    const watchStatusEl = document.getElementById('watch-status');
    const watchPrecipRing = document.getElementById('watch-precip-ring');
    const watchPrecipVal = document.getElementById('watch-precip-val');
    const watchAngkotRoute = document.getElementById('watch-angkot-route');
    const watchHapticBtn = document.getElementById('watch-haptic-btn');
    const watchScreen = document.querySelector('.watch-screen');

    // Widget Elements
    const widgetS = document.getElementById('widget-s');
    const widgetM = document.getElementById('widget-m');
    const widgetSPrecip = document.getElementById('widget-s-precip');
    const widgetSPrecipText = document.getElementById('widget-s-precip-text');
    const widgetMDistrict = document.getElementById('widget-m-district');
    const widgetMDesc = document.getElementById('widget-m-desc');
    const widgetMCoords = document.getElementById('widget-m-coords');
    const widgetMRing = document.getElementById('widget-m-ring');
    const widgetMPrecipVal = document.getElementById('widget-m-precip-val');
    const widgetMAngkot = document.getElementById('widget-m-angkot');

    // Map Paths
    const districtPaths = document.querySelectorAll('.map-district');

    // Tab Items
    const tabWeatherBtn = document.getElementById('tab-weather-btn');
    const tabAngkotBtn = document.getElementById('tab-angkot-btn');
    const barWeatherTab = document.getElementById('bar-weather-tab');
    const barAngkotTab = document.getElementById('bar-angkot-tab');
    const tabWeatherContent = document.getElementById('tab-weather-content');
    const tabAngkotContent = document.getElementById('tab-angkot-content');

    // ----------------------------------------------------------------------
    // 3. EVENT HANDLERS & NAVIGATION
    // ----------------------------------------------------------------------
    
    // Tab switching inside simulated iPhone
    function switchTab(target) {
        if (target === 'weather') {
            tabWeatherBtn.classList.add('active');
            tabAngkotBtn.classList.remove('active');
            barWeatherTab.classList.add('active');
            barAngkotTab.classList.remove('active');
            tabWeatherContent.classList.add('active');
            tabAngkotContent.classList.remove('active');
        } else {
            tabWeatherBtn.classList.remove('active');
            tabAngkotBtn.classList.add('active');
            barWeatherTab.classList.remove('active');
            barAngkotTab.classList.add('active');
            tabWeatherContent.classList.remove('active');
            tabAngkotContent.classList.add('active');
        }
    }

    tabWeatherBtn.addEventListener('click', () => switchTab('weather'));
    barWeatherTab.addEventListener('click', () => switchTab('weather'));
    tabAngkotBtn.addEventListener('click', () => switchTab('angkot'));
    barAngkotTab.addEventListener('click', () => switchTab('angkot'));

    // SVG Map Clicks
    districtPaths.forEach(path => {
        path.addEventListener('click', () => {
            districtPaths.forEach(p => p.classList.remove('active'));
            path.classList.add('active');
            
            activeDistrictId = path.id;
            updateAppView();
            triggerDynamicIslandNotification();
        });
    });

    // Preset Button Clicks
    presetButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const weatherType = btn.getAttribute('data-weather');
            districts[activeDistrictId].weather = weatherType;
            
            presetButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Visual updates
            updateDistrictMapColor(activeDistrictId, weatherType);
            updateAppView();
            triggerDynamicIslandNotification();
        });
    });

    // Dynamic Island Ripple Effect
    function triggerDynamicIslandNotification() {
        const activeDistrict = districts[activeDistrictId];
        const weather = weatherPresets[activeDistrict.weather];
        
        dynamicIsland.classList.add('expanded');
        islandEmoji.textContent = weather.icon;
        islandText.textContent = `${activeDistrict.name}: ${weather.label}`;

        setTimeout(() => {
            dynamicIsland.classList.remove('expanded');
        }, 3200);
    }

    // Initialize Map path colors representing starting weather
    function initMapColors() {
        Object.keys(districts).forEach(id => {
            const district = districts[id];
            updateDistrictMapColor(id, district.weather);
        });
    }

    function updateDistrictMapColor(id, weather) {
        const path = document.getElementById(id);
        if (!path) return;
        
        // Remove existing class triggers
        path.style.fill = '';
        
        // Custom interactive fill overlays based on district weather state
        switch (weather) {
            case 'sunny':
                path.style.fill = 'rgba(234, 179, 8, 0.08)';
                break;
            case 'drizzle':
                path.style.fill = 'rgba(56, 189, 248, 0.2)';
                break;
            case 'rain':
                path.style.fill = 'rgba(59, 130, 246, 0.35)';
                break;
            case 'storm':
                path.style.fill = 'rgba(139, 92, 246, 0.4)';
                break;
        }
    }

    // ----------------------------------------------------------------------
    // 4. THE CORE UPDATE ENGINE (REACTS LIVE)
    // ----------------------------------------------------------------------
    function updateAppView() {
        const district = districts[activeDistrictId];
        const weather = weatherPresets[district.weather];

        // 1. Sandbox Header Update
        activeDistrictNameEl.textContent = district.name;
        activeDistrictCoordsEl.textContent = district.coords;

        // Toggle active preset button in sidebar panel
        presetButtons.forEach(b => {
            if (b.getAttribute('data-weather') === district.weather) {
                b.classList.add('active');
            } else {
                b.classList.remove('active');
            }
        });

        // 2. iPhone Screens Update
        iphoneWeatherIcon.textContent = weather.icon;
        iphoneWeatherTemp.textContent = weather.temp;
        iphoneWeatherCondition.textContent = weather.label;
        iphoneWeatherLoc.textContent = `Kec. ${district.name}`;

        statPrecipProb.textContent = weather.precipProb;
        statPrecipIntensity.textContent = weather.intensity;
        statHumidity.textContent = weather.humidity;
        statWind.textContent = weather.wind;

        // Interactive Alert messages
        if (district.weather === 'sunny') {
            iphoneForecastAlert.textContent = 'Langit aman di area Anda selama 60 menit kedepan.';
            iphoneRainOverlay.className = 'rain-overlay';
            iphoneFlashOverlay.className = 'flash-overlay';
        } else if (district.weather === 'drizzle') {
            iphoneForecastAlert.textContent = 'Gerimis tipis terdeteksi. Berjalan kaki masih aman, tapi sediakan payung.';
            iphoneRainOverlay.className = 'rain-overlay active';
            iphoneFlashOverlay.className = 'flash-overlay';
        } else if (district.weather === 'rain') {
            iphoneForecastAlert.textContent = '⚠️ Hujan lebat! Risiko basah sangat tinggi. Sangat disarankan mengambil Rute Teduh Pluvia.';
            iphoneRainOverlay.className = 'rain-overlay active heavy';
            iphoneFlashOverlay.className = 'flash-overlay';
        } else if (district.weather === 'storm') {
            iphoneForecastAlert.textContent = '⛈️ Badai petir & hujan ekstrem! Hindari area terbuka. Disarankan segera berteduh.';
            iphoneRainOverlay.className = 'rain-overlay active heavy';
            iphoneFlashOverlay.className = 'flash-overlay active';
        }

        // Draw Line Chart bars reflecting WeatherKit metrics
        precipChartBarsContainer.innerHTML = '';
        weather.chartBars.forEach(heightPercent => {
            const bar = document.createElement('div');
            bar.className = 'chart-bar';
            bar.style.height = `${heightPercent}%`;
            
            if (heightPercent > 70) {
                bar.classList.add('extreme-precip');
            } else if (heightPercent > 35) {
                bar.classList.add('high-precip');
            }
            precipChartBarsContainer.appendChild(bar);
        });

        // Update Routing inputs & outputs
        routeOriginEl.textContent = `Kec. ${district.name}`;
        calculateAndRenderRoutes();

        // 3. Apple Watch Ultra Updates
        watchLocEl.textContent = district.name.replace('Bogor ', 'Bgr ');
        watchStatusEl.textContent = weather.label;
        watchPrecipVal.textContent = weather.precipProb;

        // Circular Gauge calculations: stroke-dashoffset = circumference - (percent / 100 * circumference)
        // Circumference = 2 * Math.PI * r = 2 * 3.14159 * 28 = 175.92
        const circleCircumference = 175.92;
        const valNumeric = parseInt(weather.precipProb);
        const dashOffset = circleCircumference - (valNumeric / 100 * circleCircumference);
        watchPrecipRing.style.strokeDashoffset = dashOffset;

        // Apple watch ring colors
        if (district.weather === 'sunny') {
            watchPrecipRing.style.stroke = '#10b981';
        } else if (district.weather === 'drizzle') {
            watchPrecipRing.style.stroke = '#38bdf8';
        } else if (district.weather === 'rain') {
            watchPrecipRing.style.stroke = '#eab308';
        } else {
            watchPrecipRing.style.stroke = '#ef4444';
        }

        // Watch nearby angkot stop label
        if (district.weather === 'sunny' || district.weather === 'drizzle') {
            watchAngkotRoute.textContent = 'Angkot 02 -> Jalan Terbuka';
        } else {
            watchAngkotRoute.textContent = 'Transit Halte 02 (Teduh)';
        }

        // 4. SwiftUI Home Screen Widgets Live Reaction
        // Widget class states for style backgrounds
        widgetS.className = 'widget-card widget-small';
        widgetM.className = 'widget-card widget-medium';
        
        widgetS.classList.add(`widget-state-${district.weather}`);
        widgetM.classList.add(`widget-state-${district.weather}`);

        // Update Small widget stats
        const widgetSTemp = widgetS.querySelector('.widget-temp');
        const widgetSDistrict = widgetS.querySelector('.widget-district-label');
        const widgetSStatus = widgetS.querySelector('.widget-precip-status');
        
        widgetSTemp.textContent = weather.temp;
        widgetSDistrict.textContent = district.name;
        widgetSStatus.textContent = weather.label;
        widgetSPrecip.style.width = weather.precipProb;
        widgetSPrecipText.textContent = weather.precipProb;
        
        if (district.weather === 'sunny') {
            widgetSPrecip.style.backgroundColor = '#10b981';
        } else if (district.weather === 'drizzle') {
            widgetSPrecip.style.backgroundColor = '#38bdf8';
        } else if (district.weather === 'rain') {
            widgetSPrecip.style.backgroundColor = '#fbbf24';
        } else {
            widgetSPrecip.style.backgroundColor = '#ef4444';
        }

        // Update Medium Widget stats
        widgetMDistrict.textContent = district.name;
        widgetMCoords.textContent = `GPS: ${district.lat.toFixed(4)}, ${district.lon.toFixed(4)}`;
        widgetMPrecipVal.textContent = weather.precipProb;
        
        // Circle ring on Medium Widget (circumference = 150.79 for r=24)
        const mediumRingCircumference = 150.79;
        const mediumDashOffset = mediumRingCircumference - (valNumeric / 100 * mediumRingCircumference);
        widgetMRing.style.strokeDashoffset = mediumDashOffset;

        if (district.weather === 'sunny') {
            widgetMDesc.textContent = 'Aman dari hujan lebat 60 mnt kedepan.';
            widgetMRing.style.stroke = '#10b981';
            widgetMAngkot.innerHTML = '<span>🟢 Rute Angkot Terdekat: Terang (100% Nyaman)</span>';
        } else if (district.weather === 'drizzle') {
            widgetMDesc.textContent = 'Gerimis tipis di sekitar area koordinat Anda.';
            widgetMRing.style.stroke = '#38bdf8';
            widgetMAngkot.innerHTML = '<span>🟡 Rute Angkot Terdekat: Sedikit Basah</span>';
        } else if (district.weather === 'rain') {
            widgetMDesc.textContent = '⚠️ Hujan Lebat terdeteksi di koordinat Anda!';
            widgetMRing.style.stroke = '#fbbf24';
            widgetMAngkot.innerHTML = '<span>🔵 Rekomendasi Rute: Pluvia Rute Teduh Aktif</span>';
        } else {
            widgetMDesc.textContent = '⛈️ Badai Petir Ekstrem! Berteduhlah segera!';
            widgetMRing.style.stroke = '#ef4444';
            widgetMAngkot.innerHTML = '<span>🔴 Peringatan: Akses Terbuka Sangat Basah!</span>';
        }
    }

    // ----------------------------------------------------------------------
    // 5. ANGKOT ROUTE SOLVER (SOLVES LIVE WEATHER HAZARDS)
    // ----------------------------------------------------------------------
    function calculateAndRenderRoutes() {
        const district = districts[activeDistrictId];
        const destKey = destinationSelect.value;
        const routes = district.routes[destKey];
        
        if (!routes) return;
        
        routesListContainer.innerHTML = '';
        
        routes.forEach((route, index) => {
            // Live calculate environmental wetness/exposure depending on dynamic weather states
            // of the sub-districts this route passes through.
            let highestWeatherSeverity = 0; // 0: sunny, 1: drizzle, 2: rain, 3: storm
            
            route.steps.forEach(stepName => {
                // Find subdistrict ID from name mapping
                let stepId = 'sub-utara';
                if (stepName.includes('Tengah')) stepId = 'sub-tengah';
                else if (stepName.includes('Timur')) stepId = 'sub-timur';
                else if (stepName.includes('Barat')) stepId = 'sub-barat';
                else if (stepName.includes('Selatan')) stepId = 'sub-selatan';
                else if (stepName.includes('Sareal')) stepId = 'sub-tanah-sareal';
                
                const stepDistrict = districts[stepId];
                let severity = 0;
                if (stepDistrict.weather === 'drizzle') severity = 1;
                else if (stepDistrict.weather === 'rain') severity = 2;
                else if (stepDistrict.weather === 'storm') severity = 3;
                
                if (severity > highestWeatherSeverity) {
                    highestWeatherSeverity = severity;
                }
            });

            // Calculate Exposure Percentage dynamically
            let calculatedExposure = 0;
            if (highestWeatherSeverity === 1) {
                calculatedExposure = route.isSheltered ? 8 : 28;
            } else if (highestWeatherSeverity === 2) {
                calculatedExposure = route.isSheltered ? 12 : 72;
            } else if (highestWeatherSeverity === 3) {
                calculatedExposure = route.isSheltered ? 15 : 95;
            } else {
                calculatedExposure = 0;
            }
            
            // Build route element card
            const routeCard = document.createElement('div');
            routeCard.className = `route-card ${route.isSheltered ? 'sheltered-path' : 'standard-path'}`;
            if (index === 0 && highestWeatherSeverity < 2) {
                routeCard.classList.add('active'); // Default fastest when sunny
            } else if (index === 1 && highestWeatherSeverity >= 2) {
                routeCard.classList.add('active'); // Recommended sheltered active in bad weather
            }

            // Generate Badge Layout HTML
            let badgesHtml = '';
            if (!route.isSheltered) {
                badgesHtml += `<span class="badge badge-fast">⚡ Tercepat</span>`;
                if (calculatedExposure > 50) {
                    badgesHtml += `<span class="badge badge-exposed">⚠️ Sangat Basah (${calculatedExposure}%)</span>`;
                } else if (calculatedExposure > 0) {
                    badgesHtml += `<span class="badge badge-exposed">🌧️ Basah (${calculatedExposure}%)</span>`;
                }
            } else {
                badgesHtml += `<span class="badge badge-dry">🛡️ Pluvia Teduh (${route.shelteredRatio} Shelter)</span>`;
                if (highestWeatherSeverity >= 2) {
                    badgesHtml += `<span class="badge badge-fast" style="background: rgba(16, 185, 129, 0.2); color: #34d399;">🌟 Direkomendasikan</span>`;
                }
            }

            // Generate step arrow visualization
            let stepsHtml = '';
            route.steps.forEach((step, idx) => {
                stepsHtml += `<span class="route-step-node">${step}</span>`;
                if (idx < route.steps.length - 1) {
                    stepsHtml += `<span class="route-step-arrow">➔</span>`;
                }
            });

            routeCard.innerHTML = `
                <div class="route-card-header">
                    <span class="route-name">${route.name}</span>
                    <span class="route-duration">${route.duration}</span>
                </div>
                <div class="route-badges">
                    ${badgesHtml}
                </div>
                <p class="story-text" style="font-size: 10px; color: var(--text-secondary); margin: 8px 0 0;">
                    ${route.notes}
                </p>
                <div class="route-steps-flow">
                    <span style="font-size: 8px; color: var(--text-muted); text-transform: uppercase; margin-right: 4px;">RUTE:</span>
                    ${stepsHtml}
                </div>
            `;
            
            // Allow selecting a route card manually
            routeCard.addEventListener('click', () => {
                const siblingCards = routesListContainer.querySelectorAll('.route-card');
                siblingCards.forEach(c => c.classList.remove('active'));
                routeCard.classList.add('active');
            });

            routesListContainer.appendChild(routeCard);
        });
    }

    destinationSelect.addEventListener('change', calculateAndRenderRoutes);

    // ----------------------------------------------------------------------
    // 6. SYNTHESIZED watchOS EMERGENCY HAPTIC ALARM CHIME
    // ----------------------------------------------------------------------
    // Generates a dynamic notification alarm using browser's AudioContext
    let audioCtx = null;

    function playHapticNotificationSound() {
        try {
            // Instantiate AudioContext on demand
            if (!audioCtx) {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }

            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }

            // Play nice, rapid sci-fi notification ticks
            const now = audioCtx.currentTime;
            
            // Harmonic chime beep 1
            triggerBeep(880, now, 0.15);
            // Harmonic chime beep 2
            triggerBeep(1320, now + 0.12, 0.2);
            // Harmonic chime beep 3
            triggerBeep(1760, now + 0.24, 0.3);

        } catch (e) {
            console.warn('Audio Context is disabled or blocked by browser policies: ', e);
        }
    }

    function triggerBeep(frequency, startTime, duration) {
        if (!audioCtx) return;

        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(frequency, startTime);
        
        // Smooth exponential volume decay
        gainNode.gain.setValueAtTime(0.12, startTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

        osc.start(startTime);
        osc.stop(startTime + duration);
    }

    // Watch Action Demo Button Trigger
    watchHapticBtn.addEventListener('click', () => {
        // Trigger simulated haptic shake on Apple Watch Ultra Screen
        watchScreen.classList.add('haptic-alert');
        watchHapticBtn.textContent = '🚨 Bergetar...';
        
        playHapticNotificationSound();

        setTimeout(() => {
            watchScreen.classList.remove('haptic-alert');
            watchHapticBtn.textContent = '🚨 Uji Haptic Alert';
        }, 1500);
    });

    // ----------------------------------------------------------------------
    // 7. BOOTSTRAP INITIALIZATION
    // ----------------------------------------------------------------------
    initMapColors();
    updateAppView();
});
