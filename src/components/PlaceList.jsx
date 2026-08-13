import PlaceCard from './PlaceCard.jsx'

export default function PlaceList({ places }) {
  if (places.length === 0) {
    return <p className="place-empty">Nothing here yet.</p>
  }

  return (
    <div className="place-list">
      {places.map((place) => (
        <PlaceCard key={place.name} {...place} />
      ))}
    </div>
  )
}
