import './App.css'
import ParentComp from './childTOParent'
import Counter from './counter'
import Hello from './Hello'
import FetchMyNewData from './useEffectFunctions'
import ExampleCounter from './useEffectFunctions'

function App() {

  return (
    <>
      {/* <Hello name="FUNNY" />
      <Counter />
      <ExampleCounter /> */}

      {/* <FetchMyNewData /> */}

      <ParentComp />
    </>
  )
}

export default App
