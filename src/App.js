import './App.css';
import Content from './components/Content';
import Introduction from './components/Introduction';
import Navbar from './components/Navbar';
import VidIntroduce from './components/VideoIntroduce'
import Footer from './components/footer';
import ScrollToTop from './components/scrollTop';

function App() {
  return (
    <div>
    <Navbar />
    <Introduction />
    <VidIntroduce />
    <Content />
      <Footer />
    <ScrollToTop />
    </div>
  );
}

export default App;
