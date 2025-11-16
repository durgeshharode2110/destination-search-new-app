import './index.css'

const DestinationItem = props => {
  const {destinationsItem} = props
  const {imgUrl, name} = destinationsItem
  return (
    <div className="destination-container">
      <div>
        <img src={imgUrl} className="destination-img" alt={name} />
        <h1 className="destination-name">{name}</h1>
      </div>
    </div>
  )
}

export default DestinationItem
