import { useEffect, useRef, useState } from "react";

export default function InfiniteScrollExample() {
  const [items, setItems] = useState(
    Array.from({ length: 10 }, (_, i) => `Item ${i + 1}`)
  );

  const loaderRef = useRef(null);

  // STEP 1: Setup observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry.isIntersecting) {
          loadMoreItems();
        }
      },
      {
        threshold: 1.0, // fully visible
      }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // STEP 2: Load more data
  const loadMoreItems = () => {
    setItems((prev) => [
      ...prev,
      ...Array.from(
        { length: 5 },
        (_, i) => `Item ${prev.length + i + 1}`
      ),
    ]);
  };

  return (
    <>
    <h2 style={{textAlign:'center'}}>Infinite Scroll</h2>
    <div
      style={{
        height: "500px",
        overflow: "auto",
        border: "1px solid black",
        padding: "10px",
      }}
    >
      {items.map((item, index) => (
        <div
          key={index}
          style={{
            padding: "10px",
            borderBottom: "1px solid #ccc",
          }}
        >
          {item}
        </div>
      ))}

      {/* SENTINEL */}
      <div
        ref={loaderRef}
        style={{
          padding: "20px",
          textAlign: "center",
          background: "#f0f0f0",
        }}
      >
        Loading more...
      </div>
    </div>
    </>
  );
}
