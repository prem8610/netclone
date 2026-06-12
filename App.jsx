import React, { useState } from "react";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("home");
  const [selectedMovie, setSelectedMovie] = useState(null);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const movies = [
    {
      title: "Leo",
      poster: "https://www.bing.com/th/id/OIP.R2fVOWKlGQZ6ccBr6Mz1KAHaKl?w=131&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
      trailer: "https://www.youtube.com/embed/Po3jStA673E",
    },
    {
      title: "Jailer",
      poster: "https://www.bing.com/th/id/OIP.uOoYp-YRMKT2xTO6XTf5qgHaLk?w=193&h=301&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
      trailer: "https://www.youtube.com/embed/Y5BeWdODPqo",
    },
    {
      title: "Vikram",
      poster: "https://www.bing.com/th/id/OIP.SgaFHq0Jz18BDt6ErFFv2AHaJF?w=145&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
      trailer: "https://www.youtube.com/embed/OKBMCL-frPU",
    },
    {
      title: "Master",
      poster: "https://www.bing.com/th/id/OIP.d5o3l3_2V9GuGv-f9ygsTQHaJ4?w=193&h=257&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
      trailer: "https://www.youtube.com/embed/UTiXQcrLlv4",
    },
    {
      title: "Bigil",
      poster: "https://www.bing.com/th/id/OIP.0XB8BGWpD_ud7GM2M4BcUgHaJ4?w=193&h=257&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
      trailer: "https://www.youtube.com/embed/TX6xj3IoTy8",
    },
    {
      title: "Beast",
      poster: "https://www.bing.com/th/id/OIP.a-19qdZTe7ErLqTmwsS1JAHaLP?w=193&h=293&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
      trailer: "https://www.youtube.com/embed/0E1kVRRi6lk",
    },
    {
      title: "GOAT",
      poster: "https://www.bing.com/th/id/OIP.AWqbrh3GOJF8lv_bIF6fSQHaJQ?w=193&h=241&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2",
      trailer: "https://www.youtube.com/embed/pKctjlxbFDQ",
    },
    {
      title: "Kalki 2898 AD",
      poster: "data:image/webp;base64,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",
      trailer: "https://www.youtube.com/embed/kQDd1AhGIHk",
    },
    {
      title: "Kanthara",
      poster: "https://th.bing.com/th/id/OIP.exTWn6Uw2EsUlQd6T4X9GQHaKs?w=129&h=186&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
      trailer: "https://www.youtube.com/embed/8mrVmf239GU",
    },
    {
      title: "Kingdom",
      poster: "https://th.bing.com/th/id/OIP.mVQuFTIp0TO-NtdmyPAQmwHaLH?w=204&h=306&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
      trailer: "https://www.youtube.com/embed/VoHpyYVPiM0"
    },
  ];

  const login = () => {
    if (username && password) {
      setLoggedIn(true);
    } else {
      alert("Enter Username & Password");
    }
  };

  if (!loggedIn) {
    return (
      <div
        style={{
          background: "#000",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <h1 style={{ color: "red", fontSize: 60 }}>NETCLONE
  
        </h1>

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ width: 300, padding: 12, margin: 10 }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: 300, padding: 12, margin: 10 }}
        />

        <button
          onClick={login}
          style={{
            width: 320,
            padding: 12,
            background: "red",
            color: "#fff",
            border: "none",
            cursor: "pointer",
          }}
        >
          Login
        </button>
      </div>
    );
  }

  if (page === "about") {
    return (
      <div style={{ background: "#111", color: "#fff", minHeight: "100vh", padding: 20 }}>
        <h1>About Page</h1>
        <p>Netflix Clone React Project</p>

        <button onClick={() => setPage("home")}>
          Back Home
        </button>
      </div>
    );
  }

  if (page === "premium") {
    return (
      <div style={{ background: "#111", color: "#fff", minHeight: "100vh", padding: 20 }}>
        <h1>Premium Membership</h1>

        <h2>₹199 / Month</h2>

        <button
          onClick={() => alert("Payment Success")}
          style={{
            padding: 12,
            background: "green",
            color: "#fff",
            border: "none",
          }}
        >
          Pay Now
        </button>

        <br />
        <br />

        <button onClick={() => setPage("home")}>
          Back Home
        </button>
      </div>
    );
  }

  if (page === "trailer") {
    return (
      <div
        style={{
          background: "#000",
          color: "#fff",
          minHeight: "100vh",
          padding: 20,
        }}
      >
        <button onClick={() => setPage("home")}>
          Back
        </button>

        <h1>{selectedMovie.title} Trailer</h1>

        <iframe
          width="100%"
          height="600"
          src={selectedMovie.trailer}
          title="Trailer"
          allowFullScreen
          style={{ border: "none" }}
        />
      </div>
    );
  }

  if (page === "play") {
    return (
      <div
        style={{
          background: "#000",
          color: "#fff",
          minHeight: "100vh",
          padding: 20,
        }}
      >
        <button onClick={() => setPage("home")}>
          Back
        </button>

        <h1>Now Playing</h1>

        <h2>{selectedMovie.title}</h2>

        <iframe
          width="100%"
          height="600"
          src={selectedMovie.trailer}
          title="Movie"
          allowFullScreen
          style={{ border: "none" }}
        />
      </div>
    );
  }

  return (
    <div style={{ background: "#111", minHeight: "100vh", color: "#fff" }}>
      <div
        style={{
          background: "#000",
          padding: 20,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <h1 style={{ color: "red" }}>NETCLONE</h1>

        <div>
          <button onClick={() => setPage("about")}>
            About
          </button>

          <button
            onClick={() => setPage("premium")}
            style={{ marginLeft: 10 }}
          >
            Premium
          </button>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))",
          gap: 20,
          padding: 20,
        }}
      >
        {movies.map((movie, index) => (
          <div
            key={index}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                "translateY(-10px) scale(1.03)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                "translateY(0) scale(1)";
            }}
            style={{
              background: "#1a1a1a",
              borderRadius: 15,
              overflow: "hidden",
              transition: "0.4s",
            }}
          >
            <img
              src={movie.poster}
              alt={movie.title}
              style={{
                width: "100%",
                height: 350,
                objectFit: "cover",
              }}
            />

            <div
  style={{
    padding: 15,
    display: "flex",
    flexDirection: "column",
    gap: 10,
  }}
>
              <button
                onClick={() => {
                  setSelectedMovie(movie);
                  setPage("trailer");
                }}
                style={{
                  background: "red",
                  color: "#fff",
                  border: "none",
                  padding: 10,
                  marginRight: 10,
                  cursor: "pointer",
                }}
              >
                Trailer
              </button>

              <button
                onClick={() => {
                  setSelectedMovie(movie);
                  setPage("play");
                }}
                style={{
                  background: "green",
                  color: "#fff",
                  border: "none",
                  padding: 10,
                  marginRight: 10,
                  cursor: "pointer",
                }}
              >
                Play Now
              </button>

              <button
                onClick={() => setPage("premium")}
                style={{
                  background: "gold",
                  border: "none",
                  padding: 10,
                  cursor: "pointer",
                }}
              >
                Premium
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

}