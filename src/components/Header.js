import React from "react";

function Header({ name, role }) {
  return (
    <div className="bg-dark text-white text-center p-4">
      {/* Placeholder image - you can replace the URL with your own */}
     <img 
  src="/myprofile.jpg" 
  alt="profile" 
  className="rounded-circle mb-3 img-fluid w-25 shadow" // Updated Bootstrap classes
  style={{ objectFit: "cover", aspectRatio: "1/1" }} 
/>
      <h1>{name}</h1>
      <h4>{role}</h4>
    </div>
  );
}
export default Header;