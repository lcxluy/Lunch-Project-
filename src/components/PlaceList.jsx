import PlaceCard from './PlaceCard.jsx'

export default function PlaceList({ places, onDelete }) {
  if (places.length === 0) {
    return <p className="place-empty">Nothing here yet.</p>
  }

  return (
    <div className="place-list">
      {places.map((place) => (
        <div key={place.name} className="place-row">
          <PlaceCard {...place} />
          <button onClick={() => onDelete(place.name)}>✕</button>
        </div>
      ))}
    </div>
  )
}
