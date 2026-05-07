
export default function ThankYou() {
  return (
    <main style={{
      background: "#000",
      color: "white",
      minHeight: "100vh",
      fontFamily: "Arial",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      padding: "30px"
    }}>
      <img
        src="/kaleb.jpg"
        alt="Kaleb Stearns"
        style={{
          width: "220px",
          borderRadius: "20px",
          marginBottom: "20px"
        }}
      />

      <h1 style={{color: "#3b82f6"}}>
        Thank You For Your Submission
      </h1>

      <p style={{maxWidth: "700px", fontSize: "20px"}}>
        Agent Kaleb Stearns will contact you within the next 24 hours.
      </p>

      <p>NPN #23162317</p>

      <a
        href="https://calendly.com"
        target="_blank"
        style={{
          marginTop: "20px",
          background: "#ff2b2b",
          color: "white",
          padding: "14px 24px",
          borderRadius: "12px",
          textDecoration: "none"
        }}
      >
        Book A Call
      </a>
    </main>
  )
}
