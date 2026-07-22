import './App.css'

function App() {


  return (
    <div className="container">
      <div className="sidebar">Sidebar
        <nav>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">My Files</a></li>
            <li><a href="#">Recent Files</a></li>
            <li><a href="#">Shared Files</a></li>
            <li><a href="#">Trash</a></li>
          </ul>

          <ul>
            <li><a href="#">Upload Files</a></li>
            <li><a href="#">Upload Folder</a></li>
            <li><a href="#">New Folder</a></li>
            <li><a href="#">More</a></li>
          </ul>
        </nav>
        <button className="logout-button">Create New</button>
      </div>
      <div className="main-content">Main Content</div>
      <div className="right">Right Sidebar</div>
    </div>


  )
}

export default App
