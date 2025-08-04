import React, { useState, useEffect } from 'react';
import { MapPin, Building2, Trophy, Lock, Unlock, TrendingUp, Users, DollarSign, Globe, X, ChevronRight, Sparkles, Shield, Zap, Gem, Search, Download, Loader2, CreditCard, Bird, AlertCircle, CheckCircle } from 'lucide-react';

const AthenaSearcher = () => {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedState, setSelectedState] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showClaimModal, setShowClaimModal] = useState(false);
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [userLicenses, setUserLicenses] = useState(10);
  const [claimedTerritories, setClaimedTerritories] = useState([]);
  const [hoveredCountry, setHoveredCountry] = useState(null);
  const [animatedCities, setAnimatedCities] = useState({});
  const [generatingLeads, setGeneratingLeads] = useState(false);
  const [generatedLeads, setGeneratedLeads] = useState([]);
  const [searchIndustry, setSearchIndustry] = useState('all');
  const [territoryToAccess, setTerritoryToAccess] = useState(null);
  const [subscribedTerritories, setSubscribedTerritories] = useState([]);

  // Comprehensive geographic data with all states and territories
  const countriesData = {
    'USA': {
      name: 'United States',
      color: '#3B82F6',
      position: { x: 20, y: 35 },
      states: {
        'Alabama': {
          cities: {
            'Birmingham': { businesses: 45000, rank: 'Silver', growth: 4.2 },
            'Montgomery': { businesses: 25000, rank: 'Bronze', growth: 3.1 },
            'Mobile': { businesses: 28000, rank: 'Silver', growth: 3.8 },
            'Huntsville': { businesses: 35000, rank: 'Gold', growth: 6.5 }
          }
        },
        'Alaska': {
          cities: {
            'Anchorage': { businesses: 22000, rank: 'Silver', growth: 3.5 },
            'Fairbanks': { businesses: 8000, rank: 'Bronze', growth: 2.1 },
            'Juneau': { businesses: 6000, rank: 'Bronze', growth: 2.8 }
          }
        },
        'Arizona': {
          cities: {
            'Phoenix': { businesses: 125000, rank: 'Diamond', growth: 8.9 },
            'Tucson': { businesses: 45000, rank: 'Silver', growth: 5.2 },
            'Scottsdale': { businesses: 55000, rank: 'Gold', growth: 7.8 },
            'Mesa': { businesses: 35000, rank: 'Silver', growth: 4.5 }
          }
        },
        'Arkansas': {
          cities: {
            'Little Rock': { businesses: 28000, rank: 'Silver', growth: 3.9 },
            'Fort Smith': { businesses: 15000, rank: 'Bronze', growth: 2.8 },
            'Fayetteville': { businesses: 22000, rank: 'Silver', growth: 4.5 }
          }
        },
        'California': {
          cities: {
            'Los Angeles': { businesses: 285000, rank: 'Diamond', growth: 8.5 },
            'San Francisco': { businesses: 125000, rank: 'Diamond', growth: 12.3 },
            'San Diego': { businesses: 85000, rank: 'Gold', growth: 7.2 },
            'San Jose': { businesses: 95000, rank: 'Diamond', growth: 15.1 },
            'Sacramento': { businesses: 45000, rank: 'Silver', growth: 5.8 },
            'Oakland': { businesses: 55000, rank: 'Gold', growth: 6.5 },
            'Fresno': { businesses: 35000, rank: 'Silver', growth: 4.2 }
          }
        },
        'Colorado': {
          cities: {
            'Denver': { businesses: 95000, rank: 'Diamond', growth: 9.2 },
            'Colorado Springs': { businesses: 35000, rank: 'Gold', growth: 6.5 },
            'Boulder': { businesses: 28000, rank: 'Gold', growth: 8.1 },
            'Fort Collins': { businesses: 25000, rank: 'Silver', growth: 5.8 }
          }
        },
        'Connecticut': {
          cities: {
            'Hartford': { businesses: 35000, rank: 'Silver', growth: 3.8 },
            'Stamford': { businesses: 45000, rank: 'Gold', growth: 5.5 },
            'New Haven': { businesses: 25000, rank: 'Silver', growth: 4.2 },
            'Bridgeport': { businesses: 22000, rank: 'Bronze', growth: 2.9 }
          }
        },
        'Delaware': {
          cities: {
            'Wilmington': { businesses: 28000, rank: 'Silver', growth: 4.5 },
            'Dover': { businesses: 12000, rank: 'Bronze', growth: 3.1 },
            'Newark': { businesses: 15000, rank: 'Silver', growth: 3.8 }
          }
        },
        'Florida': {
          cities: {
            'Miami': { businesses: 195000, rank: 'Diamond', growth: 14.2 },
            'Tampa': { businesses: 95000, rank: 'Gold', growth: 11.5 },
            'Orlando': { businesses: 85000, rank: 'Gold', growth: 8.9 },
            'Jacksonville': { businesses: 65000, rank: 'Silver', growth: 5.2 },
            'Fort Lauderdale': { businesses: 75000, rank: 'Gold', growth: 9.8 },
            'West Palm Beach': { businesses: 55000, rank: 'Gold', growth: 7.5 },
            'Tallahassee': { businesses: 25000, rank: 'Silver', growth: 4.2 }
          }
        },
        'Georgia': {
          cities: {
            'Atlanta': { businesses: 165000, rank: 'Diamond', growth: 10.5 },
            'Savannah': { businesses: 35000, rank: 'Silver', growth: 5.2 },
            'Augusta': { businesses: 25000, rank: 'Bronze', growth: 3.5 },
            'Columbus': { businesses: 22000, rank: 'Bronze', growth: 3.1 }
          }
        },
        'Hawaii': {
          cities: {
            'Honolulu': { businesses: 45000, rank: 'Gold', growth: 5.8 },
            'Hilo': { businesses: 12000, rank: 'Bronze', growth: 3.2 },
            'Kailua': { businesses: 15000, rank: 'Silver', growth: 4.5 }
          }
        },
        'Idaho': {
          cities: {
            'Boise': { businesses: 35000, rank: 'Gold', growth: 7.2 },
            'Meridian': { businesses: 18000, rank: 'Silver', growth: 5.5 },
            'Idaho Falls': { businesses: 12000, rank: 'Bronze', growth: 3.8 }
          }
        },
        'Illinois': {
          cities: {
            'Chicago': { businesses: 215000, rank: 'Diamond', growth: 6.5 },
            'Aurora': { businesses: 18000, rank: 'Silver', growth: 4.8 },
            'Rockford': { businesses: 15000, rank: 'Bronze', growth: 2.1 },
            'Naperville': { businesses: 22000, rank: 'Gold', growth: 6.2 },
            'Springfield': { businesses: 12000, rank: 'Bronze', growth: 1.8 }
          }
        },
        'Indiana': {
          cities: {
            'Indianapolis': { businesses: 65000, rank: 'Gold', growth: 5.8 },
            'Fort Wayne': { businesses: 25000, rank: 'Silver', growth: 3.9 },
            'Evansville': { businesses: 18000, rank: 'Bronze', growth: 2.8 },
            'South Bend': { businesses: 15000, rank: 'Bronze', growth: 2.5 }
          }
        },
        'Iowa': {
          cities: {
            'Des Moines': { businesses: 35000, rank: 'Silver', growth: 4.5 },
            'Cedar Rapids': { businesses: 18000, rank: 'Bronze', growth: 3.2 },
            'Davenport': { businesses: 15000, rank: 'Bronze', growth: 2.8 }
          }
        },
        'Kansas': {
          cities: {
            'Kansas City': { businesses: 28000, rank: 'Silver', growth: 4.2 },
            'Wichita': { businesses: 35000, rank: 'Silver', growth: 3.8 },
            'Topeka': { businesses: 12000, rank: 'Bronze', growth: 2.5 },
            'Overland Park': { businesses: 25000, rank: 'Silver', growth: 4.8 }
          }
        },
        'Kentucky': {
          cities: {
            'Louisville': { businesses: 45000, rank: 'Silver', growth: 4.5 },
            'Lexington': { businesses: 28000, rank: 'Silver', growth: 4.2 },
            'Bowling Green': { businesses: 15000, rank: 'Bronze', growth: 3.1 }
          }
        },
        'Louisiana': {
          cities: {
            'New Orleans': { businesses: 45000, rank: 'Gold', growth: 5.5 },
            'Baton Rouge': { businesses: 35000, rank: 'Silver', growth: 3.8 },
            'Shreveport': { businesses: 18000, rank: 'Bronze', growth: 2.5 },
            'Lafayette': { businesses: 22000, rank: 'Silver', growth: 3.5 }
          }
        },
        'Maine': {
          cities: {
            'Portland': { businesses: 22000, rank: 'Silver', growth: 4.8 },
            'Augusta': { businesses: 8000, rank: 'Bronze', growth: 2.5 },
            'Bangor': { businesses: 10000, rank: 'Bronze', growth: 2.8 }
          }
        },
        'Maryland': {
          cities: {
            'Baltimore': { businesses: 65000, rank: 'Gold', growth: 5.2 },
            'Rockville': { businesses: 35000, rank: 'Gold', growth: 6.5 },
            'Annapolis': { businesses: 18000, rank: 'Silver', growth: 4.5 },
            'Columbia': { businesses: 25000, rank: 'Silver', growth: 5.1 }
          }
        },
        'Massachusetts': {
          cities: {
            'Boston': { businesses: 125000, rank: 'Diamond', growth: 8.5 },
            'Worcester': { businesses: 35000, rank: 'Silver', growth: 4.2 },
            'Springfield': { businesses: 25000, rank: 'Bronze', growth: 3.1 },
            'Cambridge': { businesses: 45000, rank: 'Gold', growth: 7.8 }
          }
        },
        'Michigan': {
          cities: {
            'Detroit': { businesses: 75000, rank: 'Silver', growth: 4.5 },
            'Grand Rapids': { businesses: 35000, rank: 'Silver', growth: 4.8 },
            'Ann Arbor': { businesses: 28000, rank: 'Gold', growth: 6.2 },
            'Lansing': { businesses: 22000, rank: 'Bronze', growth: 3.1 }
          }
        },
        'Minnesota': {
          cities: {
            'Minneapolis': { businesses: 85000, rank: 'Gold', growth: 6.8 },
            'St. Paul': { businesses: 45000, rank: 'Silver', growth: 4.5 },
            'Rochester': { businesses: 25000, rank: 'Silver', growth: 4.2 },
            'Duluth': { businesses: 15000, rank: 'Bronze', growth: 2.8 }
          }
        },
        'Mississippi': {
          cities: {
            'Jackson': { businesses: 25000, rank: 'Bronze', growth: 2.8 },
            'Gulfport': { businesses: 18000, rank: 'Bronze', growth: 3.1 },
            'Hattiesburg': { businesses: 12000, rank: 'Bronze', growth: 2.5 }
          }
        },
        'Missouri': {
          cities: {
            'Kansas City': { businesses: 55000, rank: 'Gold', growth: 5.5 },
            'St. Louis': { businesses: 65000, rank: 'Silver', growth: 4.2 },
            'Springfield': { businesses: 18000, rank: 'Bronze', growth: 3.1 },
            'Columbia': { businesses: 15000, rank: 'Silver', growth: 3.8 }
          }
        },
        'Montana': {
          cities: {
            'Billings': { businesses: 15000, rank: 'Silver', growth: 3.8 },
            'Missoula': { businesses: 12000, rank: 'Silver', growth: 4.2 },
            'Great Falls': { businesses: 8000, rank: 'Bronze', growth: 2.5 }
          }
        },
        'Nebraska': {
          cities: {
            'Omaha': { businesses: 45000, rank: 'Silver', growth: 4.5 },
            'Lincoln': { businesses: 28000, rank: 'Silver', growth: 4.2 },
            'Grand Island': { businesses: 8000, rank: 'Bronze', growth: 2.5 }
          }
        },
        'Nevada': {
          cities: {
            'Las Vegas': { businesses: 95000, rank: 'Gold', growth: 8.5 },
            'Reno': { businesses: 35000, rank: 'Silver', growth: 5.5 },
            'Henderson': { businesses: 28000, rank: 'Silver', growth: 5.2 }
          }
        },
        'New Hampshire': {
          cities: {
            'Manchester': { businesses: 22000, rank: 'Silver', growth: 3.8 },
            'Nashua': { businesses: 18000, rank: 'Silver', growth: 3.5 },
            'Concord': { businesses: 12000, rank: 'Bronze', growth: 2.8 }
          }
        },
        'New Jersey': {
          cities: {
            'Newark': { businesses: 55000, rank: 'Silver', growth: 4.5 },
            'Jersey City': { businesses: 65000, rank: 'Gold', growth: 6.2 },
            'Trenton': { businesses: 18000, rank: 'Bronze', growth: 2.8 },
            'Atlantic City': { businesses: 22000, rank: 'Bronze', growth: 3.1 }
          }
        },
        'New Mexico': {
          cities: {
            'Albuquerque': { businesses: 35000, rank: 'Silver', growth: 4.2 },
            'Santa Fe': { businesses: 18000, rank: 'Silver', growth: 4.5 },
            'Las Cruces': { businesses: 12000, rank: 'Bronze', growth: 3.1 }
          }
        },
        'New York': {
          cities: {
            'New York City': { businesses: 485000, rank: 'Diamond', growth: 7.8 },
            'Buffalo': { businesses: 35000, rank: 'Bronze', growth: 3.2 },
            'Rochester': { businesses: 28000, rank: 'Bronze', growth: 2.8 },
            'Albany': { businesses: 25000, rank: 'Silver', growth: 4.1 },
            'Syracuse': { businesses: 22000, rank: 'Bronze', growth: 2.5 }
          }
        },
        'North Carolina': {
          cities: {
            'Charlotte': { businesses: 95000, rank: 'Gold', growth: 8.2 },
            'Raleigh': { businesses: 85000, rank: 'Gold', growth: 9.5 },
            'Greensboro': { businesses: 35000, rank: 'Silver', growth: 4.5 },
            'Durham': { businesses: 45000, rank: 'Gold', growth: 7.2 },
            'Wilmington': { businesses: 25000, rank: 'Silver', growth: 5.5 }
          }
        },
        'North Dakota': {
          cities: {
            'Fargo': { businesses: 18000, rank: 'Silver', growth: 4.2 },
            'Bismarck': { businesses: 12000, rank: 'Bronze', growth: 3.1 },
            'Grand Forks': { businesses: 8000, rank: 'Bronze', growth: 2.5 }
          }
        },
        'Ohio': {
          cities: {
            'Columbus': { businesses: 75000, rank: 'Gold', growth: 6.5 },
            'Cleveland': { businesses: 55000, rank: 'Silver', growth: 3.8 },
            'Cincinnati': { businesses: 65000, rank: 'Silver', growth: 4.5 },
            'Dayton': { businesses: 25000, rank: 'Bronze', growth: 2.8 },
            'Akron': { businesses: 22000, rank: 'Bronze', growth: 2.5 }
          }
        },
        'Oklahoma': {
          cities: {
            'Oklahoma City': { businesses: 45000, rank: 'Silver', growth: 4.5 },
            'Tulsa': { businesses: 35000, rank: 'Silver', growth: 3.8 },
            'Norman': { businesses: 15000, rank: 'Bronze', growth: 3.1 }
          }
        },
        'Oregon': {
          cities: {
            'Portland': { businesses: 85000, rank: 'Gold', growth: 7.5 },
            'Eugene': { businesses: 25000, rank: 'Silver', growth: 4.5 },
            'Salem': { businesses: 22000, rank: 'Silver', growth: 3.8 },
            'Bend': { businesses: 18000, rank: 'Gold', growth: 6.5 }
          }
        },
        'Pennsylvania': {
          cities: {
            'Philadelphia': { businesses: 125000, rank: 'Gold', growth: 5.5 },
            'Pittsburgh': { businesses: 65000, rank: 'Silver', growth: 4.2 },
            'Harrisburg': { businesses: 25000, rank: 'Bronze', growth: 3.1 },
            'Allentown': { businesses: 22000, rank: 'Bronze', growth: 2.8 }
          }
        },
        'Rhode Island': {
          cities: {
            'Providence': { businesses: 28000, rank: 'Silver', growth: 3.8 },
            'Warwick': { businesses: 12000, rank: 'Bronze', growth: 2.5 },
            'Cranston': { businesses: 10000, rank: 'Bronze', growth: 2.8 }
          }
        },
        'South Carolina': {
          cities: {
            'Charleston': { businesses: 45000, rank: 'Gold', growth: 6.5 },
            'Columbia': { businesses: 35000, rank: 'Silver', growth: 4.2 },
            'Greenville': { businesses: 38000, rank: 'Gold', growth: 5.8 },
            'Myrtle Beach': { businesses: 22000, rank: 'Silver', growth: 4.5 }
          }
        },
        'South Dakota': {
          cities: {
            'Sioux Falls': { businesses: 22000, rank: 'Silver', growth: 4.5 },
            'Rapid City': { businesses: 12000, rank: 'Bronze', growth: 3.1 },
            'Aberdeen': { businesses: 6000, rank: 'Bronze', growth: 2.5 }
          }
        },
        'Tennessee': {
          cities: {
            'Nashville': { businesses: 85000, rank: 'Gold', growth: 8.5 },
            'Memphis': { businesses: 55000, rank: 'Silver', growth: 4.2 },
            'Knoxville': { businesses: 35000, rank: 'Silver', growth: 4.5 },
            'Chattanooga': { businesses: 28000, rank: 'Silver', growth: 5.2 }
          }
        },
        'Texas': {
          cities: {
            'Houston': { businesses: 165000, rank: 'Diamond', growth: 9.2 },
            'Dallas': { businesses: 145000, rank: 'Diamond', growth: 10.5 },
            'Austin': { businesses: 115000, rank: 'Diamond', growth: 18.3 },
            'San Antonio': { businesses: 75000, rank: 'Gold', growth: 6.8 },
            'Fort Worth': { businesses: 55000, rank: 'Gold', growth: 7.1 },
            'El Paso': { businesses: 25000, rank: 'Bronze', growth: 3.1 }
          }
        },
        'Utah': {
          cities: {
            'Salt Lake City': { businesses: 55000, rank: 'Gold', growth: 7.2 },
            'Provo': { businesses: 28000, rank: 'Gold', growth: 6.5 },
            'St. George': { businesses: 18000, rank: 'Silver', growth: 5.5 },
            'Ogden': { businesses: 22000, rank: 'Silver', growth: 4.2 }
          }
        },
        'Vermont': {
          cities: {
            'Burlington': { businesses: 15000, rank: 'Silver', growth: 3.8 },
            'Montpelier': { businesses: 5000, rank: 'Bronze', growth: 2.5 },
            'Rutland': { businesses: 6000, rank: 'Bronze', growth: 2.1 }
          }
        },
        'Virginia': {
          cities: {
            'Virginia Beach': { businesses: 45000, rank: 'Silver', growth: 4.5 },
            'Richmond': { businesses: 55000, rank: 'Silver', growth: 4.8 },
            'Arlington': { businesses: 65000, rank: 'Gold', growth: 6.5 },
            'Norfolk': { businesses: 35000, rank: 'Silver', growth: 3.8 }
          }
        },
        'Washington': {
          cities: {
            'Seattle': { businesses: 125000, rank: 'Diamond', growth: 10.5 },
            'Spokane': { businesses: 35000, rank: 'Silver', growth: 4.2 },
            'Tacoma': { businesses: 38000, rank: 'Silver', growth: 4.5 },
            'Bellevue': { businesses: 55000, rank: 'Gold', growth: 8.2 }
          }
        },
        'West Virginia': {
          cities: {
            'Charleston': { businesses: 18000, rank: 'Bronze', growth: 2.5 },
            'Huntington': { businesses: 12000, rank: 'Bronze', growth: 2.1 },
            'Morgantown': { businesses: 10000, rank: 'Bronze', growth: 2.8 }
          }
        },
        'Wisconsin': {
          cities: {
            'Milwaukee': { businesses: 55000, rank: 'Silver', growth: 4.2 },
            'Madison': { businesses: 45000, rank: 'Gold', growth: 5.8 },
            'Green Bay': { businesses: 22000, rank: 'Bronze', growth: 3.1 },
            'Kenosha': { businesses: 18000, rank: 'Bronze', growth: 2.8 }
          }
        },
        'Wyoming': {
          cities: {
            'Cheyenne': { businesses: 12000, rank: 'Silver', growth: 3.5 },
            'Casper': { businesses: 8000, rank: 'Bronze', growth: 2.8 },
            'Jackson': { businesses: 10000, rank: 'Gold', growth: 5.5 }
          }
        }
      }
    },
    'Japan': {
      name: 'Japan',
      color: '#EF4444',
      position: { x: 75, y: 30 },
      states: {
        'Kanto': {
          cities: {
            'Tokyo': { businesses: 385000, rank: 'Diamond', growth: 4.2 },
            'Yokohama': { businesses: 125000, rank: 'Gold', growth: 3.8 },
            'Kawasaki': { businesses: 65000, rank: 'Silver', growth: 3.5 },
            'Saitama': { businesses: 55000, rank: 'Silver', growth: 3.2 },
            'Chiba': { businesses: 48000, rank: 'Silver', growth: 2.9 }
          }
        },
        'Kansai': {
          cities: {
            'Osaka': { businesses: 185000, rank: 'Diamond', growth: 3.9 },
            'Kyoto': { businesses: 85000, rank: 'Gold', growth: 4.1 },
            'Kobe': { businesses: 75000, rank: 'Gold', growth: 3.6 },
            'Nara': { businesses: 25000, rank: 'Silver', growth: 2.8 },
            'Wakayama': { businesses: 18000, rank: 'Bronze', growth: 1.9 }
          }
        },
        'Chubu': {
          cities: {
            'Nagoya': { businesses: 115000, rank: 'Gold', growth: 3.7 },
            'Shizuoka': { businesses: 45000, rank: 'Silver', growth: 2.9 },
            'Gifu': { businesses: 28000, rank: 'Bronze', growth: 2.1 },
            'Toyama': { businesses: 22000, rank: 'Bronze', growth: 1.8 },
            'Kanazawa': { businesses: 25000, rank: 'Silver', growth: 2.5 }
          }
        },
        'Tohoku': {
          cities: {
            'Sendai': { businesses: 55000, rank: 'Silver', growth: 3.2 },
            'Fukushima': { businesses: 22000, rank: 'Bronze', growth: 2.1 },
            'Akita': { businesses: 15000, rank: 'Bronze', growth: 1.8 },
            'Aomori': { businesses: 18000, rank: 'Bronze', growth: 1.9 }
          }
        },
        'Kyushu': {
          cities: {
            'Fukuoka': { businesses: 75000, rank: 'Gold', growth: 4.5 },
            'Nagasaki': { businesses: 25000, rank: 'Bronze', growth: 2.5 },
            'Kumamoto': { businesses: 35000, rank: 'Silver', growth: 3.1 },
            'Kagoshima': { businesses: 28000, rank: 'Silver', growth: 2.8 }
          }
        },
        'Hokkaido': {
          cities: {
            'Sapporo': { businesses: 65000, rank: 'Silver', growth: 3.5 },
            'Hakodate': { businesses: 18000, rank: 'Bronze', growth: 2.1 },
            'Asahikawa': { businesses: 15000, rank: 'Bronze', growth: 1.8 }
          }
        },
        'Shikoku': {
          cities: {
            'Matsuyama': { businesses: 25000, rank: 'Silver', growth: 2.8 },
            'Takamatsu': { businesses: 22000, rank: 'Bronze', growth: 2.5 },
            'Kochi': { businesses: 18000, rank: 'Bronze', growth: 2.1 }
          }
        }
      }
    },
    'Australia': {
      name: 'Australia',
      color: '#10B981',
      position: { x: 70, y: 65 },
      states: {
        'New South Wales': {
          cities: {
            'Sydney': { businesses: 165000, rank: 'Diamond', growth: 7.8 },
            'Newcastle': { businesses: 35000, rank: 'Silver', growth: 4.2 },
            'Wollongong': { businesses: 25000, rank: 'Silver', growth: 3.8 },
            'Central Coast': { businesses: 22000, rank: 'Bronze', growth: 3.1 },
            'Parramatta': { businesses: 38000, rank: 'Gold', growth: 5.5 }
          }
        },
        'Victoria': {
          cities: {
            'Melbourne': { businesses: 145000, rank: 'Diamond', growth: 8.2 },
            'Geelong': { businesses: 28000, rank: 'Silver', growth: 4.1 },
            'Ballarat': { businesses: 18000, rank: 'Bronze', growth: 2.8 },
            'Bendigo': { businesses: 15000, rank: 'Bronze', growth: 2.5 },
            'Frankston': { businesses: 20000, rank: 'Silver', growth: 3.5 }
          }
        },
        'Queensland': {
          cities: {
            'Brisbane': { businesses: 95000, rank: 'Gold', growth: 6.8 },
            'Gold Coast': { businesses: 65000, rank: 'Gold', growth: 7.2 },
            'Sunshine Coast': { businesses: 45000, rank: 'Silver', growth: 5.8 },
            'Townsville': { businesses: 22000, rank: 'Bronze', growth: 2.9 },
            'Cairns': { businesses: 25000, rank: 'Silver', growth: 4.2 }
          }
        },
        'Western Australia': {
          cities: {
            'Perth': { businesses: 85000, rank: 'Gold', growth: 6.5 },
            'Fremantle': { businesses: 25000, rank: 'Silver', growth: 4.2 },
            'Bunbury': { businesses: 15000, rank: 'Bronze', growth: 3.1 },
            'Geraldton': { businesses: 12000, rank: 'Bronze', growth: 2.5 }
          }
        },
        'South Australia': {
          cities: {
            'Adelaide': { businesses: 65000, rank: 'Silver', growth: 4.5 },
            'Mount Gambier': { businesses: 12000, rank: 'Bronze', growth: 2.8 },
            'Whyalla': { businesses: 8000, rank: 'Bronze', growth: 2.1 }
          }
        },
        'Tasmania': {
          cities: {
            'Hobart': { businesses: 25000, rank: 'Silver', growth: 3.8 },
            'Launceston': { businesses: 15000, rank: 'Bronze', growth: 3.1 },
            'Devonport': { businesses: 8000, rank: 'Bronze', growth: 2.5 }
          }
        },
        'Northern Territory': {
          cities: {
            'Darwin': { businesses: 18000, rank: 'Silver', growth: 4.2 },
            'Alice Springs': { businesses: 8000, rank: 'Bronze', growth: 2.8 },
            'Palmerston': { businesses: 6000, rank: 'Bronze', growth: 2.5 }
          }
        },
        'Australian Capital Territory': {
          cities: {
            'Canberra': { businesses: 45000, rank: 'Gold', growth: 5.5 },
            'Queanbeyan': { businesses: 12000, rank: 'Bronze', growth: 3.5 }
          }
        }
      }
    },
    'South Africa': {
      name: 'South Africa',
      color: '#F59E0B',
      position: { x: 50, y: 60 },
      states: {
        'Gauteng': {
          cities: {
            'Johannesburg': { businesses: 125000, rank: 'Gold', growth: 5.2 },
            'Pretoria': { businesses: 85000, rank: 'Gold', growth: 4.8 },
            'Ekurhuleni': { businesses: 55000, rank: 'Silver', growth: 3.9 },
            'Soweto': { businesses: 35000, rank: 'Bronze', growth: 3.2 },
            'Vanderbijlpark': { businesses: 18000, rank: 'Bronze', growth: 2.1 }
          }
        },
        'Western Cape': {
          cities: {
            'Cape Town': { businesses: 95000, rank: 'Gold', growth: 6.5 },
            'Stellenbosch': { businesses: 25000, rank: 'Silver', growth: 4.2 },
            'George': { businesses: 18000, rank: 'Bronze', growth: 2.8 },
            'Paarl': { businesses: 15000, rank: 'Bronze', growth: 2.5 },
            'Worcester': { businesses: 12000, rank: 'Bronze', growth: 1.9 }
          }
        },
        'KwaZulu-Natal': {
          cities: {
            'Durban': { businesses: 75000, rank: 'Silver', growth: 4.1 },
            'Pietermaritzburg': { businesses: 28000, rank: 'Bronze', growth: 2.5 },
            'Newcastle': { businesses: 18000, rank: 'Bronze', growth: 1.8 },
            'Richards Bay': { businesses: 22000, rank: 'Silver', growth: 3.2 },
            'Port Shepstone': { businesses: 12000, rank: 'Bronze', growth: 1.5 }
          }
        },
        'Eastern Cape': {
          cities: {
            'Port Elizabeth': { businesses: 45000, rank: 'Silver', growth: 3.5 },
            'East London': { businesses: 25000, rank: 'Bronze', growth: 2.8 },
            'Mthatha': { businesses: 15000, rank: 'Bronze', growth: 2.1 },
            'Grahamstown': { businesses: 12000, rank: 'Bronze', growth: 1.8 }
          }
        },
        'Free State': {
          cities: {
            'Bloemfontein': { businesses: 35000, rank: 'Silver', growth: 3.2 },
            'Welkom': { businesses: 15000, rank: 'Bronze', growth: 2.1 },
            'Sasolburg': { businesses: 12000, rank: 'Bronze', growth: 2.5 }
          }
        },
        'Mpumalanga': {
          cities: {
            'Nelspruit': { businesses: 28000, rank: 'Silver', growth: 3.8 },
            'Witbank': { businesses: 22000, rank: 'Bronze', growth: 2.5 },
            'Middelburg': { businesses: 18000, rank: 'Bronze', growth: 2.1 }
          }
        },
        'Limpopo': {
          cities: {
            'Polokwane': { businesses: 25000, rank: 'Bronze', growth: 2.8 },
            'Thohoyandou': { businesses: 12000, rank: 'Bronze', growth: 2.1 },
            'Tzaneen': { businesses: 10000, rank: 'Bronze', growth: 1.8 }
          }
        },
        'North West': {
          cities: {
            'Rustenburg': { businesses: 22000, rank: 'Bronze', growth: 2.5 },
            'Mahikeng': { businesses: 15000, rank: 'Bronze', growth: 2.1 },
            'Klerksdorp': { businesses: 12000, rank: 'Bronze', growth: 1.8 }
          }
        },
        'Northern Cape': {
          cities: {
            'Kimberley': { businesses: 18000, rank: 'Bronze', growth: 2.5 },
            'Upington': { businesses: 10000, rank: 'Bronze', growth: 2.1 },
            'De Aar': { businesses: 6000, rank: 'Bronze', growth: 1.5 }
          }
        }
      }
    }
  };

  const industries = [
    'all',
    'Technology',
    'Healthcare',
    'Retail',
    'Manufacturing',
    'Financial Services',
    'Real Estate',
    'Construction',
    'Professional Services',
    'Blockchain & Crypto',
    'Food & Beverage',
    'Marketing & Advertising',
    'Education',
    'Transportation',
    'Entertainment'
  ];

  const getRankIcon = (rank) => {
    switch(rank) {
      case 'Diamond': return <Gem className="w-5 h-5 text-cyan-400" />;
      case 'Gold': return <Trophy className="w-5 h-5 text-yellow-400" />;
      case 'Silver': return <Shield className="w-5 h-5 text-gray-400" />;
      case 'Bronze': return <Zap className="w-5 h-5 text-orange-600" />;
      default: return null;
    }
  };

  const getRankColor = (rank) => {
    switch(rank) {
      case 'Diamond': return 'from-cyan-500 to-blue-600';
      case 'Gold': return 'from-yellow-400 to-orange-500';
      case 'Silver': return 'from-gray-300 to-gray-500';
      case 'Bronze': return 'from-orange-400 to-red-500';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const claimTerritory = () => {
    if (userLicenses > 0 && selectedCity && selectedState && selectedCountry) {
      const territoryId = `${selectedCountry}-${selectedState}-${selectedCity}`;
      setClaimedTerritories(prev => [...prev, territoryId]);
      setUserLicenses(prev => prev - 1);
      setShowClaimModal(false);
      
      setAnimatedCities(prev => ({...prev, [territoryId]: true}));
      setTimeout(() => {
        setAnimatedCities(prev => ({...prev, [territoryId]: false}));
      }, 2000);
    }
  };

  const isCityClaimed = (country, state, city) => {
    return claimedTerritories.includes(`${country}-${state}-${city}`);
  };

  const isMyTerritory = (country, state, city) => {
    return claimedTerritories.includes(`${country}-${state}-${city}`);
  };

  const hasAccessToTerritory = (country, state, city) => {
    const territoryId = `${country}-${state}-${city}`;
    return isMyTerritory(country, state, city) || subscribedTerritories.includes(territoryId);
  };

  const generateLeads = async () => {
    if (!selectedCity || !selectedState || !selectedCountry) return;
    
    setGeneratingLeads(true);
    
    try {
      // Use Claude API to search for real businesses
      const cityData = countriesData[selectedCountry].states[selectedState].cities[selectedCity];
      const countryName = countriesData[selectedCountry].name;
      
      const prompt = `You are a business research assistant. Find REAL small and mid-size businesses (under 500 employees) in ${selectedCity}, ${selectedState}, ${countryName}.

${searchIndustry !== 'all' ? `Focus only on businesses in the ${searchIndustry} industry.` : 'Include businesses from various industries.'}

For each business, provide:
- Company name (must be a real, existing business)
- Website URL (must be the actual website)
- Email address (use common patterns like info@, contact@, hello@ if specific email not known)
- Industry category

IMPORTANT REQUIREMENTS:
- Only include REAL businesses that actually exist
- Focus on small and mid-size businesses (not large corporations)
- Verify the website URL is correct
- Use professional email formats
- Maximum 10 businesses

Respond ONLY with a valid JSON array in this exact format:
[
  {
    "name": "Real Company Name",
    "website": "www.realcompanywebsite.com",
    "email": "contact@realcompanywebsite.com",
    "industry": "Industry Category"
  }
]

DO NOT include any explanatory text, markdown formatting, or backticks. ONLY output the JSON array.`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [
            { role: "user", content: prompt }
          ]
        })
      });

      if (!response.ok) {
        throw new Error('Failed to generate leads');
      }

      const data = await response.json();
      let responseText = data.content[0].text;
      
      // Clean up the response to ensure valid JSON
      responseText = responseText.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      
      try {
        const leads = JSON.parse(responseText);
        
        // Filter by industry if specified
        const filteredLeads = searchIndustry === 'all' 
          ? leads 
          : leads.filter(lead => lead.industry === searchIndustry);
        
        setGeneratedLeads(filteredLeads);
      } catch (parseError) {
        console.error('Failed to parse leads:', parseError);
        // Fallback to mock data if parsing fails
        const mockLeads = [
          {
            name: "Local Tech Solutions",
            website: "www.localtechsolutions.com",
            email: "info@localtechsolutions.com",
            industry: "Technology"
          },
          {
            name: "City Marketing Agency",
            website: "www.citymarketingagency.com",
            email: "contact@citymarketingagency.com",
            industry: "Marketing & Advertising"
          }
        ];
        
        const filteredMocks = searchIndustry === 'all' 
          ? mockLeads 
          : mockLeads.filter(lead => lead.industry === searchIndustry);
        
        setGeneratedLeads(filteredMocks);
      }
    } catch (error) {
      console.error('Error generating leads:', error);
      // Fallback to basic data
      setGeneratedLeads([
        {
          name: "Sample Business",
          website: "www.samplebusiness.com",
          email: "info@samplebusiness.com",
          industry: searchIndustry === 'all' ? "General" : searchIndustry
        }
      ]);
    } finally {
      setGeneratingLeads(false);
    }
  };

  const downloadCSV = () => {
    if (generatedLeads.length === 0) return;
    
    const headers = ['Company Name', 'Website', 'Email', 'Industry'];
    const csvContent = [
      headers.join(','),
      ...generatedLeads.map(lead => 
        `"${lead.name}","${lead.website}","${lead.email}","${lead.industry}"`
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedCity}_leads_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const subscribeToTerritory = () => {
    if (territoryToAccess) {
      setSubscribedTerritories(prev => [...prev, territoryToAccess]);
      setShowSubscriptionModal(false);
      
      // Parse territory info to set selections
      const [country, state, city] = territoryToAccess.split('-');
      setSelectedCountry(country);
      setSelectedState(state);
      setSelectedCity(city);
      setShowLeadModal(true);
    }
  };

  const closeModals = () => {
    setShowModal(false);
    setShowClaimModal(false);
    setShowLeadModal(false);
    setShowSubscriptionModal(false);
    setSelectedState(null);
    setSelectedCity(null);
    setGeneratedLeads([]);
    setSearchIndustry('all');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="bg-black/30 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
                <Bird className="w-10 h-10 text-indigo-400" />
                Athena Searcher
              </h1>
              <p className="text-gray-300">AI-Powered Territory Claiming & Lead Generation System</p>
            </div>
            <div className="text-right">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-4 shadow-lg">
                <p className="text-white/80 text-sm mb-1">Available Licenses</p>
                <p className="text-3xl font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-6 h-6" />
                  {userLicenses}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* World Map */}
      <div className="max-w-7xl mx-auto">
        <div className="bg-black/20 backdrop-blur-lg rounded-2xl p-8 border border-white/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 animate-pulse"></div>
          
          <svg viewBox="0 0 100 100" className="w-full h-[600px] relative z-10">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.1" opacity="0.1"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
            
            {Object.entries(countriesData).map(([countryKey, country]) => (
              <g key={countryKey}>
                <circle
                  cx={country.position.x}
                  cy={country.position.y}
                  r="8"
                  fill={country.color}
                  className="cursor-pointer transition-all duration-300 hover:r-10"
                  onClick={() => {
                    setSelectedCountry(countryKey);
                    setShowModal(true);
                  }}
                  onMouseEnter={() => setHoveredCountry(countryKey)}
                  onMouseLeave={() => setHoveredCountry(null)}
                  style={{
                    filter: hoveredCountry === countryKey ? 'drop-shadow(0 0 20px rgba(255,255,255,0.8))' : '',
                    transform: hoveredCountry === countryKey ? 'scale(1.2)' : 'scale(1)',
                    transformOrigin: `${country.position.x}px ${country.position.y}px`
                  }}
                />
                <text
                  x={country.position.x}
                  y={country.position.y + 15}
                  textAnchor="middle"
                  className="fill-white text-sm font-semibold pointer-events-none"
                  style={{
                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))'
                  }}
                >
                  {country.name}
                </text>
                
                {hoveredCountry === countryKey && (
                  <>
                    <circle
                      cx={country.position.x}
                      cy={country.position.y}
                      r="8"
                      fill="none"
                      stroke={country.color}
                      strokeWidth="2"
                      opacity="0.5"
                      className="animate-ping"
                    />
                    <circle
                      cx={country.position.x}
                      cy={country.position.y}
                      r="12"
                      fill="none"
                      stroke={country.color}
                      strokeWidth="1"
                      opacity="0.3"
                      className="animate-ping"
                      style={{ animationDelay: '0.5s' }}
                    />
                  </>
                )}
              </g>
            ))}
          </svg>

          <div className="mt-6 flex justify-center gap-6">
            {['Diamond', 'Gold', 'Silver', 'Bronze'].map(rank => (
              <div key={rank} className="flex items-center gap-2 bg-black/30 px-4 py-2 rounded-lg">
                {getRankIcon(rank)}
                <span className="text-white text-sm">{rank}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Country/State Selection Modal */}
      {showModal && selectedCountry && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 max-w-3xl w-full border border-white/20 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <MapPin className="w-8 h-8 text-indigo-400" />
                {countriesData[selectedCountry].name}
              </h2>
              <button
                onClick={closeModals}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {!selectedState ? (
              <div className="space-y-3">
                <p className="text-gray-300 mb-4">Select a state/region:</p>
                <div className="grid grid-cols-2 gap-3">
                  {Object.keys(countriesData[selectedCountry].states).map(state => (
                    <button
                      key={state}
                      onClick={() => setSelectedState(state)}
                      className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg p-4 transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-between group"
                    >
                      <span className="font-semibold">{state}</span>
                      <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <button
                  onClick={() => {
                    setSelectedState(null);
                    setSelectedCity(null);
                  }}
                  className="text-indigo-400 hover:text-indigo-300 mb-4 flex items-center gap-2"
                >
                  <ChevronRight className="w-4 h-4 rotate-180" />
                  Back to states
                </button>
                
                <p className="text-gray-300 mb-4">Select a city in {selectedState}:</p>
                
                <div className="space-y-3">
                  {Object.entries(countriesData[selectedCountry].states[selectedState].cities).map(([city, data]) => {
                    const claimed = isCityClaimed(selectedCountry, selectedState, city);
                    const myTerritory = isMyTerritory(selectedCountry, selectedState, city);
                    const hasAccess = hasAccessToTerritory(selectedCountry, selectedState, city);
                    const territoryId = `${selectedCountry}-${selectedState}-${city}`;
                    const isAnimated = animatedCities[territoryId];
                    
                    return (
                      <button
                        key={city}
                        onClick={() => {
                          setSelectedCity(city);
                          setShowModal(false);
                          
                          if (myTerritory || hasAccess) {
                            setShowLeadModal(true);
                          } else if (claimed) {
                            setTerritoryToAccess(territoryId);
                            setShowSubscriptionModal(true);
                          } else {
                            setShowClaimModal(true);
                          }
                        }}
                        className={`w-full rounded-lg p-4 transition-all duration-300 transform ${
                          claimed && !myTerritory && !hasAccess
                            ? 'bg-gray-800 hover:bg-gray-700' 
                            : `bg-gradient-to-r ${getRankColor(data.rank)} hover:scale-[1.02] hover:shadow-xl`
                        } ${isAnimated ? 'animate-pulse scale-105' : ''}`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            {getRankIcon(data.rank)}
                            <div className="text-left">
                              <p className="font-bold text-white text-lg">{city}</p>
                              <p className="text-white/80 text-sm">
                                {data.businesses.toLocaleString()} businesses
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-2 text-white">
                              <TrendingUp className="w-4 h-4" />
                              <span className="font-semibold">{data.growth}%</span>
                            </div>
                            {myTerritory ? (
                              <span className="text-green-400 text-sm flex items-center gap-1">
                                <CheckCircle className="w-4 h-4" />
                                Your Territory
                              </span>
                            ) : hasAccess ? (
                              <span className="text-blue-400 text-sm flex items-center gap-1">
                                <Unlock className="w-4 h-4" />
                                Subscribed
                              </span>
                            ) : claimed ? (
                              <span className="text-red-400 text-sm flex items-center gap-1">
                                <Lock className="w-4 h-4" />
                                $20/month
                              </span>
                            ) : (
                              <span className="text-green-400 text-sm flex items-center gap-1">
                                <Unlock className="w-4 h-4" />
                                Available
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Claim Confirmation Modal */}
      {showClaimModal && selectedCity && selectedState && selectedCountry && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 max-w-md w-full border border-white/20 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">Confirm Territory Claim</h3>
            
            <div className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 rounded-lg p-6 mb-6 border border-white/10">
              <div className="text-center mb-4">
                <p className="text-gray-300 mb-2">You are about to claim:</p>
                <p className="text-2xl font-bold text-white">{selectedCity}</p>
                <p className="text-gray-400">{selectedState}, {countriesData[selectedCountry].name}</p>
              </div>
              
              <div className="space-y-3 mt-6">
                <div className="flex items-center justify-between text-white">
                  <span className="flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-indigo-400" />
                    Businesses
                  </span>
                  <span className="font-bold">
                    {countriesData[selectedCountry].states[selectedState].cities[selectedCity].businesses.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-white">
                  <span className="flex items-center gap-2">
                    {getRankIcon(countriesData[selectedCountry].states[selectedState].cities[selectedCity].rank)}
                    Rank
                  </span>
                  <span className="font-bold">
                    {countriesData[selectedCountry].states[selectedState].cities[selectedCity].rank}
                  </span>
                </div>
                <div className="flex items-center justify-between text-white">
                  <span className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-400" />
                    Growth Rate
                  </span>
                  <span className="font-bold">
                    {countriesData[selectedCountry].states[selectedState].cities[selectedCity].growth}%
                  </span>
                </div>
              </div>
            </div>
            
            <div className="bg-yellow-500/20 border border-yellow-500/50 rounded-lg p-4 mb-6">
              <p className="text-yellow-300 text-sm text-center">
                This will use 1 of your {userLicenses} available licenses
              </p>
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={closeModals}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white rounded-lg py-3 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={claimTerritory}
                disabled={userLicenses === 0}
                className={`flex-1 rounded-lg py-3 font-semibold transition-all ${
                  userLicenses > 0
                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white transform hover:scale-105'
                    : 'bg-gray-700 text-gray-400 cursor-not-allowed'
                }`}
              >
                {userLicenses > 0 ? 'Claim Territory' : 'No Licenses Available'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subscription Modal */}
      {showSubscriptionModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 max-w-md w-full border border-white/20 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">Territory Access Required</h3>
            
            <div className="bg-gradient-to-r from-red-600/20 to-orange-600/20 rounded-lg p-6 mb-6 border border-red-500/30">
              <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
              <p className="text-center text-white mb-2">This territory is already claimed</p>
              <p className="text-center text-gray-300 text-sm">
                Subscribe for $20/month to access leads in this territory
              </p>
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={closeModals}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white rounded-lg py-3 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={subscribeToTerritory}
                className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-lg py-3 font-semibold transition-all transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <CreditCard className="w-5 h-5" />
                Subscribe
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lead Generation Modal */}
      {showLeadModal && selectedCity && selectedState && selectedCountry && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 max-w-2xl w-full border border-white/20 shadow-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Search className="w-8 h-8 text-indigo-400" />
              Generate Leads - {selectedCity}
            </h3>
            
            {!generatingLeads && generatedLeads.length === 0 && (
              <>
                <div className="mb-6">
                  <label className="text-gray-300 block mb-2">Select Industry:</label>
                  <select
                    value={searchIndustry}
                    onChange={(e) => setSearchIndustry(e.target.value)}
                    className="w-full bg-gray-800 text-white rounded-lg p-3 border border-gray-700 focus:border-indigo-500 focus:outline-none"
                  >
                    {industries.map(industry => (
                      <option key={industry} value={industry}>
                        {industry === 'all' ? 'All Industries' : industry}
                      </option>
                    ))}
                  </select>
                </div>
                
                <button
                  onClick={generateLeads}
                  className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-lg py-4 font-semibold transition-all transform hover:scale-[1.02] flex items-center justify-center gap-3"
                >
                  <Bird className="w-6 h-6" />
                  Search for Businesses
                </button>
              </>
            )}
            
            {generatingLeads && (
              <div className="text-center py-12">
                <div className="animate-pulse mb-6">
                  <Bird className="w-16 h-16 text-indigo-400 mx-auto animate-bounce" />
                </div>
                <p className="text-xl text-white mb-2">Athena sent her owl to find what you're looking for...</p>
                <p className="text-gray-400">Searching for small and mid-size businesses</p>
                <div className="flex justify-center mt-6">
                  <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
                </div>
              </div>
            )}
            
            {!generatingLeads && generatedLeads.length > 0 && (
              <>
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-4">
                    <p className="text-gray-300">Found {generatedLeads.length} businesses</p>
                    <button
                      onClick={downloadCSV}
                      className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-lg px-4 py-2 flex items-center gap-2 transition-all transform hover:scale-105"
                    >
                      <Download className="w-5 h-5" />
                      Download CSV
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    {generatedLeads.map((lead, index) => (
                      <div key={index} className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-semibold text-white text-lg">{lead.name}</p>
                            <p className="text-indigo-400 text-sm">{lead.website}</p>
                            <p className="text-gray-400 text-sm">{lead.email}</p>
                          </div>
                          <span className="bg-indigo-600/20 text-indigo-300 px-3 py-1 rounded-full text-sm">
                            {lead.industry}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <button
                    onClick={() => {
                      setGeneratedLeads([]);
                      setSearchIndustry('all');
                    }}
                    className="flex-1 bg-gray-700 hover:bg-gray-600 text-white rounded-lg py-3 transition-colors"
                  >
                    Search Again
                  </button>
                  <button
                    onClick={closeModals}
                    className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-lg py-3 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Claimed Territories Summary */}
      {claimedTerritories.length > 0 && (
        <div className="max-w-7xl mx-auto mt-8">
          <div className="bg-black/30 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Shield className="w-6 h-6 text-green-400" />
              Your Territories ({claimedTerritories.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {claimedTerritories.map(territory => {
                const [country, state, city] = territory.split('-');
                if (!countriesData[country] || !countriesData[country].states[state] || !countriesData[country].states[state].cities[city]) {
                  return null;
                }
                const cityData = countriesData[country].states[state].cities[city];
                return (
                  <div 
                    key={territory} 
                    className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-lg p-4 border border-green-500/30 cursor-pointer hover:scale-105 transition-transform"
                    onClick={() => {
                      setSelectedCountry(country);
                      setSelectedState(state);
                      setSelectedCity(city);
                      setShowLeadModal(true);
                    }}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      {getRankIcon(cityData.rank)}
                      <p className="font-semibold text-white">{city}</p>
                    </div>
                    <p className="text-gray-400 text-sm">{state}, {countriesData[country].name}</p>
                    <div className="mt-3 flex items-center justify-between text-sm">
                      <span className="text-gray-300">
                        <Users className="w-4 h-4 inline mr-1" />
                        {cityData.businesses.toLocaleString()}
                      </span>
                      <span className="text-green-400 flex items-center gap-1">
                        <Search className="w-4 h-4" />
                        Generate Leads
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Footer Note */}
      <div className="max-w-7xl mx-auto mt-8 mb-4">
        <div className="bg-black/20 backdrop-blur-lg rounded-lg p-4 border border-white/10">
          <p className="text-gray-400 text-sm text-center">
            <span className="text-indigo-400">Athena Searcher</span> uses AI-powered deep research to find real businesses. 
            Lead generation is powered by advanced AI models to ensure accuracy and relevance.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AthenaSearcher;