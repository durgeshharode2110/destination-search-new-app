import {Component} from 'react'

import './index.css'

import DestinationItem from '../DestinationItem/index'

class DestinationSearch extends Component {
  state = {searchInput: ''}

  getSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  render() {
    const {destinationsList} = this.props
    const {searchInput} = this.state
    console.log(searchInput)
    return (
      <div className="Destination-search-bg">
        <h1 className="destination-search-heading">Destination Search</h1>
        <div className="Search-icon-container">
          <div className="Search-icon">
            <input
              type="search"
              className="search-input"
              onChange={this.getSearchInput}
            />
            <img
              src="https://assets.ccbp.in/frontend/react-js/destinations-search-icon-img.png"
              className="logo-size"
              alt="search icon"
            />
          </div>
        </div>
        <div className="Destination-item-container">
          {destinationsList.map(each =>
            each.name.toLowerCase().includes(searchInput.toLowerCase()) ? (
              <DestinationItem destinationsItem={each} key={each.id} />
            ) : null,
          )}
        </div>
      </div>
    )
  }
}

export default DestinationSearch
