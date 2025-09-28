import Link from 'next/link'

export default function Home() {
  return (
    <div className="text-center">
      <img
        src="nature.jpeg"
        alt="Explore the world"
        className="rounded-xl mx-auto shadow-lg"
      />
      <h2 className="text-3xl font-bold mt-6">Welcome to ExploreWorld</h2>
      <p className="mt-4 text-lg text-gray-700 max-w-2xl mx-auto">
        ExploreWorld is your gateway to discovering stunning travel destinations around the globe.
        Find unique spots, cultural gems, and hidden wonders waiting to be explored.
      </p>
      <Link href="/places" className="inline-block mt-6 px-4 py-2 bg-green-700 text-white rounded">
        Discover Places
      </Link>
    </div>
  )
}
