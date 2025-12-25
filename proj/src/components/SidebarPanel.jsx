// src/components/SidebarPanel.jsx
import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import '../css/sidebar.css';

const LANDMARK_TYPES = {
  'museum': 'Музей',
  'cathedral': 'Собор',
  'park': 'Парк',
  'square': 'Площадь',
  'fortress': 'Крепость',
  'monument': 'Памятник',
  'reservoir': 'Водохранилище',
  'promenade': 'Набережная',
  'factory': 'Завод',
  'historical': 'Историческое место'
};

const getLandmarkTypeName = (type) => LANDMARK_TYPES[type] || type;

const CityItem = React.memo(({ city, isSelected, onClick }) => (
  <div 
    className={`list-item ${isSelected ? 'selected' : ''}`}
    onClick={() => onClick(city)}
  >
    <div className="item-marker" style={{ background: '#007bff' }}></div>
    <div className="item-info">
      <span className="item-name">{city.name}</span>
      <span className="item-details">{city.population || 'Нет данных'}</span>
    </div>
  </div>
));

const LandmarkItem = React.memo(({ landmark, city, isSelected, onClick }) => (
  <div 
    className={`list-item ${isSelected ? 'selected' : ''}`}
    onClick={() => onClick(landmark)}
  >
    <div className="item-marker" style={{ background: '#28a745' }}></div>
    <div className="item-info">
      <span className="item-name">{landmark.name}</span>
      <span className="item-details">
        {city ? city.name : 'Неизвестно'} • {getLandmarkTypeName(landmark.type)}
      </span>
    </div>
  </div>
));

const SidebarPanel = ({
  cities = [],
  landmarks = [],
  onCitySelect,
  onLandmarkSelect,
  onBuildRoute,
  onLocateUser,
  onBackButtonClick,
  onClearRoute,
  selectedCity = null,
  selectedLandmark = null,
  userLocation = null,
  route = null,
  isLoading = false
}) => {
  const [activeTab, setActiveTab] = useState('cities');
  const [searchTerm, setSearchTerm] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    setShowDetails(!!selectedCity || !!selectedLandmark);
  }, [selectedCity, selectedLandmark]);

  const filteredCities = useMemo(() => {
    if (!searchTerm.trim()) return cities;
    return cities.filter(city => 
      city.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [cities, searchTerm]);

  const filteredLandmarks = useMemo(() => {
    if (!searchTerm.trim()) return landmarks;
    return landmarks.filter(landmark => 
      landmark.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [landmarks, searchTerm]);

  const handleCityClick = useCallback((city) => {
    onCitySelect?.(city);
  }, [onCitySelect]);

  const handleLandmarkClick = useCallback((landmark) => {
    onLandmarkSelect?.(landmark);
  }, [onLandmarkSelect]);

  const handleBuildRouteToCity = useCallback((city) => {
    onBuildRoute?.(city);
  }, [onBuildRoute]);

  const handleBuildRouteToLandmark = useCallback((landmark) => {
    onBuildRoute?.(landmark);
  }, [onBuildRoute]);

  const handleBackToList = useCallback(() => {
    onCitySelect?.(null);
    onLandmarkSelect?.(null);
  }, [onCitySelect, onLandmarkSelect]);

  const handleTabChange = useCallback((tab) => {
    setActiveTab(tab);
    setSearchTerm('');
    if (showDetails) {
      onCitySelect?.(null);
      onLandmarkSelect?.(null);
    }
  }, [showDetails, onCitySelect, onLandmarkSelect]);

  const renderDetails = () => {
    if (selectedCity) {
      return (
        <div className="details-panel">
          <h3>{selectedCity.name}</h3>
          <p><strong>Население:</strong> {selectedCity.population || 'Нет данных'}</p>
          <p><strong>Описание:</strong> {selectedCity.description || 'Нет описания'}</p>
          <button 
            className="route-details-btn"
            onClick={() => handleBuildRouteToCity(selectedCity)}
            disabled={!userLocation}
          >
            🗺️ Проложить маршрут
          </button>
        </div>
      );
    }

    if (selectedLandmark) {
      const city = cities.find(c => c.id === selectedLandmark.city_id);
      return (
        <div className="details-panel">
          <h3>{selectedLandmark.name}</h3>
          <p><strong>Тип:</strong> {getLandmarkTypeName(selectedLandmark.type)}</p>
          <p><strong>Город:</strong> {city?.name || 'Неизвестно'}</p>
          <p><strong>Описание:</strong> {selectedLandmark.description || 'Нет описания'}</p>
          <button 
            className="route-details-btn"
            onClick={() => handleBuildRouteToLandmark(selectedLandmark)}
            disabled={!userLocation}
          >
            🗺️ Проложить маршрут
          </button>
        </div>
      );
    }

    return null;
  };

  const renderCitiesList = () => (
    <div className="cities-list">
      <h4>Города ({filteredCities.length})</h4>
      <div className="scrollable-list">
        {filteredCities.length === 0 ? (
          <p>{isLoading ? 'Загрузка...' : 'Города не найдены'}</p>
        ) : (
          filteredCities.map(city => (
            <CityItem
              key={city.id}
              city={city}
              isSelected={selectedCity?.id === city.id}
              onClick={handleCityClick}
            />
          ))
        )}
      </div>
    </div>
  );

  const renderLandmarksList = () => (
    <div className="landmarks-list">
      <h4>Достопримечательности ({filteredLandmarks.length})</h4>
      <div className="scrollable-list">
        {filteredLandmarks.length === 0 ? (
          <p>{isLoading ? 'Загрузка...' : 'Достопримечательности не найдены'}</p>
        ) : (
          filteredLandmarks.map(landmark => {
            const city = cities.find(c => c.id === landmark.city_id);
            return (
              <LandmarkItem
                key={landmark.id}
                landmark={landmark}
                city={city}
                isSelected={selectedLandmark?.id === landmark.id}
                onClick={handleLandmarkClick}
              />
            );
          })
        )}
      </div>
    </div>
  );

  const renderRouteInfo = () => {
    if (!route) return null;

    return (
      <div className="route-info-section">
        <h4>📌 Информация о маршруте</h4>
        <div className="route-info-grid">
          <div className="route-info-item">
            <span className="route-label">Откуда:</span>
            <span className="route-value">{route.from}</span>
          </div>
          <div className="route-info-item">
            <span className="route-label">Куда:</span>
            <span className="route-value">{route.to}</span>
          </div>
          <div className="route-info-item">
            <span className="route-label">Расстояние:</span>
            <span className="route-value">{route.distance}</span>
          </div>
          <div className="route-info-item">
            <span className="route-label">Время:</span>
            <span className="route-value">{route.time}</span>
          </div>
        </div>
        <button 
          className="clear-route-btn"
          onClick={onClearRoute}
        >
          ✕ Очистить маршрут
        </button>
      </div>
    );
  };

  const renderUserLocationInfo = () => {
    if (!userLocation) return null;

    return (
      <div className="user-location-info">
        <h4>📍 Ваше местоположение</h4>
        <div className="location-grid">
          <div className="location-item">
            <span className="location-label">Широта:</span>
            <span className="location-value">{userLocation.latitude.toFixed(4)}</span>
          </div>
          <div className="location-item">
            <span className="location-label">Долгота:</span>
            <span className="location-value">{userLocation.longitude.toFixed(4)}</span>
          </div>
        </div>
      </div>
    );
  };

  const renderLocateUserButton = () => {
    if (userLocation) return null;

    return (
      <div className="locate-user-section">
        <p>Для прокладки маршрута определите ваше местоположение</p>
        <button 
          className="locate-user-btn"
          onClick={onLocateUser}
        >
          📍 Определить мое местоположение
        </button>
      </div>
    );
  };

  const renderActiveTab = () => {
    if (showDetails) return renderDetails();
    
    switch (activeTab) {
      case 'cities': return renderCitiesList();
      case 'landmarks': return renderLandmarksList();
      default: return null;
    }
  };

  return (
    <div className={`sidebar-panel ${sidebarOpen ? 'open' : 'closed'}`}>
      <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
        {sidebarOpen ? '❮' : '❯'}
      </button>

      {sidebarOpen && (
        <div className="sidebar-content">
          <div className="sidebar-header">
            <h2>🗺️ Ростовская область</h2>
          </div>

          {showDetails ? (
            <button className="back-button" onClick={handleBackToList}>
              ← Назад
            </button>
          ) : (
            <div className="sidebar-tabs">
              <button className={`tab-button ${activeTab === 'cities' && 'active'}`}
                onClick={() => handleTabChange('cities')}>
                🏙️ Города
              </button>
              <button className={`tab-button ${activeTab === 'landmarks' && 'active'}`}
                onClick={() => handleTabChange('landmarks')}>
                🏛️ Достопримечательности
              </button>
            </div>
          )}

          {!showDetails && (
            <input
              type="text"
              placeholder="Поиск..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          )}

          <div className="tab-content">
            {isLoading ? (
              <p>Загрузка...</p>
            ) : (
              <>
                {renderActiveTab()}
                {renderRouteInfo()}
                {renderUserLocationInfo()}
                {renderLocateUserButton()}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default React.memo(SidebarPanel);