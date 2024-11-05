import { useRenderInfo } from "@uidotdev/usehooks"

import './App.css'
import { Gateway } from "./api"
import { useLiveStreamData } from './hooks'
import reactLogo from './assets/react.svg'

const service = new Gateway()

function App() {
  const { points } = useLiveStreamData(service)
  const ri = useRenderInfo()

  return (
    <>
      <div>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>React Assessment</h1>
      <p>Rendered points: {points.length}</p>
      <p>Render count: {ri?.renders}</p>
      <p>Last render: {ri?.sinceLastRender ?? -1}ms</p>
    </>
  )
}

export default App
