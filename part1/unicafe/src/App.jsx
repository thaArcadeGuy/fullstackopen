import { useState } from 'react'

function App() {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const handleGoodClicks = () => {
    console.log('Clicked')
    setGood(good + 1)
  }

  const handleNeutralClicks = () => setNeutral(neutral + 1)

  const handleBadClicks = () => setBad(bad + 1)

  return (
    <>
      <h1>give feedback</h1>

      <button onClick={handleGoodClicks}>good</button>
      <button onClick={handleNeutralClicks}>neutral</button>
      <button onClick={handleBadClicks}>bad</button>

      <h2>statistics</h2>
      <p>good {good}</p>
      <p>neutral {neutral}</p>
      <p>bad {bad}</p>
    </>
  )
}

export default App
