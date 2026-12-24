import { useState } from "react"

const initialMessage = "Seat B7 reserved"

export default function JavaMessageLab() {
  const [message, setMessage] = useState(initialMessage)
  const [shown, setShown] = useState(false)

  function edit(value: string) {
    setMessage(value)
    setShown(false)
  }

  return (
    <fieldset className="java-lab">
      <legend>Change the message</legend>
      <code>System.out.println({JSON.stringify(message)});</code>
      <label>
        Message (up to 40 characters)
        <input type="text" maxLength={40} value={message}
          onChange={event => edit(event.target.value)} />
      </label>
      <p>Try “Booking cancelled”. Predict the output and whether B7 will be free.</p>
      <button type="button" onClick={() => setShown(true)}>Reveal output</button>
      <button type="button" onClick={() => edit(initialMessage)}>Reset</button>
      <div role="status">
        {shown && (
          <>
            <strong>Simulated output</strong>
            <code>{message || <em>Empty line</em>}</code>
            <p>
              Seat B7 is still reserved. You controlled the printed text.
              Freeing B7 would require another instruction to update the reservation.
            </p>
          </>
        )}
      </div>
    </fieldset>
  )
}
