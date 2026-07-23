import { FiSquare } from "react-icons/fi";
import { BsFillSquareFill } from "react-icons/bs";
import { BsFillCircleFill } from "react-icons/bs";
import { useState } from "react";
import './App.css'
function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (

    <div className="container">
      <div className={`sidebar ${isMenuOpen ? 'open' : ''}`}>
        <nav className="menu-principal">
          <ul>
            <li className="nav-item">
              <FiSquare className="nav-item__icon" />
              <a href="#">Home</a>
            </li>
            <li className="nav-item">
              <FiSquare className="nav-item__icon" />
              <a href="#">My Files</a>
            </li>
            <li className="nav-item">
              <FiSquare className="nav-item__icon" />
              <a href="#">Recent Files</a>
            </li>
            <li className="nav-item">
              <FiSquare className="nav-item__icon" />
              <a href="#">Shared Files</a>
            </li>
            <li className="nav-item">
              <FiSquare className="nav-item__icon" />
              <a href="#">File Request</a>
            </li>
            <li className="nav-item">
              <FiSquare className="nav-item__icon" />
              <a href="#">Trash</a>
            </li>
          </ul>

        </nav>
        <div className="sidebar__menu-new">
          <ul>
            <li className="nav-item">
              <FiSquare className="nav-item__icon" />
              <a href="#">Upload Files</a>
            </li>
            <li className="nav-item">
              <FiSquare className="nav-item__icon" />
              <a href="#">Upload Folder</a>
            </li>
            <li className="nav-item">
              <FiSquare className="nav-item__icon" />
              <a href="#">New Folder</a>
            </li>
            <li className="nav-item">
              <FiSquare className="nav-item__icon" />
              <a href="#">More</a>
            </li>
          </ul>
          <button className="sidebar__create-new-button ">Create New</button>
        </div>
      </div>
      <div className="main-content">
        <div className="topbar">
          <div>
            <input className="topbar__search" type="text" placeholder='Search' />
          </div>
          <div className="topbar__menu-button">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>☰</button>
          </div>
        </div>
        <div className="recently-used">
          <h2>Recently Used</h2>
          <div className="recently-used__cardlist">
            <div className="recently-used__card-item"><BsFillSquareFill className="row__icon" /> <span>App Project</span></div>
            <div className="recently-used__card-item"><BsFillSquareFill className="row__icon" /> <span>Project: fitbit</span></div>
            <div className="recently-used__card-item"><BsFillSquareFill className="row__icon" /> <span>Client Documents</span></div>
          </div>
        </div>
        <div className="recent-files">
          <h2>Recent Files</h2>
          <div className="recent-files__row-header">
            <div className="recent-files__item">Name</div>
            <div className="recent-files__item">Members</div>
            <div className="recent-files__item">Last Modified</div>
            <div className="recent-files__item"></div>
          </div>
          <div className="recent-files__row">
            <div className="recent-files__item">Travel Landing Page</div>
            <div className="recent-files__item">5 members</div>
            <div className="recent-files__item">Mar 8,2020</div>
            <div className="recent-files__item">...</div>
          </div>
          <div className="recent-files__row">
            <div className="recent-files__item">True Photos</div>
            <div className="recent-files__item">12 members</div>
            <div className="recent-files__item">Mar 8,2020</div>
            <div className="recent-files__item">...</div>
          </div>
          <div className="recent-files__row">
            <div className="recent-files__item">Dashboard Structure</div>
            <div className="recent-files__item">12 members</div>
            <div className="recent-files__item">Mar 9,2020</div>
            <div className="recent-files__item">...</div>
          </div>
          <div className="recent-files__row">
            <div className="recent-files__item">Character Illustration</div>
            <div className="recent-files__item">3 members</div>
            <div className="recent-files__item">Mar 10,2020</div>
            <div className="recent-files__item">...</div>
          </div>
        </div>

        <div className="shared-with">
          <h2>Share with me</h2>
          <div className="shared-with__cardlist">
            <div className="shared-with__card-item"><BsFillSquareFill className="row__icon" /> <span>Landing Page</span></div>
            <div className="shared-with__card-item"><BsFillSquareFill className="row__icon" /> <span>Illustration Pack</span></div>
            <div className="shared-with__card-item"><BsFillSquareFill className="row__icon" /> <span>CV Design</span></div>
          </div>
        </div>
      </div>

      <div className="right">
        <div className="profile">
          <div className="profile__row">
            <div className="profile__row-item">Name </div>
            <BsFillCircleFill className="profile__row__icon" />
          </div>
        </div>
        <h2>Storage</h2>
        <div className="ring">

          <div className="ring-inside">
            <span>85%</span> <span>Used</span></div>
        </div>
        <div className="storage">

          <div className="storage__row">
            <BsFillSquareFill className="storage__row-icon" style={{ color: '#FF9F00' }} />
            <div className="storage__row-item">Documents</div>
            <div className="storage__row-item">200GB</div>
          </div>
          <div className="storage__row">
            <BsFillSquareFill className="storage__row-icon" style={{ color: '#689FF8' }} />
            <div className="storage__row-item">Documents</div>
            <div className="storage__row-item">125GB</div>
          </div>
          <div className="storage__row">
            <BsFillSquareFill className="storage__row-icon" style={{ color: '#4AC29D' }} />
            <div className="storage__row-item">Documents</div>
            <div className="storage__row-item">75GB</div>
          </div>
          <div className="storage__row">
            <BsFillSquareFill className="storage__row-icon" style={{ color: '#C4C4C4' }} />
            <div className="storage__row-item">Documents</div>
            <div className="storage__row-item">50GB</div>
          </div>
        </div>
        <div className="upgrade__card">
          <div className="upgrade__title">Buy more space soon</div>
          <div className="upgrade__subtitle">Upgrade to cloud premium</div>
          <div>
            <button className="upgrade__button">Upgrade Account</button>
          </div>
        </div>
      </div>
    </div>

  )
}

export default App
