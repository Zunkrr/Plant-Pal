import React from "react";
import styles from "../css/LandingPage_Style.module.css";
import HeaderBar from "./HeaderBarComponent";
import Layout from "./Layout";
import PlantPal_Logo from "../assets/PlantPal_Logo.png"
import profile_icon from "../assets/profile_icon.png"
import plant_icon from "../assets/plant_icon.png"

/**
 * Landing/Home Page Component
 *
 * - Where users are sent after logging in
 * - Explains the purpose and functionality of the site
 * - Credits programmers at bottom of page
 */
export default function LandingPage() {
  return (
    <>
      <HeaderBar /> {/* top bar containing links to other pages */}

      <Layout> {/* begin fade-in section */}

        {/* main body of page */}
        <div className={styles.body}>
          <div className={styles.center_logo}>
            <img src={PlantPal_Logo} alt="plant logo" />
          </div>

          <div className={styles.container2}>
            <h1>Welcome to Plant Pal!</h1>
            <p>
              Here you can learn about different plants and when to grow them.
            </p>
          </div>

          <div className={styles.seperator} /> {/* spacing between sections */}

          <div className={styles.icon}>
            {<img src={plant_icon} alt="plant icon" />}
          </div>

          <div className={styles.info_section}>
            <h2>PLANTS</h2>
            <p>
              - Allows you to search for plants, look at their info, and save
              them as a favorite.
            </p>
          </div>

          <div className={styles.icon}>
            <img src={profile_icon} alt="profile_icon" />
          </div>

          <div className={styles.info_section}>
            <h2>PROFILE</h2>
            <p>
              - Displays information including your location and favorite
              plants.
            </p>
          </div>

          <div className={styles.seperator} /> {/* spacing between sections */}

          {/* credit to group members that participated in the app's development */}
          <div className={styles.container2}>
            <h1>About Us</h1>
            <h2>Website created by:</h2>
            <p>Ben Burris</p>
            <p>Julius Bonner</p>
            <p>Jakob Crans</p>
            <p>Michael Dugan</p>
            <p>Jacob Lancaster</p>
            <p>Zach Oswald</p>
            <p>Timothy Phelps</p>
          </div>
        </div>

      </Layout>
    </>
  );
}
