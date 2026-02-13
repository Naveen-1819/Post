
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import StoryBar from './components/StoryBar';
import FeedPost from './components/FeedPost';
import LikeCommentBox from './components/LikeCommentBox';
import BottomNav from './components/BottomNav';
import Sidebar from './components/Sidebar';


function App() {

  return (
    <>
    <StoryBar/>
    <FeedPost/>
    <LikeCommentBox/>
    <BottomNav/>
    <Sidebar/>
    
    </>
  )
}

export default App
