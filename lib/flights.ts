import type { Flight, Airport } from './types'

// Major US airports for our USA-focused market
export const airports: Airport[] = [
  { code: 'MIA', name: 'Miami International', city: 'Miami', state: 'FL', country: 'USA' },
  { code: 'LAX', name: 'Los Angeles International', city: 'Los Angeles', state: 'CA', country: 'USA' },
  { code: 'JFK', name: 'John F. Kennedy International', city: 'New York', state: 'NY', country: 'USA' },
  { code: 'ORD', name: "O'Hare International", city: 'Chicago', state: 'IL', country: 'USA' },
  { code: 'DFW', name: 'Dallas/Fort Worth International', city: 'Dallas', state: 'TX', country: 'USA' },
  { code: 'ATL', name: 'Hartsfield-Jackson Atlanta', city: 'Atlanta', state: 'GA', country: 'USA' },
  { code: 'DEN', name: 'Denver International', city: 'Denver', state: 'CO', country: 'USA' },
  { code: 'SFO', name: 'San Francisco International', city: 'San Francisco', state: 'CA', country: 'USA' },
  { code: 'SEA', name: 'Seattle-Tacoma International', city: 'Seattle', state: 'WA', country: 'USA' },
  { code: 'PHX', name: 'Phoenix Sky Harbor', city: 'Phoenix', state: 'AZ', country: 'USA' },
  { code: 'LAS', name: 'Harry Reid International', city: 'Las Vegas', state: 'NV', country: 'USA' },
  { code: 'AUS', name: 'Austin-Bergstrom International', city: 'Austin', state: 'TX', country: 'USA' },
  { code: 'SAN', name: 'San Diego International', city: 'San Diego', state: 'CA', country: 'USA' },
  { code: 'TPA', name: 'Tampa International', city: 'Tampa', state: 'FL', country: 'USA' },
  { code: 'MSP', name: 'Minneapolis-Saint Paul International', city: 'Minneapolis', state: 'MN', country: 'USA' },
  // Destination airports
  { code: 'CUN', name: 'Cancun International', city: 'Cancun', state: 'Quintana Roo', country: 'Mexico' },
  { code: 'SJD', name: 'Los Cabos International', city: 'San Jose del Cabo', state: 'Baja California', country: 'Mexico' },
  { code: 'MBJ', name: 'Sangster International', city: 'Montego Bay', state: 'Jamaica', country: 'Jamaica' },
  { code: 'PUJ', name: 'Punta Cana International', city: 'Punta Cana', state: 'La Altagracia', country: 'Dominican Republic' },
  { code: 'PSP', name: 'Palm Springs International', city: 'Palm Springs', state: 'CA', country: 'USA' },
]

// Map resorts to their nearest airports
export const resortAirports: Record<string, string> = {
  'desire-riviera-maya': 'CUN',
  'desire-pearl': 'CUN',
  'temptation-cancun': 'CUN',
  'excellence-riviera': 'CUN',
  'hedonism-jamaica': 'MBJ',
  'secrets-cap-cana': 'PUJ',
  'caliente-tampa': 'TPA',
  'sea-mountain': 'PSP',
}

// Sample flight routes with pricing
export const flightRoutes: {
  from: string
  to: string
  airlines: string[]
  basePriceEconomy: number
  basePriceBusiness: number
  flightDuration: string
  directAvailable: boolean
}[] = [
  // Miami routes
  { from: 'MIA', to: 'CUN', airlines: ['American', 'United', 'Delta'], basePriceEconomy: 280, basePriceBusiness: 850, flightDuration: '1h 30m', directAvailable: true },
  { from: 'MIA', to: 'MBJ', airlines: ['American', 'JetBlue'], basePriceEconomy: 320, basePriceBusiness: 950, flightDuration: '1h 45m', directAvailable: true },
  { from: 'MIA', to: 'PUJ', airlines: ['American', 'JetBlue', 'Spirit'], basePriceEconomy: 290, basePriceBusiness: 880, flightDuration: '2h 30m', directAvailable: true },
  // LA routes
  { from: 'LAX', to: 'CUN', airlines: ['American', 'United', 'Delta', 'Alaska'], basePriceEconomy: 380, basePriceBusiness: 1200, flightDuration: '4h 30m', directAvailable: true },
  { from: 'LAX', to: 'MBJ', airlines: ['American', 'Delta'], basePriceEconomy: 450, basePriceBusiness: 1400, flightDuration: '5h 15m', directAvailable: false },
  { from: 'LAX', to: 'PSP', airlines: ['United', 'Alaska'], basePriceEconomy: 120, basePriceBusiness: 350, flightDuration: '0h 55m', directAvailable: true },
  // NYC routes
  { from: 'JFK', to: 'CUN', airlines: ['American', 'Delta', 'JetBlue'], basePriceEconomy: 340, basePriceBusiness: 1100, flightDuration: '4h 0m', directAvailable: true },
  { from: 'JFK', to: 'MBJ', airlines: ['American', 'Delta', 'JetBlue'], basePriceEconomy: 360, basePriceBusiness: 1150, flightDuration: '3h 50m', directAvailable: true },
  { from: 'JFK', to: 'PUJ', airlines: ['American', 'Delta', 'JetBlue'], basePriceEconomy: 350, basePriceBusiness: 1100, flightDuration: '3h 45m', directAvailable: true },
  // Chicago routes
  { from: 'ORD', to: 'CUN', airlines: ['American', 'United', 'Southwest'], basePriceEconomy: 350, basePriceBusiness: 1050, flightDuration: '3h 45m', directAvailable: true },
  { from: 'ORD', to: 'MBJ', airlines: ['American', 'United'], basePriceEconomy: 420, basePriceBusiness: 1300, flightDuration: '4h 0m', directAvailable: true },
  // Dallas routes
  { from: 'DFW', to: 'CUN', airlines: ['American', 'Spirit', 'Frontier'], basePriceEconomy: 320, basePriceBusiness: 980, flightDuration: '2h 45m', directAvailable: true },
  { from: 'DFW', to: 'MBJ', airlines: ['American'], basePriceEconomy: 400, basePriceBusiness: 1250, flightDuration: '3h 30m', directAvailable: true },
  // Atlanta routes
  { from: 'ATL', to: 'CUN', airlines: ['Delta', 'Spirit', 'Frontier'], basePriceEconomy: 310, basePriceBusiness: 950, flightDuration: '2h 30m', directAvailable: true },
  { from: 'ATL', to: 'MBJ', airlines: ['Delta', 'Spirit'], basePriceEconomy: 330, basePriceBusiness: 1000, flightDuration: '2h 45m', directAvailable: true },
  { from: 'ATL', to: 'PUJ', airlines: ['Delta', 'JetBlue'], basePriceEconomy: 340, basePriceBusiness: 1020, flightDuration: '3h 15m', directAvailable: true },
  // Denver routes
  { from: 'DEN', to: 'CUN', airlines: ['United', 'Frontier', 'Southwest'], basePriceEconomy: 380, basePriceBusiness: 1150, flightDuration: '4h 0m', directAvailable: true },
  // San Francisco routes
  { from: 'SFO', to: 'CUN', airlines: ['United', 'Alaska'], basePriceEconomy: 420, basePriceBusiness: 1300, flightDuration: '5h 0m', directAvailable: true },
  { from: 'SFO', to: 'PSP', airlines: ['United', 'Alaska'], basePriceEconomy: 140, basePriceBusiness: 400, flightDuration: '1h 20m', directAvailable: true },
  { from: 'SFO', to: 'MBJ', airlines: ['United', 'Delta'], basePriceEconomy: 480, basePriceBusiness: 1450, flightDuration: '6h 30m', directAvailable: false },
  { from: 'SFO', to: 'PUJ', airlines: ['United', 'American'], basePriceEconomy: 500, basePriceBusiness: 1500, flightDuration: '6h 45m', directAvailable: false },
  // Austin routes  
  { from: 'AUS', to: 'CUN', airlines: ['American', 'United', 'Southwest'], basePriceEconomy: 340, basePriceBusiness: 1020, flightDuration: '2h 30m', directAvailable: true },
  { from: 'AUS', to: 'MBJ', airlines: ['American', 'United'], basePriceEconomy: 420, basePriceBusiness: 1280, flightDuration: '4h 15m', directAvailable: false },
  { from: 'AUS', to: 'PUJ', airlines: ['American'], basePriceEconomy: 450, basePriceBusiness: 1350, flightDuration: '4h 30m', directAvailable: false },
  // San Diego routes
  { from: 'SAN', to: 'CUN', airlines: ['American', 'Alaska', 'Southwest'], basePriceEconomy: 360, basePriceBusiness: 1100, flightDuration: '4h 0m', directAvailable: true },
  { from: 'SAN', to: 'PSP', airlines: ['Southwest'], basePriceEconomy: 90, basePriceBusiness: 250, flightDuration: '0h 45m', directAvailable: true },
  // Tampa routes (for Caliente)
  { from: 'TPA', to: 'CUN', airlines: ['American', 'Southwest', 'Spirit'], basePriceEconomy: 260, basePriceBusiness: 800, flightDuration: '2h 0m', directAvailable: true },
  { from: 'TPA', to: 'MBJ', airlines: ['American', 'Southwest'], basePriceEconomy: 280, basePriceBusiness: 850, flightDuration: '2h 15m', directAvailable: true },
]

// Function to find nearest airport by city/state
export function findNearestAirport(city: string, state: string): Airport | null {
  const cityLower = city.toLowerCase()
  const stateLower = state.toLowerCase()
  
  // City-specific airport mapping (for cities with dedicated airports)
  const cityToAirport: Record<string, string> = {
    'san francisco': 'SFO',
    'miami': 'MIA',
    'los angeles': 'LAX',
    'new york': 'JFK',
    'chicago': 'ORD',
    'dallas': 'DFW',
    'atlanta': 'ATL',
    'denver': 'DEN',
    'seattle': 'SEA',
    'phoenix': 'PHX',
    'las vegas': 'LAS',
    'austin': 'AUS',
    'san diego': 'SAN',
    'tampa': 'TPA',
    'minneapolis': 'MSP',
  }
  
  // Check city-specific mapping first
  const cityAirportCode = cityToAirport[cityLower]
  if (cityAirportCode) {
    const cityAirport = airports.find(a => a.code === cityAirportCode)
    if (cityAirport) return cityAirport
  }
  
  // Direct match by city and state
  let match = airports.find(a => 
    a.city.toLowerCase() === cityLower && 
    (a.state?.toLowerCase() === stateLower || a.country.toLowerCase() === stateLower)
  )
  if (match) return match
  
  // State match for USA airports
  match = airports.find(a => 
    a.state?.toLowerCase() === stateLower && 
    a.country === 'USA'
  )
  if (match) return match
  
  // Default to major hubs by region
  const stateToHub: Record<string, string> = {
    'fl': 'MIA', 'florida': 'MIA',
    'ga': 'ATL', 'georgia': 'ATL',
    'tx': 'DFW', 'texas': 'DFW',
    'ca': 'LAX', 'california': 'LAX',
    'ny': 'JFK', 'new york': 'JFK',
    'il': 'ORD', 'illinois': 'ORD',
    'wa': 'SEA', 'washington': 'SEA',
    'co': 'DEN', 'colorado': 'DEN',
    'az': 'PHX', 'arizona': 'PHX',
    'nv': 'LAS', 'nevada': 'LAS',
    'mn': 'MSP', 'minnesota': 'MSP',
  }
  
  const hubCode = stateToHub[stateLower]
  if (hubCode) {
    return airports.find(a => a.code === hubCode) || null
  }
  
  // Default to JFK
  return airports.find(a => a.code === 'JFK') || null
}

// Generate flight options for a trip
export function generateFlightOptions(
  fromCity: string,
  fromState: string,
  toResortId: string,
  departDate: string,
  returnDate: string
): Flight[] {
  const fromAirport = findNearestAirport(fromCity, fromState)
  const toAirportCode = resortAirports[toResortId]
  
  if (!fromAirport || !toAirportCode) return []
  
  const toAirport = airports.find(a => a.code === toAirportCode)
  if (!toAirport) return []
  
  // Find route
  const route = flightRoutes.find(r => 
    r.from === fromAirport.code && r.to === toAirportCode
  )
  
  if (!route) {
    // No direct route, try connecting through Miami or Dallas
    const connectingHubs = ['MIA', 'DFW', 'ATL']
    for (const hub of connectingHubs) {
      const leg1 = flightRoutes.find(r => r.from === fromAirport.code && r.to === hub)
      const leg2 = flightRoutes.find(r => r.from === hub && r.to === toAirportCode)
      if (leg1 && leg2) {
        // Return connecting flight option
        return generateFlightsForRoute(
          fromAirport,
          toAirport,
          {
            ...leg1,
            basePriceEconomy: leg1.basePriceEconomy + leg2.basePriceEconomy,
            basePriceBusiness: leg1.basePriceBusiness + leg2.basePriceBusiness,
            flightDuration: 'Multiple segments',
            directAvailable: false,
          },
          departDate,
          returnDate
        )
      }
    }
    return []
  }
  
  return generateFlightsForRoute(fromAirport, toAirport, route, departDate, returnDate)
}

function generateFlightsForRoute(
  fromAirport: Airport,
  toAirport: Airport,
  route: typeof flightRoutes[0],
  departDate: string,
  returnDate: string
): Flight[] {
  const flights: Flight[] = []
  const departureTimes = ['06:00', '09:30', '13:00', '16:30', '19:00']
  
  // Price variation by departure time (early morning and late evening slightly cheaper)
  const priceMultipliers = [0.9, 1.0, 1.1, 1.05, 0.95]
  
  for (let i = 0; i < route.airlines.length; i++) {
    const airline = route.airlines[i]
    const departureTime = departureTimes[i % departureTimes.length]
    const priceMultiplier = priceMultipliers[i % priceMultipliers.length]
    
    // Economy outbound
    flights.push({
      id: `flight-${fromAirport.code}-${toAirport.code}-${airline.toLowerCase()}-eco-out`,
      airline,
      flightNumber: `${airline.substring(0, 2).toUpperCase()}${100 + i * 50}`,
      departure: {
        airport: fromAirport,
        time: departureTime,
        date: departDate,
      },
      arrival: {
        airport: toAirport,
        time: calculateArrivalTime(departureTime, route.flightDuration),
        date: departDate,
      },
      duration: route.flightDuration,
      class: 'economy',
      price: Math.round(route.basePriceEconomy * priceMultiplier),
      seatsAvailable: Math.floor(Math.random() * 20) + 5,
      direct: route.directAvailable,
      direction: 'outbound',
    })
    
    // Business outbound
    flights.push({
      id: `flight-${fromAirport.code}-${toAirport.code}-${airline.toLowerCase()}-bus-out`,
      airline,
      flightNumber: `${airline.substring(0, 2).toUpperCase()}${100 + i * 50}`,
      departure: {
        airport: fromAirport,
        time: departureTime,
        date: departDate,
      },
      arrival: {
        airport: toAirport,
        time: calculateArrivalTime(departureTime, route.flightDuration),
        date: departDate,
      },
      duration: route.flightDuration,
      class: 'business',
      price: Math.round(route.basePriceBusiness * priceMultiplier),
      seatsAvailable: Math.floor(Math.random() * 8) + 2,
      direct: route.directAvailable,
      direction: 'outbound',
    })
    
    // Return flights (slightly different times)
    const returnTime = departureTimes[(i + 2) % departureTimes.length]
    
    flights.push({
      id: `flight-${toAirport.code}-${fromAirport.code}-${airline.toLowerCase()}-eco-ret`,
      airline,
      flightNumber: `${airline.substring(0, 2).toUpperCase()}${200 + i * 50}`,
      departure: {
        airport: toAirport,
        time: returnTime,
        date: returnDate,
      },
      arrival: {
        airport: fromAirport,
        time: calculateArrivalTime(returnTime, route.flightDuration),
        date: returnDate,
      },
      duration: route.flightDuration,
      class: 'economy',
      price: Math.round(route.basePriceEconomy * priceMultiplier),
      seatsAvailable: Math.floor(Math.random() * 20) + 5,
      direct: route.directAvailable,
      direction: 'return',
    })
    
    flights.push({
      id: `flight-${toAirport.code}-${fromAirport.code}-${airline.toLowerCase()}-bus-ret`,
      airline,
      flightNumber: `${airline.substring(0, 2).toUpperCase()}${200 + i * 50}`,
      departure: {
        airport: toAirport,
        time: returnTime,
        date: returnDate,
      },
      arrival: {
        airport: fromAirport,
        time: calculateArrivalTime(returnTime, route.flightDuration),
        date: returnDate,
      },
      duration: route.flightDuration,
      class: 'business',
      price: Math.round(route.basePriceBusiness * priceMultiplier),
      seatsAvailable: Math.floor(Math.random() * 8) + 2,
      direct: route.directAvailable,
      direction: 'return',
    })
  }
  
  return flights
}

function calculateArrivalTime(departureTime: string, duration: string): string {
  const [depHours, depMins] = departureTime.split(':').map(Number)
  
  // Parse duration like "1h 30m" or "4h 0m"
  const durationMatch = duration.match(/(\d+)h\s*(\d+)m/)
  if (!durationMatch) return departureTime
  
  const durationHours = parseInt(durationMatch[1])
  const durationMins = parseInt(durationMatch[2])
  
  let arrivalMins = depMins + durationMins
  let arrivalHours = depHours + durationHours + Math.floor(arrivalMins / 60)
  arrivalMins = arrivalMins % 60
  arrivalHours = arrivalHours % 24
  
  return `${arrivalHours.toString().padStart(2, '0')}:${arrivalMins.toString().padStart(2, '0')}`
}
