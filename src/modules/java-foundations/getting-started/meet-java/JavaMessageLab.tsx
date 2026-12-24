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
      <div className="message-result" role="status" aria-atomic="true">
        {shown && (
          <>
            <div className="message-comparison">
              <div>
                <strong>Printed output (simulated)</strong>
                <code>{message.trim() ? message : (
                  <em>{message ? "Spaces only" : "Empty line"}</em>
                )}</code>
              </div>
              <div>
                <strong>Reservation status</strong>
                <p>Seat B7 is still reserved.</p>
              </div>
            </div>
            <p>
              This instruction only prints a message. Freeing B7 requires a separate
              instruction to update the reservation.
            </p>
          </>
        )}
      </div>
    </fieldset>
  )
}
