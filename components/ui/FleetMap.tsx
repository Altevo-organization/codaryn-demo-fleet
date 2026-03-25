'use client'

import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { Driver, Delivery } from '@/lib/data'
import StatusBadge from './StatusBadge'

// Fix Leaflet default icon
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

function createDriverIcon(initials: string, color: string, selected: boolean) {
  const size = selected ? 44 : 36
  const fontSize = selected ? 13 : 11
  const border = selected ? `3px solid white` : `2px solid ${color}33`
  const shadow = selected ? '0 0 0 3px rgba(79,124,255,0.3), 0 4px 12px rgba(0,0,0,0.5)' : '0 2px 8px rgba(0,0,0,0.4)'
  return L.divIcon({
    className: '',
    html: `
      <div style="
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: ${color};
        border: ${border};
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: 700;
        font-size: ${fontSize}px;
        font-family: Inter, sans-serif;
        box-shadow: ${shadow};
        cursor: pointer;
        transition: all 0.2s ease;
      ">${initials}</div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -(size / 2 + 4)],
  })
}

const statusColors: Record<string, string> = {
  'Livré': '#10b981',
  'En cours': '#4F7CFF',
  'En attente': '#f59e0b',
  'Échec': '#ef4444',
}

function createDeliveryIcon(status: string) {
  const color = statusColors[status] ?? '#94a3b8'
  return L.divIcon({
    className: '',
    html: `
      <div style="
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: ${color};
        border: 2px solid white;
        box-shadow: 0 2px 6px rgba(0,0,0,0.4);
        cursor: pointer;
      "></div>
    `,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
    popupAnchor: [0, -14],
  })
}

interface FleetMapProps {
  drivers: Driver[]
  deliveries: Delivery[]
  selectedDriverId: string | null
  onDriverClick: (driverId: string) => void
  height?: string
  zoom?: number
}

export default function FleetMap({
  drivers,
  deliveries,
  selectedDriverId,
  onDriverClick,
  height = '100%',
  zoom = 13,
}: FleetMapProps) {
  return (
    <MapContainer
      center={[48.8600, 2.3322]}
      zoom={zoom}
      style={{ height, width: '100%' }}
      zoomControl={true}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution="&copy; OpenStreetMap &copy; CARTO"
        subdomains="abcd"
        maxZoom={19}
      />

      {/* Driver markers */}
      {drivers.map(driver => (
        <Marker
          key={driver.id}
          position={[driver.lat, driver.lng]}
          icon={createDriverIcon(driver.initials, driver.color, selectedDriverId === driver.id)}
          eventHandlers={{
            click: () => onDriverClick(driver.id),
          }}
        >
          <Popup>
            <div style={{ minWidth: 160 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: driver.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontWeight: 700, fontSize: 12,
                  fontFamily: 'Inter, sans-serif',
                  flexShrink: 0,
                }}>{driver.initials}</div>
                <div>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: 13, color: '#e2e8f0' }}>{driver.name}</p>
                  <p style={{ margin: 0, fontSize: 11, color: '#94a3b8' }}>{driver.status}</p>
                </div>
              </div>
              <p style={{ margin: 0, fontSize: 11, color: '#64748b' }}>{driver.vehicle}</p>
            </div>
          </Popup>
        </Marker>
      ))}

      {/* Delivery markers */}
      {deliveries.map(delivery => (
        <Marker
          key={delivery.id}
          position={[delivery.lat, delivery.lng]}
          icon={createDeliveryIcon(delivery.status)}
        >
          <Popup>
            <div style={{ minWidth: 160 }}>
              <p style={{ margin: '0 0 4px', fontWeight: 700, fontSize: 12, color: '#4F7CFF', letterSpacing: '0.05em' }}>
                {delivery.trackingNumber}
              </p>
              <p style={{ margin: '0 0 2px', fontSize: 13, fontWeight: 600, color: '#e2e8f0' }}>
                {delivery.recipientName}
              </p>
              <p style={{ margin: '0 0 6px', fontSize: 11, color: '#94a3b8' }}>
                {delivery.recipientAddress}, {delivery.city}
              </p>
              <span style={{
                display: 'inline-block',
                padding: '2px 8px',
                borderRadius: 9999,
                fontSize: 11,
                fontWeight: 600,
                background: `${statusColors[delivery.status]}20`,
                color: statusColors[delivery.status] ?? '#94a3b8',
              }}>{delivery.status}</span>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
