
import React, { Component } from 'react'

export default class TicketBook extends Component {
  render() {
    return (
      <div>
        <div className="ticketBox">
          <div className='personalInfo'>
            <input type="text" placeholder='First Name' />
            <input type="text" placeholder='Last Name' />
          </div>
          <div className='contactInfo'>
            <input type="number" placeholder='Phone number' />
            <input type="email" placeholder='Email' />
          </div>
          <div className='localChoice'>
            <select name="country" id="countrySelect">
              <option value="-1">please select ...</option>
              <option className='option' value="Iran">country</option>
              <option className='option' value="Turkey">country</option>
              <option className='option' value="France">country</option>
            </select>
            <select name="city" id="citySelect">
              <option value="-1">please select city</option>
              <option className='option' value="tabriz">city</option>
              <option className='option' value="tehran">city</option>
              <option className='option' value="shiraz">city</option>
            </select>
          </div>
          <div className='ticketSubmit'>
            <button type='submit'>book ticket</button>
          </div>
        </div>
      </div>
    )
  }
}
