import React from "react";

const Dashboard = () => {
  return (
    <section className="dashboard">
      <div className="dashboard-left">
        <p className="headline">
          Your Time Deserves. <br />
          Precision.
        </p>
        <p className="subtext">
          UNCOMPROMISING PRECISION IS AT THE HEART OF EVERY CHRONOS. <br />
          OUR TIMEPIECES ARE DESIGNED FOR THOSE WHO DEMAND THE HIGHEST <br />
          STANDARDS OF CRAFTSMANSHIP AND PERFORMANCE. EXPLORE OUR <br />
          COLLECTIONS AND EXPERIENCE THE ART OF HOROLOGY.
        </p>
        <div className="cta-buttons">
          <button className="btn-primary">Explore Now</button>
          <button className="btn-secondary">Collections</button>
        </div>
      </div>
      <div className="hero-image">
        <img src="/Images/watch.png" alt="watch" />
      </div>
    </section>
  );
};

export default Dashboard;
