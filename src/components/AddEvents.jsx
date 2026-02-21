import React from 'react'
import './AddEvents.css'

const AddEvents = () => {
  return (
      <div className="form-container">
      <div className="form-header">
        <h3>✨ Event Adding Form ✨</h3>
      </div>
      <form className="event-form">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          placeholder="Enter Event Name"
          id="name"
          name="name"
          required
        />

        <label htmlFor="description">Description</label>
        <input
          type="text"
          placeholder="Enter Event Description"
          id="description"
          name="description"
          required
        />

        <label htmlFor="link">Link</label>
        <input
          type="text"
          placeholder="Enter Event Link"
          id="link"
          name="link"
          required
        />

        <button type="submit">🚀 Add Event</button>
      </form>
    </div>
  )
}

export default AddEvents;


 


 