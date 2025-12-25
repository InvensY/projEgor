// src/components/Map.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import SidebarPanel from './SidebarPanel';
import '../css/map.css';

// МОКОВЫЕ ДАННЫЕ
const MOCK_CITIES = [
  {
    id: 1,
    name: "Ростов-на-Дону",
    latitude: 47.2224,
    longitude: 39.7180,
    population: "1,130,000",
    description: "Столица Южного федерального округа, крупный промышленный и культурный центр"
  },
  {
    id: 2,
    name: "Таганрог",
    latitude: 47.2364,
    longitude: 38.8966,
    population: "248,700",
    description: "Город на берегу Азовского моря, родина А.П. Чехова"
  },
  {
    id: 3,
    name: "Шахты",
    latitude: 47.7124,
    longitude: 40.2084,
    population: "236,700",
    description: "Город в Ростовской области, исторический центр угольной промышленности"
  },
  {
    id: 4,
    name: "Новочеркасск",
    latitude: 47.4229,
    longitude: 40.0939,
    population: "172,800",
    description: "Город, известный как казачья столица, здесь находится Войсковой Вознесенский собор"
  },
  {
    id: 5,
    name: "Волгодонск",
    latitude: 47.5194,
    longitude: 42.2048,
    population: "171,000",
    description: "Город на берегу Цимлянского водохранилища, центр атомной энергетики"
  },
  {
    id: 6,
    name: "Новошахтинск",
    latitude: 47.7600,
    longitude: 39.9167,
    population: "108,400",
    description: "Город в Ростовской области, развитая угольная промышленность"
  },
  {
    id: 7,
    name: "Батайск",
    latitude: 47.1393,
    longitude: 39.7519,
    population: "127,000",
    description: "Город-спутник Ростова-на-Дону, важный железнодорожный узел"
  },
  {
    id: 8,
    name: "Каменск-Шахтинский",
    latitude: 48.3178,
    longitude: 40.2594,
    population: "89,600",
    description: "Город на севере Ростовской области, промышленный центр"
  },
  {
    id: 9,
    name: "Азов",
    latitude: 47.1072,
    longitude: 39.4165,
    population: "81,900",
    description: "Город на берегу Дона, важный исторический и портовый город"
  },
  {
    id: 10,
    name: "Гуково",
    latitude: 48.0533,
    longitude: 39.9317,
    population: "66,300",
    description: "Город в Ростовской области, центр угледобычи"
  },
  {
    id: 11,
    name: "Сальск",
    latitude: 46.4728,
    longitude: 41.5331,
    population: "61,300",
    description: "Город на юге Ростовской области, крупный сельскохозяйственный центр"
  },
  {
    id: 12,
    name: "Донецк",
    latitude: 48.3361,
    longitude: 39.9458,
    population: "48,600",
    description: "Город на севере Ростовской области, не путать с украинским Донецком"
  },
  {
    id: 13,
    name: "Белая Калитва",
    latitude: 48.1761,
    longitude: 40.7869,
    population: "43,300",
    description: "Город на реке Северский Донец, промышленный центр"
  },
  {
    id: 14,
    name: "Морозовск",
    latitude: 48.3539,
    longitude: 41.8267,
    population: "26,800",
    description: "Город на северо-востоке Ростовской области"
  },
  {
    id: 15,
    name: "Зверево",
    latitude: 48.0219,
    longitude: 40.1222,
    population: "21,600",
    description: "Город в Ростовской области, шахтерский город"
  }
];

const MOCK_LANDMARKS = [
  {
    id: 1,
    name: "Ростовский зоопарк",
    latitude: 47.2405,
    longitude: 39.6868,
    type: "zoo",
    description: "Один из крупнейших зоопарков России, основан в 1927 году",
    city_id: 1
  },
  {
    id: 2,
    name: "Памятник Петру I",
    latitude: 47.2121,
    longitude: 38.9376,
    type: "monument",
    description: "Памятник Петру I в Таганроге, установлен в 1903 году",
    city_id: 2
  },
  {
    id: 3,
    name: "Войсковой Вознесенский собор",
    latitude: 47.4121,
    longitude: 40.0940,
    type: "cathedral",
    description: "Третий по величине православный храм России, главный собор донских казаков",
    city_id: 4
  },
  {
    id: 4,
    name: "Азовская крепость",
    latitude: 47.1150,
    longitude: 39.4230,
    type: "fortress",
    description: "Историческая крепость с остатками валов и Алексеевских ворот",
    city_id: 9
  },
  {
    id: 5,
    name: "Парк Горького",
    latitude: 47.2260,
    longitude: 39.7280,
    type: "park",
    description: "Центральный парк культуры и отдыха в Ростове-на-Дону",
    city_id: 1
  },
  {
    id: 6,
    name: "Набережная реки Дон",
    latitude: 47.2180,
    longitude: 39.7150,
    type: "promenade",
    description: "Красивая набережная с видом на реку Дон",
    city_id: 1
  },
  {
    id: 7,
    name: "Таганрогский художественный музей",
    latitude: 47.2110,
    longitude: 38.9330,
    type: "museum",
    description: "Один из старейших художественных музеев на Юге России",
    city_id: 2
  },
  {
    id: 8,
    name: "Цимлянское водохранилище",
    latitude: 47.8500,
    longitude: 42.5000,
    type: "reservoir",
    description: "Крупное водохранилище на реке Дон",
    city_id: 5
  },
  {
    id: 9,
    name: "Памятник Елизавете Петровне",
    latitude: 47.2130,
    longitude: 39.7170,
    type: "monument",
    description: "Памятник императрице Елизавете Петровне в Ростове-на-Дону",
    city_id: 1
  },
  {
    id: 10,
    name: "Раздорский этнографический музей",
    latitude: 47.5350,
    longitude: 40.6550,
    type: "museum",
    description: "Музей истории и быта донских казаков",
    city_id: 3
  },
  {
    id: 11,
    name: "Собор Рождества Пресвятой Богородицы",
    latitude: 47.2210,
    longitude: 39.7200,
    type: "cathedral",
    description: "Кафедральный собор Ростова-на-Дону",
    city_id: 1
  },
  {
    id: 12,
    name: "Площадь Ленина",
    latitude: 47.2230,
    longitude: 39.7220,
    type: "square",
    description: "Центральная площадь Ростова-на-Дону",
    city_id: 1
  },
  {
    id: 13,
    name: "Танаис",
    latitude: 47.2681,
    longitude: 39.3361,
    type: "historical",
    description: "Археологический музей-заповедник на месте древнегреческого города",
    city_id: 1
  },
  {
    id: 14,
    name: "Памятник Чехову",
    latitude: 47.2140,
    longitude: 38.9350,
    type: "monument",
    description: "Памятник великому русскому писателю А.П. Чехову",
    city_id: 2
  },
  {
    id: 15,
    name: "Ростовский академический театр драмы",
    latitude: 47.2240,
    longitude: 39.7250,
    type: "theater",
    description: "Один из крупнейших театров России, памятник архитектуры",
    city_id: 1
  }
];

const MapComponent = () => {
  const [selectedCity, setSelectedCity] = useState(null);
  const [selectedLandmark, setSelectedLandmark] = useState(null);
  const [cities] = useState(MOCK_CITIES);
  const [landmarks] = useState(MOCK_LANDMARKS);
  const [mapError, setMapError] = useState(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  const [route, setRoute] = useState(null);
  
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const ymapsLoadedRef = useRef(false);

  // Функция для создания меток
  const createMarkers = () => {
    if (!window.ymaps || !mapInstanceRef.current) return;

    try {
      // Очищаем старые метки
      if (markersRef.current.length > 0) {
        markersRef.current.forEach(marker => {
          try {
            mapInstanceRef.current.geoObjects.remove(marker);
          } catch (e) {}
        });
        markersRef.current = [];
      }

      // Добавляем города
      MOCK_CITIES.forEach(city => {
        try {
          const placemark = new window.ymaps.Placemark(
            [city.latitude, city.longitude],
            {
              balloonContent: `
                <div style="padding: 10px; max-width: 250px;">
                  <h4 style="margin: 0 0 10px 0; color: #1e88e5;">${city.name}</h4>
                  <p style="margin: 5px 0;"><strong>Население:</strong> ${city.population}</p>
                  <p style="margin: 5px 0; font-size: 12px;">${city.description}</p>
                </div>
              `,
              hintContent: `Город: ${city.name}`
            },
            {
              preset: 'islands#blueIcon',
              iconColor: '#1e88e5'
            }
          );

          placemark.events.add('click', () => {
            setSelectedCity(city);
            setSelectedLandmark(null);
            mapInstanceRef.current.setCenter([city.latitude, city.longitude], 12);
          });

          mapInstanceRef.current.geoObjects.add(placemark);
          markersRef.current.push(placemark);
        } catch (err) {
          console.error('Ошибка создания метки города:', err);
        }
      });

      // Добавляем достопримечательности
      MOCK_LANDMARKS.forEach(landmark => {
        try {
          const city = MOCK_CITIES.find(c => c.id === landmark.city_id);
          const placemark = new window.ymaps.Placemark(
            [landmark.latitude, landmark.longitude],
            {
              balloonContent: `
                <div style="padding: 10px; max-width: 250px;">
                  <h4 style="margin: 0 0 10px 0; color: #43a047;">${landmark.name}</h4>
                  <p style="margin: 5px 0;"><strong>Тип:</strong> ${landmark.type}</p>
                  <p style="margin: 5px 0; font-size: 12px;">${landmark.description}</p>
                  <p style="margin: 5px 0; font-size: 11px; color: #666;"><em>Город: ${city?.name || 'Неизвестно'}</em></p>
                </div>
              `,
              hintContent: landmark.name
            },
            {
              preset: 'islands#greenIcon',
              iconColor: '#43a047'
            }
          );

          placemark.events.add('click', () => {
            setSelectedLandmark(landmark);
            setSelectedCity(null);
            mapInstanceRef.current.setCenter([landmark.latitude, landmark.longitude], 14);
          });

          mapInstanceRef.current.geoObjects.add(placemark);
          markersRef.current.push(placemark);
        } catch (err) {
          console.error('Ошибка создания метки достопримечательности:', err);
        }
      });

      console.log('✅ Метки добавлены:', markersRef.current.length);
    } catch (error) {
      console.error('❌ Ошибка при создании меток:', error);
    }
  };

  // Инициализация карты
  useEffect(() => {
    console.log('🟡 Инициализация карты...');

    // Проверяем, был ли уже загружен скрипт Яндекс Карт
    const isYmapsScriptLoaded = document.querySelector('script[src*="api-maps.yandex.ru"]');
    
    const initMap = () => {
      if (mapInstanceRef.current) {
        console.log('Карта уже инициализирована');
        return;
      }

      if (!window.ymaps) {
        console.error('Yandex Maps API не доступна');
        setMapError('Библиотека карт не загрузилась');
        return;
      }

      window.ymaps.ready(() => {
        console.log('✅ Яндекс Карты ready');
        
        try {
          // Создаем карту
          const map = new window.ymaps.Map(mapRef.current, {
            center: [47.2224, 39.7180],
            zoom: 9,
            controls: [] // Пустой массив = никаких элементов управления
          });

          mapInstanceRef.current = map;
          setMapLoaded(true);
          console.log('✅ Карта создана');

          // Создаем метки
          createMarkers();

          // Центрируем карту на всех метках
          setTimeout(() => {
            if (markersRef.current.length > 0) {
              const bounds = map.geoObjects.getBounds();
              if (bounds) {
                map.setBounds(bounds, {
                  checkZoomRange: true,
                  zoomMargin: 50
                });
              }
            }
          }, 500);

        } catch (error) {
          console.error('❌ Ошибка создания карты:', error);
          setMapError('Ошибка при создании карты');
        }
      });
    };

    // Если Яндекс Карты уже загружены
    if (window.ymaps && window.ymaps.ready) {
      console.log('✅ Яндекс Карты уже загружены в window');
      ymapsLoadedRef.current = true;
      
      // Небольшая задержка для гарантии
      setTimeout(initMap, 100);
    } 
    // Если скрипт уже в DOM но еще не загрузился в window
    else if (isYmapsScriptLoaded) {
      console.log('🔄 Скрипт Яндекс Карт уже в DOM, ждем загрузки...');
      
      // Создаем обработчик для события загрузки
      const checkYmaps = setInterval(() => {
        if (window.ymaps && window.ymaps.ready) {
          clearInterval(checkYmaps);
          console.log('✅ Яндекс Карты загрузились');
          ymapsLoadedRef.current = true;
          initMap();
        }
      }, 100);

      // Таймаут для проверки
      setTimeout(() => {
        clearInterval(checkYmaps);
        if (!window.ymaps) {
          console.error('Таймаут загрузки Яндекс Карт');
          setMapError('Таймаут загрузки карт');
        }
      }, 5000);
    }
    // Если скрипт еще не загружен
    else {
      console.log('📥 Загружаем Яндекс Карты...');
      
      const script = document.createElement('script');
      script.src = 'https://api-maps.yandex.ru/2.1/?lang=ru_RU&apikey=d7d7a323-6bf1-40ba-b838-084a4311e2b5';
      script.async = true;
      
      script.onload = () => {
        console.log('✅ Скрипт Яндекс Карт загружен');
        ymapsLoadedRef.current = true;
        
        // Ждем немного чтобы ymaps полностью инициализировался
        setTimeout(() => {
          if (window.ymaps && window.ymaps.ready) {
            initMap();
          }
        }, 100);
      };
      
      script.onerror = () => {
        console.error('❌ Ошибка загрузки Яндекс Карт');
        setMapError('Не удалось загрузить Яндекс Карты');
      };
      
      document.head.appendChild(script);
    }

    // Очистка при размонтировании
    return () => {
      console.log('🧹 Очистка карты');
      if (mapInstanceRef.current) {
        try {
          mapInstanceRef.current.destroy();
        } catch (e) {
          console.warn('Ошибка при уничтожении карты:', e);
        }
        mapInstanceRef.current = null;
      }
      markersRef.current = [];
    };
  }, []);

  // Эффект для повторной инициализации при hot reload
  useEffect(() => {
    // Этот эффект срабатывает при каждом рендере, но мы проверяем условия
    if (mapLoaded && mapInstanceRef.current && markersRef.current.length === 0) {
      console.log('🔄 Hot reload detected, recreating markers');
      createMarkers();
    }
  });

  // Функции для маршрутов
  const locateUser = () => {
    if (!navigator.geolocation) {
      alert('Ваш браузер не поддерживает геолокацию');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation({ latitude, longitude });
        
        if (window.ymaps && mapInstanceRef.current) {
          const userPlacemark = new window.ymaps.Placemark(
            [latitude, longitude],
            {
              balloonContent: '📍 Ваше местоположение',
              hintContent: 'Вы здесь'
            },
            {
              preset: 'islands#greenDotIcon',
              iconColor: '#4caf50'
            }
          );
          
          mapInstanceRef.current.geoObjects.add(userPlacemark);
          markersRef.current.push(userPlacemark);
        }
      },
      () => {
        alert('Не удалось определить местоположение');
      }
    );
  };

  const buildRoute = (destination) => {
    if (!window.ymaps || !mapInstanceRef.current) {
      alert('Карта не готова');
      return;
    }

    if (!destination?.latitude || !destination?.longitude) {
      alert('Недостаточно данных для построения маршрута');
      return;
    }

    if (!userLocation) {
      alert('Сначала определите ваше местоположение');
      locateUser();
      return;
    }

    // Очищаем старый маршрут
    clearRoute();

    try {
      const multiRoute = new window.ymaps.multiRouter.MultiRoute(
        {
          referencePoints: [
            [userLocation.latitude, userLocation.longitude],
            [destination.latitude, destination.longitude]
          ],
          params: { routingMode: 'auto' }
        },
        {
          boundsAutoApply: true,
          routeActiveStrokeWidth: 4,
          routeActiveStrokeColor: '#4caf50'
        }
      );

      mapInstanceRef.current.geoObjects.add(multiRoute);
      
      setRoute({
        from: 'Ваше местоположение',
        to: destination.name,
        distance: 'расчет...',
        time: 'расчет...'
      });

      multiRoute.model.events.add('requestsuccess', function() {
        const activeRoute = multiRoute.getActiveRoute();
        if (activeRoute) {
          const distance = activeRoute.properties.get('distance');
          const time = activeRoute.properties.get('duration');
          
          setRoute({
            from: 'Ваше местоположение',
            to: destination.name,
            distance: distance?.text || 'неизвестно',
            time: time?.text || 'неизвестно'
          });
        }
      });
    } catch (error) {
      console.error('Ошибка построения маршрута:', error);
      alert('Не удалось построить маршрут');
    }
  };

  const clearRoute = () => {
    if (mapInstanceRef.current && window.ymaps) {
      mapInstanceRef.current.geoObjects.each(function(geoObject) {
        if (geoObject instanceof window.ymaps.multiRouter.MultiRoute) {
          mapInstanceRef.current.geoObjects.remove(geoObject);
        }
      });
    }
    setRoute(null);
  };

  // Обработчики для сайдбара
  const handleCitySelect = (city) => {
    setSelectedCity(city);
    setSelectedLandmark(null);
    
    if (mapInstanceRef.current && city) {
      mapInstanceRef.current.setCenter([city.latitude, city.longitude], 12);
    }
  };

  const handleLandmarkSelect = (landmark) => {
    setSelectedLandmark(landmark);
    setSelectedCity(null);
    
    if (mapInstanceRef.current && landmark) {
      mapInstanceRef.current.setCenter([landmark.latitude, landmark.longitude], 14);
    }
  };

  const handleBackButtonClick = () => {
    setSelectedCity(null);
    setSelectedLandmark(null);
    
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setCenter([47.2224, 39.7180], 9);
    }
  };

  const handleBuildRoute = (destination) => {
    buildRoute(destination);
  };

  if (mapError) {
    return (
      <div className="map-page">
        <div className="error-container">
          <h2>Ошибка загрузки карты</h2>
          <p>{mapError}</p>
          <button onClick={() => window.location.reload()}>
            Перезагрузить страницу
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="map-page">
      {/* Карта */}
      <div className="map-container">
        {!mapLoaded && (
          <div className="loading-overlay">
            <div className="loading-spinner"></div>
            <p>Загрузка карты...</p>
          </div>
        )}
        
        <div 
          ref={mapRef} 
          className="yandex-map"
          style={{ display: mapLoaded ? 'block' : 'none' }}
        />
      </div>

      {/* Сайдбар */}
      <SidebarPanel
        cities={cities}
        landmarks={landmarks}
        onCitySelect={handleCitySelect}
        onLandmarkSelect={handleLandmarkSelect}
        onBuildRoute={handleBuildRoute}
        onLocateUser={locateUser}
        onBackButtonClick={handleBackButtonClick}
        onClearRoute={clearRoute}
        selectedCity={selectedCity}
        selectedLandmark={selectedLandmark}
        userLocation={userLocation}
        route={route}
        isLoading={false}
      />
    </div>
  );
};

export default MapComponent;