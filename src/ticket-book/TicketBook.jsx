
import React, { Component } from 'react'
import './TicketBook.scss'
import Ticketinputs from './Ticketinputs'

export default class TicketBook extends Component {
  constructor(props) {
    super(props)

    this.state = {
      countriesData:
      {
        Iran: ["tehran", "tabriz", "yazd", "shiraz"],
        Turkey: ["istanbul", "izmir", "mardin", "ankara"],
        France: ["paris", "lyon", "Bordeaux", "Marseille"]
      },
      mainCountriesCities: [],
    }

    this.changeCountriesHandler = this.changeCountriesHandler.bind(this)
  }

  changeCountriesHandler(event) {
    const mainCountry = event.target.value;

    if (mainCountry === "-1") {
      this.setState({
        mainCountriesCities: []
      })
    } else {
      const CountriesCities = this.state.countriesData[mainCountry]

      this.setState({
        mainCountriesCities: CountriesCities
      })
    }

    console.log(mainCountry);
  }

  render() {
    return (
      <div className='ticketSection relative flex justify-center items-center w-full h-screen'>
        <img src="/public/bg-img.jpg" alt="background image" className='bgImg' />

        <div className="ticketBox relative z-1 flex flex-col justify-center items-center bg-[#bbcfd191] rounded-[10px] p-8 gap-5 w-[90%] md:w-[70%] lg:w-[45%]">
          <div className='personalInfo flex gap-5 w-full'>
            <Ticketinputs
              name="firstName"
              placeholder="First Name"
              value={this.state.firstName}
              onChange={this.handleChange}
            />
            <Ticketinputs
              name="lastName"
              placeholder="Last Name"
              value={this.state.lastName}
              onChange={this.handleChange}
            />
          </div>

          <div className='contactInfo flex gap-5 w-full '>
            <Ticketinputs
              name="phone"
              placeholder="Phone Number"
              value={this.state.phone}
              onChange={this.handleChange}
            />
            <Ticketinputs
              name="email"
              placeholder="Email"
              value={this.state.email}
              onChange={this.handleChange}
            />
          </div>
          <div className='localChoice flex gap-5 w-full '>
            <select name="country" id="countrySelect" onChange={this.changeCountriesHandler} className='w-full rounded-sm bg-zinc-50 p-2 focus:outline-none focus:ring-0 focus:border-transparent'>
              <option value="-1">please select ...</option>
              <option className='option' value="Iran">Iran</option>
              <option className='option' value="Turkey">Turkey</option>
              <option className='option' value="France">France</option>
            </select>

            <select name="city" id="citySelect" className='w-full rounded-sm bg-zinc-50 p-2 focus:outline-none focus:ring-0 focus:border-transparent'>
              {this.state.mainCountriesCities.length ? this.state.mainCountriesCities.map(city => (
                <option className='option' value={city}>
                  {city}
                </option>
              )) : (<option value="-1">please select ...</option>)}
            </select>
          </div>
          <div className='ticketSubmit w-full'>
            <button type='submit' className='bg-[#78769abe] p-[.5rem] rounded-sm w-full cursor-pointer'>book ticket</button>
          </div>
        </div>
      </div>
    )
  }
}
