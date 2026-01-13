import React from 'react'

const Header = (props) => {
  return (
    <div
      style={{
        height: "280px",
        width: "240px",
        backgroundColor: "#ffffff",
        borderRadius: "20px",
        padding: "16px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between"
      }}
    >
      {/* Top */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <img
          src="https://www.designyourway.net/blog/wp-content/uploads/2019/09/arrow.jpg"
          alt="back"
          style={{ height: "26px", cursor: "pointer" }}
        />

        <button
          style={{
            padding: "4px 10px",
            borderRadius: "14px",
            border: "1px solid #ddd",
            backgroundColor: "#f3f4f6",
            fontSize: "12px",
            cursor: "pointer"
          }}
        >
          Save
        </button>
      </div>

      {/* Middle */}
      <div>
        <h3 style={{ margin: "6px 0" }}>{props.companyname}</h3>
        <p style={{ fontSize: "12px", color: "#6b7280" }}>
          {props.date}
        </p>

        <h2
          style={{
            margin: "6px 0",
            fontSize: "18px",
            fontWeight: "600"
          }}
        >
          {props.post}
        </h2>
        <div
  className="btn"
  style={{
    display: "flex",
    gap: "10px",
    marginTop: "8px"
  }}
>
  <button
    id="btn1"
    style={{
      padding: "5px 12px",
      borderRadius: "14px",
      border: "none",
      backgroundColor: "#e0f2ff",
      color: "#0369a1",
      fontSize: "12px",
      fontWeight: "500",
      cursor: "pointer"
    }}
  >
    {props.tag1}
  </button>

  <button
    id="btn2"
    style={{
      padding: "5px 12px",
      borderRadius: "14px",
      border: "none",
      backgroundColor: "#fce7f3",
      color: "#9d174d",
      fontSize: "12px",
      fontWeight: "500",
      cursor: "pointer"
    }}
  >
    {props.tag2}
  </button>
</div>


      </div>
      
      {/* Bottom */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <span style={{ fontWeight: "600" }}>
          {props.pay}
        </span>

        <button
          style={{
            padding: "8px 14px",
            borderRadius: "18px",
            border: "none",
            backgroundColor: "#2563eb",
            color: "#fff",
            fontSize: "13px",
            cursor: "pointer"
          }}
        >
          Apply
        </button>
      </div>
    </div>
  )
}

export default Header
