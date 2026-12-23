import { useState } from "react"
import { Segment } from "../../components/Segment"
import { NewIdeaPage } from './index';

export const NewIdeaPage = () => {
  const [state, setState] = useState({
    name: '',
    nick: '',
    description: '',
    text: '',
  })

  return (
    <Segment title="New Idea">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          console.info('Submitted', state)
        }}
        >
          <div style={{ marginBottom: 10 }}>
            <label htmlFor="name">Name</label>
            <br />
            <input
              type="text"
              onChange={}
            >
            </input>

          </div>
        </form>
    </Segment>
  )
}
