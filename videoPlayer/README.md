- Step 1: Minimal player with ref and basic controls
- Goal: Control a <video> element via useRef without unnecessary re-renders.

```
 import { useRef } from "react";

function VideoPlayer() {
  const videoRef = useRef(null);

  const handlePlay = () => videoRef.current.play();
  const handlePause = () => videoRef.current.pause();
  const handleReset = () => {
    videoRef.current.currentTime = 0;
    videoRef.current.pause();
  };
  const handleVolume = (e) => {
    videoRef.current.volume = e.target.value;
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <video
        ref={videoRef}
        width="560"
        src="https://www.w3schools.com/html/mov_bbb.mp4"
        controls={false}
      />
      <div style={{ marginTop: "16px" }}>
        <button onClick={handlePlay}>Play</button>
        <button onClick={handlePause}>Pause</button>
        <button onClick={handleReset}>Reset</button>
      </div>
      <div style={{ marginTop: "12px" }}>
        <label>
          <span style={{ marginRight: 8 }}>Volume:</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            defaultValue="1"
            onChange={handleVolume}
          />
        </label>
      </div>
    </div>
  );
}

export default VideoPlayer;
```

- Why useRef: You’re calling methods on the DOM node (play, pause, currentTime, volume) without triggering re-renders.

- useEffect runs after the component has rendered and the DOM elements (like <video>) are available.

# Why loadedmetadata listener is used

- The duration of a video isn’t available immediately when the component renders.
- At first, videoRef.current.duration will be NaN or 0 because the browser hasn’t finished reading the file header.
- The browser fires the loadedmetadata event the moment it has read enough of the file to know the duration.
- That’s why we attach a listener: so we can reliably run setDuration(video.duration) at the exact moment the info becomes available.

## why bother with an event listener for setDuration if the duration only needs to be set once?

- Alternative approaches
  You could set duration once in useEffect like this:

```
useEffect(() => {
  setDuration(videoRef.current.duration);
}, []);
```

But here’s the catch:

- At mount time, videoRef.current.duration is often NaN because metadata isn’t loaded yet.
- You’d end up with an incorrect duration until the user starts playback or the browser updates it later.

# Why inside useEffect

- Lifecycle control
- useEffect runs after the component has rendered and the DOM elements (like <video>) are available.
- If you tried to attach listeners outside useEffect, videoRef.current might still be null because the DOM isn’t ready yet.
- One‑time setup
- With [] as the dependency array, the effect runs only once when the component mounts.
- That’s the perfect time to “wire up” event listeners to the video element.
- Cleanup on unmount
- The return () => { ... } block inside useEffect removes the listeners when the component unmounts.
- This prevents memory leaks and duplicate listeners if the component is re‑mounted.
- Separation of concerns
- useEffect is designed for side effects (things outside React’s declarative rendering, like DOM events, timers, subscriptions).
- Attaching event listeners is exactly that kind of side effect.
