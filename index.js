
export default function Home() {
  return (
    <main style={{
      background: "#0b0b0b",
      color: "white",
      minHeight: "100vh",
      fontFamily: "Arial",
      padding: "40px"
    }}>
      <h1 style={{fontSize: "52px", color: "#ff2b2b"}}>
        Affordable IUL
      </h1>

      <p style={{fontSize: "22px", maxWidth: "700px"}}>
        Build tax-advantaged wealth while protecting your family.
      </p>

      <form action="/thank-you" style={{
        marginTop: "30px",
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        maxWidth: "400px"
      }}>
        <input placeholder="Full Name" required />
        <input placeholder="Phone Number" required />
        <input placeholder="Email Address" required />
        <input placeholder="State" required />
        <input placeholder="Age" required />

        <button style={{
          background: "#ff2b2b",
          color: "white",
          border: "none",
          padding: "16px",
          fontSize: "18px",
          borderRadius: "10px",
          cursor: "pointer"
        }}>
          Get My Free Quote
        </button>
      </form>
    </main>
  )
}
