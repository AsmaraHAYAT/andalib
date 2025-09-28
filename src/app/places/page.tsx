import { PLACES } from '../../data/places'

export default function PlacesPage() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Top Tourism Places</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {PLACES.map(place => (
          <div key={place.id} className="bg-white rounded shadow p-4">
            <img src={place.image} alt={place.name} className="w-full h-60 object-cover rounded" />
            <h3 className="text-xl font-semibold mt-4">{place.name}</h3>
            <p className="text-gray-600">{place.country}</p>
            <p className="mt-2 text-gray-700">{place.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
