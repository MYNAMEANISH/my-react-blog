import './App.css';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import PostList from './components/PostList.jsx'; // Import PostList

function App() {
  return (
    <div className="app-container">
      <Header />
      
      <main>
        {/* Replace the old h1 and p tags with the PostList component */}
        <PostList />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;