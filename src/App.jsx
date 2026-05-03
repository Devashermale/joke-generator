import { useState, useEffect, useCallback } from 'react'
import laugh from './assets/laugh.png'

function App() {
  const [joke, setJoke] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Wrapped in useCallback so it can be reused safely
  const fetchJoke = useCallback(async () => {
    setLoading(true)
    try {
      const response = await fetch('https://official-joke-api.appspot.com/random_joke')
      if (!response.ok) throw new Error('Failed to fetch joke')
      const json = await response.json()
      setJoke(json)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchJoke()
  }, [fetchJoke])

  return (
    <div className="min-h-screen bg-linear-to-br from-amber-100 to-orange-200 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white/80 backdrop-blur-md shadow-2xl rounded-3xl overflow-hidden border border-white/20">
        
        {/* Header Section */}
        <div className="bg-black p-6 flex flex-col items-center">
          <img src={laugh} alt="Laugh" className="w-16 h-16 animate-bounce" />
          <h1 className="text-white text-2xl font-bold tracking-tight mt-2">Joke Central</h1>
        </div>

        {/* Content Section */}
        <div className="p-8 min-h-62.5 flex flex-col justify-center">
          {loading ? (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
            </div>
          ) : error ? (
            <p className="text-red-500 text-center font-medium">Oops! {error}</p>
          ) : (
            <div className="space-y-4 text-center">
              <span className="inline-block px-3 py-1 bg-orange-100 text-orange-600 text-xs font-semibold uppercase rounded-full">
                {joke?.type}
              </span>
              <h2 className="text-xl font-semibold text-gray-800 leading-relaxed">
                "{joke?.setup}"
              </h2>
              <div className="h-px bg-gray-200 w-1/2 mx-auto"></div>
              <p className="text-lg text-gray-600 italic">
                {joke?.punchline}
              </p>
            </div>
          )}
        </div>

        {/* Action Section */}
        <div className="px-8 pb-8">
          <button 
            onClick={fetchJoke}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-orange-200"
          >
            {loading ? 'Fetching...' : 'Tell Me Another!'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default App