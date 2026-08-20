export default function PlaceCard({ name, photoCount, rating }) {
    return (
        <div className="place-card">
            <p className="place-name">{name}</p>
            <div className="place-body">
                <div className="place-photos">
                    {Array.from({ length: photoCount }).map((_, i) => (
                        <div className="place-photo" key={i} />
                    ))}
                </div>
                {rating === -1 ?
                    (<span>New!</span>

                    ) : (
                        <div className="place-rating">
                            <span className="place-star">⭐</span>
                            <span className="place-rating-number">{rating}</span>
                        </div>
                    )}

            </div>
        </div>
    )
}
