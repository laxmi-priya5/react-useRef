import { useState , useRef , useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  
   const videoRef = useRef(null);
     const [progress, setProgress] = useState(0);
     const [duration, setDuration] = useState(0);
    
      useEffect(() => {
        const video = videoRef.current;
    
        const updateProgress = () => {
          setProgress(video.currentTime);
        };
    
        const setVideoDuration = () => {
          setDuration(video.duration);
        };
    
        video.addEventListener("timeupdate", updateProgress);
        video.addEventListener("loadedmetadata", setVideoDuration);
    
        return () => {
          video.removeEventListener("timeupdate", updateProgress);
          video.removeEventListener("loadedmetadata", setVideoDuration);
        };
      }, []);

      const handlePlay = () => videoRef.current.play();
      const handlePause = () => videoRef.current.pause();
      const handleReset = () => {
        videoRef.current.currentTime = 0;
        videoRef.current.pause();
        setProgress(0);
      };
      const handleVolume = (e) => {
        videoRef.current.volume = e.target.value;
      };
      const handleSeek = (e) => {
        videoRef.current.currentTime = e.target.value;
        setProgress(e.target.value);
      };
      const handleFullscreen = () => {
        videoRef.current.requestFullscreen();
        console.log(videoRef)
      };
   return (
    <>
     
     <div style={{ textAlign: "center", marginTop: "50px" }}>
        <video
        ref={videoRef}
        width="500"
        src="https://www.w3schools.com/html/mov_bbb.mp4"
        controls={false}
       />

     </div>
      <br /><br />
      <button onClick={handlePlay}>Play</button>
      <button onClick={handlePause}>Pause</button>
      <button onClick={handleReset}>Reset</button>
      <button onClick={handleFullscreen}>Fullscreen</button>
      <br /><br />
      <label>
        Volume:
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          defaultValue="1"
          onChange={handleVolume}
        />
      </label>
      <br /><br />
      <label>
        Progress:
        <input
          type="range"
          min="0"
          max={duration}
          step="0.1"
          value={progress}
          onChange={handleSeek}
        />
      </label>
      <p>
        {Math.floor(progress)}s / {Math.floor(duration)}s
      </p>
    </>
  )
}

export default App
