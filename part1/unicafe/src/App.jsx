import { useState } from 'react'

const Statistics = (props) => {
  if (props.all === 0) {
    return (
      <>
        <h2></h2>
        <p>No feedback given</p>
      </>
    )
  }

  return (
    <>
     <h2>statistics</h2>
     <p>good {props.good}</p>
     <p>neutral {props.neutral}</p>
     <p>bad {props.bad}</p>
     <p>all {props.all}</p>
     <p>average {props.average}</p>
     <p>positive {props.positive} %</p>
    </>
  )
}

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

  const total = good + neutral + bad
  const average = (good - bad) / total
  const positive = (good / total) * 100

  return (
    <>
      <h1>give feedback</h1>

      <button onClick={handleGoodClicks}>good</button>
      <button onClick={handleNeutralClicks}>neutral</button>
      <button onClick={handleBadClicks}>bad</button>

      <Statistics
        good={good}
        neutral={neutral}
        bad={bad}
        all={total}
        average={average}
        positive={positive}
      />
    </>
  )
}

export default App
