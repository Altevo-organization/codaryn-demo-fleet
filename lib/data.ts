export const company = {
  name: 'TransRapide',
  tagline: 'Logistique & Livraisons',
}

export type DeliveryStatus = 'Livré' | 'En cours' | 'En attente' | 'Échec'
export type DriverStatus = 'En tournée' | 'Disponible' | 'Hors service'

export interface Driver {
  id: string
  initials: string
  name: string
  phone: string
  vehicle: string
  status: DriverStatus
  lat: number
  lng: number
  color: string
  tourId: string | null
}

export interface Delivery {
  id: string
  trackingNumber: string
  recipientName: string
  recipientAddress: string
  city: string
  lat: number
  lng: number
  status: DeliveryStatus
  driverId: string
  tourId: string
  scheduledTime: string
  deliveredTime: string | null
  weight: string
  instructions: string
  timeline: { time: string; event: string; location: string }[]
}

export interface Tour {
  id: string
  name: string
  driverId: string
  date: string
  status: 'En cours' | 'Terminée' | 'Planifiée'
  deliveryIds: string[]
  startTime: string
  estimatedEnd: string
  distanceKm: number
}

export const drivers: Driver[] = [
  { id: 'd1', initials: 'KM', name: 'Karim Moussaoui', phone: '+33 6 12 34 56 78', vehicle: 'Renault Master — 1234 AB 75', status: 'En tournée', lat: 48.8566, lng: 2.3522, color: '#4F7CFF', tourId: 't1' },
  { id: 'd2', initials: 'SB', name: 'Sophie Blanc', phone: '+33 6 23 45 67 89', vehicle: 'Ford Transit — 5678 CD 75', status: 'En tournée', lat: 48.8737, lng: 2.2950, color: '#10b981', tourId: 't2' },
  { id: 'd3', initials: 'RL', name: 'Romain Lefebvre', phone: '+33 6 34 56 78 90', vehicle: 'Citroën Jumper — 9012 EF 75', status: 'Disponible', lat: 48.8300, lng: 2.3700, color: '#f59e0b', tourId: null },
]

export const deliveries: Delivery[] = [
  // Karim's tour (t1) - Paris center
  {
    id: 'p1', trackingNumber: 'TR-2025-00142', recipientName: 'Marie Dubois', recipientAddress: '14 rue de Rivoli', city: 'Paris 1er',
    lat: 48.8553, lng: 2.3580, status: 'Livré', driverId: 'd1', tourId: 't1',
    scheduledTime: '09:00', deliveredTime: '09:14', weight: '2.4 kg', instructions: 'Déposer en boîte aux lettres si absent',
    timeline: [
      { time: '07:30', event: 'Colis pris en charge au dépôt', location: 'Dépôt TransRapide, Rungis' },
      { time: '08:45', event: 'En route vers le destinataire', location: 'Paris — A86' },
      { time: '09:14', event: 'Livré avec succès', location: '14 rue de Rivoli, Paris 1er' },
    ]
  },
  {
    id: 'p2', trackingNumber: 'TR-2025-00143', recipientName: 'Tech Solutions SAS', recipientAddress: '22 place Vendôme', city: 'Paris 1er',
    lat: 48.8672, lng: 2.3296, status: 'Livré', driverId: 'd1', tourId: 't1',
    scheduledTime: '09:30', deliveredTime: '09:52', weight: '8.1 kg', instructions: 'Livraison en main propre — demander M. Martin',
    timeline: [
      { time: '07:30', event: 'Colis pris en charge au dépôt', location: 'Dépôt TransRapide, Rungis' },
      { time: '09:52', event: 'Livré avec succès', location: '22 place Vendôme, Paris 1er' },
    ]
  },
  {
    id: 'p3', trackingNumber: 'TR-2025-00144', recipientName: 'Atelier Créatif', recipientAddress: '5 rue du Louvre', city: 'Paris 1er',
    lat: 48.8606, lng: 2.3450, status: 'En cours', driverId: 'd1', tourId: 't1',
    scheduledTime: '10:15', deliveredTime: null, weight: '1.2 kg', instructions: '',
    timeline: [
      { time: '07:30', event: 'Colis pris en charge au dépôt', location: 'Dépôt TransRapide, Rungis' },
      { time: '09:58', event: 'Chauffeur en route', location: 'Paris 1er' },
    ]
  },
  {
    id: 'p4', trackingNumber: 'TR-2025-00145', recipientName: 'Jean-Pierre Moreau', recipientAddress: '18 boulevard de Sébastopol', city: 'Paris 3e',
    lat: 48.8619, lng: 2.3530, status: 'En attente', driverId: 'd1', tourId: 't1',
    scheduledTime: '11:00', deliveredTime: null, weight: '0.8 kg', instructions: 'Code porte : 1234B',
    timeline: [
      { time: '07:30', event: 'Colis pris en charge au dépôt', location: 'Dépôt TransRapide, Rungis' },
    ]
  },
  // Sophie's tour (t2) - Paris west/17e
  {
    id: 'p5', trackingNumber: 'TR-2025-00146', recipientName: 'Cabinet Médical Wagram', recipientAddress: '48 avenue de Wagram', city: 'Paris 17e',
    lat: 48.8782, lng: 2.2978, status: 'Livré', driverId: 'd2', tourId: 't2',
    scheduledTime: '08:30', deliveredTime: '08:47', weight: '5.3 kg', instructions: 'Urgence médicale — livraison prioritaire',
    timeline: [
      { time: '07:30', event: 'Colis pris en charge au dépôt', location: 'Dépôt TransRapide, Rungis' },
      { time: '08:47', event: 'Livré avec succès', location: '48 avenue de Wagram, Paris 17e' },
    ]
  },
  {
    id: 'p6', trackingNumber: 'TR-2025-00147', recipientName: "Studio Photo Arc", recipientAddress: "12 rue de l'Arc de Triomphe", city: 'Paris 8e',
    lat: 48.8742, lng: 2.2957, status: 'En cours', driverId: 'd2', tourId: 't2',
    scheduledTime: '09:15', deliveredTime: null, weight: '12.0 kg', instructions: 'Matériel fragile — manipuler avec précaution',
    timeline: [
      { time: '07:30', event: 'Colis pris en charge au dépôt', location: 'Dépôt TransRapide, Rungis' },
      { time: '09:02', event: 'Chauffeur en route', location: 'Paris 8e' },
    ]
  },
  {
    id: 'p7', trackingNumber: 'TR-2025-00148', recipientName: 'Nexia Corp — RH', recipientAddress: '92 boulevard Haussmann', city: 'Paris 8e',
    lat: 48.8757, lng: 2.3134, status: 'En attente', driverId: 'd2', tourId: 't2',
    scheduledTime: '10:00', deliveredTime: null, weight: '3.7 kg', instructions: '',
    timeline: [
      { time: '07:30', event: 'Colis pris en charge au dépôt', location: 'Dépôt TransRapide, Rungis' },
    ]
  },
  {
    id: 'p8', trackingNumber: 'TR-2025-00149', recipientName: 'Pharmacie Lafayette', recipientAddress: '52 boulevard des Batignolles', city: 'Paris 17e',
    lat: 48.8837, lng: 2.3199, status: 'Échec', driverId: 'd2', tourId: 't2',
    scheduledTime: '10:45', deliveredTime: null, weight: '1.5 kg', instructions: 'Tentative de livraison échouée — absent',
    timeline: [
      { time: '07:30', event: 'Colis pris en charge au dépôt', location: 'Dépôt TransRapide, Rungis' },
      { time: '10:52', event: 'Tentative de livraison — destinataire absent', location: '52 boulevard des Batignolles, Paris 17e' },
      { time: '11:00', event: 'Avis de passage déposé', location: '52 boulevard des Batignolles, Paris 17e' },
    ]
  },
  // Extra packages for variety
  {
    id: 'p9', trackingNumber: 'TR-2025-00150', recipientName: "L'Atelier du Bois", recipientAddress: '8 rue de la Roquette', city: 'Paris 11e',
    lat: 48.8546, lng: 2.3734, status: 'En attente', driverId: 'd3', tourId: 't3',
    scheduledTime: '14:00', deliveredTime: null, weight: '22.0 kg', instructions: 'Colis lourd — prévoir transpalette',
    timeline: [
      { time: '07:30', event: 'Colis pris en charge au dépôt', location: 'Dépôt TransRapide, Rungis' },
    ]
  },
  {
    id: 'p10', trackingNumber: 'TR-2025-00151', recipientName: 'Mme Claire Petit', recipientAddress: '33 avenue Ledru-Rollin', city: 'Paris 12e',
    lat: 48.8498, lng: 2.3720, status: 'En attente', driverId: 'd3', tourId: 't3',
    scheduledTime: '14:30', deliveredTime: null, weight: '1.1 kg', instructions: '',
    timeline: [
      { time: '07:30', event: 'Colis pris en charge au dépôt', location: 'Dépôt TransRapide, Rungis' },
    ]
  },
  {
    id: 'p11', trackingNumber: 'TR-2025-00152', recipientName: 'Restaurant Le Zinc', recipientAddress: '7 rue de Charonne', city: 'Paris 11e',
    lat: 48.8555, lng: 2.3800, status: 'En attente', driverId: 'd3', tourId: 't3',
    scheduledTime: '15:00', deliveredTime: null, weight: '8.5 kg', instructions: 'Livraison cuisine — entrée de service',
    timeline: [
      { time: '07:30', event: 'Colis pris en charge au dépôt', location: 'Dépôt TransRapide, Rungis' },
    ]
  },
  {
    id: 'p12', trackingNumber: 'TR-2025-00153', recipientName: 'Sport & Co', recipientAddress: '120 rue du Faubourg Saint-Antoine', city: 'Paris 12e',
    lat: 48.8520, lng: 2.3780, status: 'En attente', driverId: 'd3', tourId: 't3',
    scheduledTime: '15:30', deliveredTime: null, weight: '4.2 kg', instructions: '',
    timeline: [
      { time: '07:30', event: 'Colis pris en charge au dépôt', location: 'Dépôt TransRapide, Rungis' },
    ]
  },
]

export const tours: Tour[] = [
  { id: 't1', name: 'Tournée Centre Paris', driverId: 'd1', date: '25 mars 2025', status: 'En cours', deliveryIds: ['p1','p2','p3','p4'], startTime: '07:30', estimatedEnd: '13:00', distanceKm: 18 },
  { id: 't2', name: 'Tournée Paris Ouest', driverId: 'd2', date: '25 mars 2025', status: 'En cours', deliveryIds: ['p5','p6','p7','p8'], startTime: '07:30', estimatedEnd: '12:30', distanceKm: 22 },
  { id: 't3', name: 'Tournée Paris Est', driverId: 'd3', date: '25 mars 2025', status: 'Planifiée', deliveryIds: ['p9','p10','p11','p12'], startTime: '13:30', estimatedEnd: '18:00', distanceKm: 15 },
]
