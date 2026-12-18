import './App.css'
import Navbar from './components/Navbar'
import Profile from './components/Profile'
import UserProvider from './context/userContext'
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

      <UserProvider>
        <Navbar />
        <Profile />
      </UserProvider>
    </>
  )
}

export default App
