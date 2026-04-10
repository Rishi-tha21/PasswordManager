import './index.css'

const PasswordItem = props => {
  const {details, showPassword, onDelete} = props
  const {id, website, username, password} = details

  return (
    <li className="list-item">
      <div className="first-item">{website[0]}</div>
      <div>
        <p>{website}</p>
        <p>{username}</p>

        {showPassword ? (
          <p>{password}</p>
        ) : (
          <img
            className="star-img"
            src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
            alt="stars"
          />
        )}
      </div>
      <button data-testid="delete" onClick={() => onDelete(id)}>
        <img
          className="delete-img"
          src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
          alt="delete"
        />
      </button>
    </li>
  )
}

export default PasswordItem
