import React from "react";
import { useNavigate } from "react-router-dom";

export default function Onboarding() {
  const navigate = useNavigate();

  return (
    <div className="onboard-page">
      <div className="onboard-slide">
        <h1>Take Back Control</h1>
        <p>No more surprise charges. See every subscription in one bold dashboard.</p>
        <button className="primary" onClick={() => navigate("/login")}>
          Get Started →
        </button>
      </div>
    </div>
  );
}
