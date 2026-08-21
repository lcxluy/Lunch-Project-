import { useState } from 'react'
import Header from './components/Header.jsx'
import ProfileInfo from './components/ProfileInfo.jsx'
import Tabs from './components/Tabs.jsx'
import PlaceList from './components/PlaceList.jsx'
import BottomNav from './components/BottomNav.jsx'
import PlaceCount from './components/PlaceCount.jsx'

const VISITED_PLACES = [
  { name: 'Zoomak', photoCount: 2, rating: 9.8 },
  { name: 'Suyo Modern Peruvian', photoCount: 3, rating: 9.6 },
  { name: 'Viet Sub', photoCount: 1, rating: 10.0 },
]

const SAVED_PLACES = []


export default function App() {
  const [activeTab, setActiveTab] = useState('potato')
  const [newPlaceName, setNewPlaceName] = useState('')
  const [visitedPlaces, setVisitedPlaces] = useState(VISITED_PLACES)
  let places;

  switch (activeTab) {
    case 'visited':
      places = visitedPlaces
      break
    case 'saved':
      places = SAVED_PLACES
      break
    case 'top':
        places = visitedPlaces.filter(p => p.rating >= 9.7).sort((a, b) => b.rating - a.rating)
        break
    default:
      places = [{ name: 'Lucy', photoCount: 3, rating: -1 }, { name: 'Matilda', photoCount: 0, rating: -1 }]
  }

  function handleDeletePlace(name) {
    setVisitedPlaces(visitedPlaces.filter((p) => p.name !== name))
  }

  return (
    <div className="phone">
    <input
    value={newPlaceName}
    onChange={(e) => setNewPlaceName(e.target.value)}
    placeholder="New place name"
    />
    <button onClick={() => {
        if (!newPlaceName) return;
        setVisitedPlaces([...visitedPlaces, { name: newPlaceName, photoCount: 1, rating: -1 } ])
        setNewPlaceName('')
    }}>
        Add
    </button>
      <Header />
      <ProfileInfo
        username="@lucyseats"
        bio="here for a good time, not a long time"
        avatarEmoji="🏃"
      />
      <Tabs activeTab={activeTab} onChange={setActiveTab} />
      <PlaceCount count={places.length} />
      <PlaceList places={places} onDelete={handleDeletePlace} />
      <BottomNav />
    </div>
  )
}
