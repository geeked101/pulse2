import React, { useEffect } from 'react';
import SectionWrapper from './SectionWrapper';
import { CONTACT_INFO } from '../constants';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in Leaflet with bundlers
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const gymIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/2964/2964514.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32]
});

const ContactUsSection: React.FC = () => {
  useEffect(() => {
    // Kitisuru Mall Coordinates
    const gymPosition: [number, number] = [-1.2297, 36.7628];

    // Check if map is already initialized to avoid re-init error
    const container = L.DomUtil.get('map');
    if (container !== null) {
      // @ts-ignore
      if (container._leaflet_id) return;
    }

    const map = L.map('map').setView(gymPosition, 15);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Add Gym Marker with Custom Icon
    L.marker(gymPosition, { icon: gymIcon })
      .addTo(map)
      .bindPopup('<b>The Pulse Fitness Gym</b><br>Kitisuru Mall')
      .openPopup();

    // User "Locate Me" logic
    map.locate({ setView: false, maxZoom: 15 });

    map.on("locationfound", (e) => {
      L.circle(e.latlng, { radius: 30, color: '#DC2626', fillOpacity: 0.4 })
        .addTo(map)
        .bindPopup("You are here");
    });

    map.on("locationerror", () => {
      console.log("Location access denied or unavailable.");
    });

    return () => {
      map.remove();
    };
  }, []);

  const InfoIcon: React.FC<{ type: string }> = ({ type }) => {
    if (type === 'map-pin') return <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-pulse-yellow mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
    if (type === 'phone') return <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-pulse-yellow mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.308 1.154a11.034 11.034 0 005.373 5.373l1.154-2.308a1 1 0 011.21-.502l4.493 1.498A1 1 0 0119 16.72V20a2 2 0 01-2 2h-2A15 15 0 015 7V5z" /></svg>;
    if (type === 'mail') return <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-pulse-yellow mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
    if (type === 'clock') return <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-pulse-yellow mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
    return null;
  };

  return (
    <SectionWrapper id="contact" title="Visit Us" subtitle="Find us at Kitisuru West Mall and start your transformation today!" bgClassName="bg-neutral-800">
      <div className="grid lg:grid-cols-2 gap-12 items-stretch">
        <div className="bg-pulse-dark p-8 md:p-12 rounded-3xl shadow-2xl flex flex-col justify-center border border-white/5 relative overflow-hidden">
          {/* Background Accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-pulse-red/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
          
          <h3 className="text-3xl md:text-4xl font-black text-pulse-yellow mb-10 tracking-tight uppercase italic">Location & Contact</h3>
          
          <div className="space-y-8 text-gray-300 relative z-10">
            <div className="flex items-start group">
              <InfoIcon type="map-pin" />
              <div className="text-lg transition-colors group-hover:text-white">
                <p className="font-bold text-white uppercase text-sm tracking-widest mb-1 text-pulse-red">The Facility</p>
                <p className="font-semibold leading-tight">{CONTACT_INFO.address}</p>
                <p className="text-sm text-gray-500 mt-1">{CONTACT_INFO.locationDetails}</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              <div className="flex items-center group">
                <InfoIcon type="phone" />
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Call Us</p>
                  <a href={`tel:${CONTACT_INFO.phone}`} className="text-lg font-bold text-white group-hover:text-pulse-yellow transition-colors">{CONTACT_INFO.phone}</a>
                </div>
              </div>
              <div className="flex items-center group">
                <InfoIcon type="mail" />
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Email</p>
                  <a href={`mailto:${CONTACT_INFO.email}`} className="text-sm font-bold text-white group-hover:text-pulse-yellow transition-colors truncate">{CONTACT_INFO.email}</a>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-neutral-800/80">
              <div className="grid sm:grid-cols-2 gap-10">
                <div className="flex items-start">
                  <InfoIcon type="clock" />
                  <div>
                    <h4 className="font-bold text-pulse-yellow mb-4 uppercase tracking-tighter text-sm italic">Hours of Power</h4>
                    <div className="space-y-2">
                       {CONTACT_INFO.hours.map(hour => (
                         <p key={hour} className="text-xs font-medium text-gray-400 border-l-2 border-pulse-red/30 pl-3 py-0.5">{hour}</p>
                       ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 group min-h-[500px] cursor-pointer" onClick={() => {
          if (window.confirm("Do you want to open Google Maps for directions?")) {
            window.open("https://www.google.com/maps/search/?api=1&query=-1.2297,36.7628", "_blank");
          }
        }}>
          <div id="map" className="w-full h-full rounded-3xl shadow-2xl border-2 border-white/5 min-h-[400px] grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700 contrast-[1.1]"></div>
          <div className="absolute inset-x-4 bottom-4 bg-pulse-dark/90 backdrop-blur-md p-4 rounded-2xl border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
            <p className="text-pulse-yellow font-black text-xs uppercase tracking-[0.2em] text-center">Click to Open in Google Maps for Directions</p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default ContactUsSection;
