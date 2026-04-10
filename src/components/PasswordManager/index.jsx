import './index.css'
import {useState} from 'react'
import PasswordItem from '../PasswordItem'

const PasswordManager = () => {
  const [website, setWebsite] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [passwordList, setPasswordList] = useState([])
  const [search, setSearch] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const onAddPassword = event => {
    event.preventDefault()

    if (website && username && password) {
      const newItem = {
        id: Date.now(),
        website,
        username,
        password,
      }

      setPasswordList(prev => [...prev, newItem])

      setWebsite('')
      setUsername('')
      setPassword('')
    }
  }

  const onDelete = id => {
    const filtered = passwordList.filter(each => each.id !== id)
    setPasswordList(filtered)
  }

  const filteredList = passwordList.filter(each =>
    each.website.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="container">
      <div className="logo">
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          className="logo-image"
          alt="app logo"
        />
      </div>

      <div className="password">
        <div className="add-password">
          <h1 className="head">Add New Password</h1>

          <form onSubmit={onAddPassword}>
            <div className="item">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                alt="website"
              />
              <input
                placeholder="Enter Website"
                value={website}
                onChange={e => setWebsite(e.target.value)}
              />
            </div>

            <div className="item">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                alt="username"
              />
              <input
                placeholder="Enter Username"
                value={username}
                onChange={e => setUsername(e.target.value)}
              />
            </div>

            <div className="item">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                alt="password"
              />
              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>

            <div className="button-div">
              <button type="submit" className="button">
                Add
              </button>
            </div>
          </form>
        </div>

        <div className="user-login-img">
          <img
            className="img"
            src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
            alt="password manager"
          />
        </div>
      </div>

      <div className="entire-password">
        <div className="password">
          <div className="navbar">
            <div className="Num">
              <h1 className="heading">Your Passwords</h1>
              <p className="numbers">{filteredList.length}</p>
            </div>

            <div className="item-search">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                alt="search"
              />
              <input
                type="search"
                placeholder="Search"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        <hr />

        <div className="show-password">
          <input
            type="checkbox"
            id="showpasswords"
            onChange={e => setShowPassword(e.target.checked)}
          />
          <label htmlFor="showpasswords">Show Passwords</label>
        </div>

        {filteredList.length === 0 ? (
          <div className="no-passwords-view">
            <img
              className="image"
              src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
              alt="no passwords"
            />
            <p className="image-p">No Passwords</p>
          </div>
        ) : (
          <ul>
            {filteredList.map(each => (
              <PasswordItem
                className="p"
                key={each.id}
                details={each}
                showPassword={showPassword}
                onDelete={onDelete}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default PasswordManager
