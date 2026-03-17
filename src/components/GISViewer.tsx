import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, Polygon, useMapEvents, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Search, MapPin, Activity, Square, Layers, Navigation, Share2, Trash2, Camera, X, Plus } from 'lucide-react';

// Fix Leaflet default icon issue in React
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Helper component to handle map clicks for drawing
function MapEvents({ drawMode, setFormData, setFormModalVisible, setDrawMode, drawingPoints, setDrawingPoints }: any) {
  useMapEvents({
    click(e) {
      if (drawMode) {
        const coords = { latitude: e.latlng.lat, longitude: e.latlng.lng };
        if (drawMode === 'point') {
          setFormData({ id: null, name: '', desc: '', image: null, coords: [coords], type: 'point' });
          setFormModalVisible(true);
          setDrawMode(null);
        } else {
          setDrawingPoints([...drawingPoints, coords]);
        }
      }
    }
  });
  return null;
}

// Helper component to fly to a location
function MapController({ center }: { center: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 15);
    }
  }, [center, map]);
  return null;
}

export default function GISViewer() {
  const [features, setFeatures] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [drawMode, setDrawMode] = useState<string | null>(null);
  const [drawingPoints, setDrawingPoints] = useState<any[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mapType, setMapType] = useState('hybrid');
  const [mapCenter, setMapCenter] = useState<[number, number] | null>(null);
  
  const [formModalVisible, setFormModalVisible] = useState(false);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [formData, setFormData] = useState<any>({ id: null, name: '', desc: '', image: null, coords: null, type: '' });
  const [selectedFeature, setSelectedFeature] = useState<any>(null);

  // Load data from localStorage (Web equivalent of SQLite for this demo)
  useEffect(() => {
    const saved = localStorage.getItem('tugbagis_features');
    if (saved) {
      setFeatures(JSON.parse(saved));
    }
    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setMapCenter([pos.coords.latitude, pos.coords.longitude]);
      });
    }
  }, []);

  const handleSearch = async () => {
    if (!searchQuery) return;
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}`);
      const data = await res.json();
      if (data && data.length > 0) {
        setMapCenter([parseFloat(data[0].lat), parseFloat(data[0].lon)]);
      } else {
        alert("Aradığınız adres veya yer bulunamadı.");
      }
    } catch (e) { alert("Arama sırasında bir sorun oluştu."); }
  };

  const exportKML = () => {
    if (features.length === 0) return alert("Aktarılacak veri yok.");
    try {
      let kml = `<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>TugbaGIS_Export</name>${features.map(f => {
        let coordsStr = f.coords.map((p: any) => `${p.longitude},${p.latitude},0`).join(' ');
        if (f.type === 'point') return `<Placemark><name>${f.name}</name><Point><coordinates>${f.coords[0].longitude},${f.coords[0].latitude},0</coordinates></Point></Placemark>`;
        if (f.type === 'polyline') return `<Placemark><name>${f.name}</name><LineString><coordinates>${coordsStr}</coordinates></LineString></Placemark>`;
        return `<Placemark><name>${f.name}</name><Polygon><outerBoundaryIs><LinearRing><coordinates>${coordsStr} ${f.coords[0].longitude},${f.coords[0].latitude},0</coordinates></LinearRing></outerBoundaryIs></Polygon></Placemark>`;
      }).join('')}</Document></kml>`;
      
      const blob = new Blob([kml], { type: 'application/vnd.google-earth.kml+xml' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'TugbaGIS.kml';
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) { alert("Paylaşılamadı."); }
  };

  const calculateInfo = (feature: any) => {
    if (!feature || !feature.coords || feature.coords.length === 0) return "";
    const coords = feature.coords;
    try {
      if (feature.type === 'point') return `Koor: ${coords[0].latitude.toFixed(6)}, ${coords[0].longitude.toFixed(6)}`;
      if (feature.type === 'polyline') {
        let d = 0; const R = 6371e3;
        for (let i = 0; i < coords.length - 1; i++) {
          const p1 = coords[i], p2 = coords[i+1];
          const φ1 = p1.latitude * Math.PI/180, φ2 = p2.latitude * Math.PI/180;
          const Δφ = (p2.latitude-p1.latitude)*Math.PI/180, Δλ = (p2.longitude-p1.longitude)*Math.PI/180;
          const a = Math.sin(Δφ/2)**2 + Math.cos(φ1)*Math.cos(φ2)*Math.sin(Δλ/2)**2;
          d += R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        }
        return `Uzunluk: ${d.toFixed(1)} m`;
      }
      let area = 0; const R = 6378137;
      for (let i = 0; i < coords.length; i++) {
        const p1 = coords[i], p2 = coords[(i+1)%coords.length];
        area += (p2.longitude-p1.longitude)*Math.PI/180 * (2 + Math.sin(p1.latitude*Math.PI/180) + Math.sin(p2.latitude*Math.PI/180));
      }
      return `Alan: ${Math.abs(area*R*R/2).toLocaleString('tr-TR', { maximumFractionDigits: 2 })} m²`;
    } catch (e) { return "Hata"; }
  };

  const handleImageUpload = (e: any) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const saveFeature = () => {
    let newFeatures;
    if (formData.id) {
      newFeatures = features.map(f => f.id === formData.id ? formData : f);
    } else {
      newFeatures = [...features, { ...formData, id: Date.now().toString() }];
    }
    setFeatures(newFeatures);
    localStorage.setItem('tugbagis_features', JSON.stringify(newFeatures));
    setFormModalVisible(false);
    setDrawingPoints([]);
    setDrawMode(null);
  };

  const deleteFeature = (id: string) => {
    const newFeatures = features.filter(f => f.id !== id);
    setFeatures(newFeatures);
    localStorage.setItem('tugbagis_features', JSON.stringify(newFeatures));
    setDetailModalVisible(false);
  };

  const clearAll = () => {
    if (window.confirm("Tüm veriler silinsin mi?")) {
      setFeatures([]);
      localStorage.removeItem('tugbagis_features');
    }
  };

  // Convert custom coords to Leaflet format [lat, lng]
  const toLeafletCoords = (coords: any[]) => coords.map(c => [c.latitude, c.longitude] as [number, number]);

  return (
    <div className="h-full w-full relative bg-slate-100">
      {/* Search Box */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 w-full max-w-md bg-white rounded-full shadow-lg flex items-center px-4 py-2 z-[1000]">
        <input 
          type="text" 
          className="flex-1 outline-none bg-transparent" 
          placeholder="Yer veya adres ara..." 
          value={searchQuery} 
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button onClick={handleSearch} className="text-blue-500 p-2"><Search size={20} /></button>
      </div>

      {/* Map */}
      <MapContainer center={[39.92077, 32.85411]} zoom={6} style={{ height: '100%', width: '100%', zIndex: 1 }}>
        <TileLayer
          url={mapType === 'hybrid' ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}' : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'}
          attribution="&copy; OpenStreetMap contributors"
        />
        <MapController center={mapCenter} />
        <MapEvents 
          drawMode={drawMode} 
          setFormData={setFormData} 
          setFormModalVisible={setFormModalVisible} 
          setDrawMode={setDrawMode} 
          drawingPoints={drawingPoints} 
          setDrawingPoints={setDrawingPoints} 
        />

        {features.map((f) => {
          if (f.type === 'point') return (
            <Marker 
              key={f.id} 
              position={[f.coords[0].latitude, f.coords[0].longitude]} 
              eventHandlers={{ click: () => { setSelectedFeature(f); setDetailModalVisible(true); } }}
            />
          );
          if (f.type === 'polyline') return (
            <Polyline 
              key={f.id} 
              positions={toLeafletCoords(f.coords)} 
              color="#007AFF" 
              weight={5} 
              eventHandlers={{ click: () => { setSelectedFeature(f); setDetailModalVisible(true); } }}
            />
          );
          if (f.type === 'polygon') return (
            <Polygon 
              key={f.id} 
              positions={toLeafletCoords(f.coords)} 
              pathOptions={{ fillColor: 'rgba(0, 122, 255, 0.3)', color: '#007AFF', weight: 2 }} 
              eventHandlers={{ click: () => { setSelectedFeature(f); setDetailModalVisible(true); } }}
            />
          );
          return null;
        })}

        {drawingPoints.length > 0 && <Polyline positions={toLeafletCoords(drawingPoints)} color="red" weight={3} />}
        {drawMode === 'polygon' && drawingPoints.length > 2 && <Polygon positions={toLeafletCoords(drawingPoints)} pathOptions={{ fillColor: 'rgba(255,0,0,0.2)', color: 'red' }} />}
      </MapContainer>

      {/* Left FAB (Drawing Tools) */}
      <div className="absolute top-24 left-6 z-[1000] flex flex-col items-center gap-2">
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="w-14 h-14 bg-blue-500 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
          <Plus size={28} className={isMenuOpen ? "rotate-45 transition-transform" : "transition-transform"} />
        </button>
        {isMenuOpen && (
          <div className="flex flex-col gap-2 mt-2">
            <button onClick={() => { setDrawMode('point'); setIsMenuOpen(false); }} className="w-12 h-12 bg-yellow-400 text-white rounded-full shadow-md flex items-center justify-center hover:bg-yellow-500" title="Nokta Ekle"><MapPin size={20} /></button>
            <button onClick={() => { setDrawMode('polyline'); setIsMenuOpen(false); }} className="w-12 h-12 bg-blue-500 text-white rounded-full shadow-md flex items-center justify-center hover:bg-blue-600" title="Çizgi Çiz"><Activity size={20} /></button>
            <button onClick={() => { setDrawMode('polygon'); setIsMenuOpen(false); }} className="w-12 h-12 bg-green-500 text-white rounded-full shadow-md flex items-center justify-center hover:bg-green-600" title="Alan Çiz"><Square size={20} /></button>
          </div>
        )}
      </div>

      {/* Right FAB (Layers & Location) */}
      <div className="absolute top-24 right-6 z-[1000] flex flex-col gap-4">
        <button onClick={() => setMapType(mapType === 'hybrid' ? 'standard' : 'hybrid')} className="w-14 h-14 bg-blue-500 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-600">
          <Layers size={24} />
        </button>
        <button onClick={() => {
          if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((pos) => setMapCenter([pos.coords.latitude, pos.coords.longitude]));
          }
        }} className="w-14 h-14 bg-white text-blue-500 rounded-full shadow-lg flex items-center justify-center hover:bg-slate-50">
          <Navigation size={24} />
        </button>
      </div>

      {/* Bottom Left Panel */}
      <div className="absolute bottom-6 left-24 z-[1000] flex gap-4">
        <button onClick={exportKML} className="w-14 h-14 bg-green-500 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-green-600" title="KML Aktar">
          <Share2 size={24} />
        </button>
        <button onClick={clearAll} className="w-14 h-14 bg-red-500 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-red-600" title="Tümünü Sil">
          <Trash2 size={24} />
        </button>
      </div>

      {/* Finish Drawing Button */}
      {drawMode && (drawMode === 'polyline' || drawMode === 'polygon') && (
        <button 
          onClick={() => { setFormData({ id: null, name: '', desc: '', image: null, coords: drawingPoints, type: drawMode }); setFormModalVisible(true); }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-[1000] bg-green-500 text-white px-6 py-3 rounded-full font-bold shadow-xl hover:bg-green-600"
        >
          ŞEKLİ BİTİR
        </button>
      )}

      {/* Detail Modal */}
      {detailModalVisible && selectedFeature && (
        <div className="absolute inset-0 bg-black/60 z-[2000] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl">
            {selectedFeature.image && <img src={selectedFeature.image} alt="Feature" className="w-full h-48 object-cover" />}
            <div className="p-6">
              <h3 className="text-2xl font-bold text-slate-800">{selectedFeature.name}</h3>
              <div className="bg-blue-50 text-blue-600 font-bold p-3 rounded-xl my-4 text-center">
                {calculateInfo(selectedFeature)}
              </div>
              <p className="text-slate-600 mb-6">{selectedFeature.desc}</p>
              <div className="flex gap-3 mb-3">
                <button onClick={() => { setFormData(selectedFeature); setDetailModalVisible(false); setFormModalVisible(true); }} className="flex-1 bg-orange-500 text-white py-3 rounded-xl font-bold hover:bg-orange-600">DÜZENLE</button>
                <button onClick={() => deleteFeature(selectedFeature.id)} className="flex-1 bg-red-500 text-white py-3 rounded-xl font-bold hover:bg-red-600">SİL</button>
              </div>
              <button onClick={() => setDetailModalVisible(false)} className="w-full bg-slate-400 text-white py-3 rounded-xl font-bold hover:bg-slate-500">KAPAT</button>
            </div>
          </div>
        </div>
      )}

      {/* Form Modal */}
      {formModalVisible && (
        <div className="absolute inset-0 bg-black/60 z-[2000] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-bold text-center mb-6 text-slate-800">Öznitelik Tablosu</h3>
            <input 
              type="text" 
              placeholder="İsim" 
              value={formData.name} 
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full border-b border-slate-300 p-2 mb-6 text-lg outline-none focus:border-blue-500"
            />
            <textarea 
              placeholder="Notlar" 
              value={formData.desc} 
              onChange={(e) => setFormData({...formData, desc: e.target.value})}
              className="w-full border-b border-slate-300 p-2 mb-6 text-lg outline-none focus:border-blue-500 min-h-[80px]"
            />
            
            <label className="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-xl flex items-center justify-center gap-2 font-bold cursor-pointer mb-6 transition-colors">
              <Camera size={24} />
              FOTOĞRAF YÜKLE
              <input type="file" accept="image/*" capture="environment" onChange={handleImageUpload} className="hidden" />
            </label>
            
            {formData.image && <img src={formData.image} alt="Preview" className="w-full h-48 object-cover rounded-xl mb-6" />}
            
            <button onClick={saveFeature} className="w-full bg-blue-500 text-white py-4 rounded-xl font-bold hover:bg-blue-600 mb-3">VERİTABANINA KAYDET</button>
            <button onClick={() => { setFormModalVisible(false); setDrawingPoints([]); setDrawMode(null); }} className="w-full bg-red-500 text-white py-4 rounded-xl font-bold hover:bg-red-600">İPTAL</button>
          </div>
        </div>
      )}
    </div>
  );
}
