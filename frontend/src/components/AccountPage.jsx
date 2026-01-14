import React, { useState, useEffect, } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../css/AccountPage.module.css";
import HeaderBar from "./HeaderBarComponent";
import Layout from "./Layout";

/**
 * AccountPage Component
 *
 * - User profile information display
 * - Email/password change options
 * - Account deletion option
 */
export default function AccountPage() {

  // User profile state - contains all user information and statistics
  const [user, setUser] = useState({
    username: "johndoe",
    email: "johndoe@example.com",
    created_at: "July 31, 2025",
  });

  // Favorite plant state
  const [favoritePlant, setFavoritePlant] = useState(null);

  const navigate = useNavigate();

  // Form state for account settings changes
  const [editEmail, setEditEmail] = useState(""); // Email being edited
  const [currentPwd, setCurrentPwd] = useState(""); // Current password field
  const [newPwd, setNewPwd] = useState(""); // New password field
  const [confirmPwd, setConfirmPwd] = useState(""); // Password confirmation field
  const [message, setMessage] = useState({ type: "", text: "" }); // Success/error messages
  const [showPasswords, setShowPasswords] = useState(false); // Toggle password visibility

  const apiUrl = "https://plantpal-api-egb3e7htchhpcda9.eastus-01.azurewebsites.net"; // api url for frontend

  /** 
   * On load, updates 'user' state with the current user's info to display under their account
   */
  useEffect(() => {
    const fetchUser = async () => {
        
      try {
        const response = await fetch( `${apiUrl}/user/get-user-info`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include", // important: sends cookie
        });

        console.log("Raw response:", response); 

        if (!response.ok) throw new Error("Error fetching user");

        const data = await response.json(); // await here
        console.log("User data:", data.user); 
        setUser(data.user); // update user state
      } catch (error) {
        console.log("Error fetching user:", error); 
      }
    };

    fetchUser();
  }, []);

  /**
   * On load, fetches user's favorite plant
   */
  useEffect(() => {
      const fetchFavoritePlant = async () => {
        // Only fetch if we have a valid plantId
        if (!user.favoritePlantId || user.favoritePlantId < 0) {
          setFavoritePlant(null);
          return;
        }
        
        try {
          const response = await fetch(`${apiUrl}/api/plant-details-db/${user.favoritePlantId}`, {
            credentials: "include",
          });
          if (!response.ok) throw new Error("Failed to fetch plant data");
          const plant = await response.json();
          setFavoritePlant(plant);
        } catch (error) {
          console.log("Error fetching favorite plant:", error);
          setFavoritePlant(null);
        }
      };
  
      fetchFavoritePlant();
  }, [user.favoritePlantId]);

  /**
   * Handles changing user's email, including validating the new email
   */
  const handleEmailChange = async () => {
      const email = editEmail.trim();
      try {
          // Validate email format using regex
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
              setMessage({
                  type: "error",
                  text: "Please enter a valid email address.",
              });
              throw new Error("Please enter a valid email address.");
          }

          const response = await fetch(`${apiUrl}/user/email-change`, {
              method: "POST",
              credentials: "include",
              headers: {
                  "Content-Type": "application/json",
              },
              body: JSON.stringify({email})
          });

          if (!response.ok) throw new Error("Error changing email address.");

          const data = await response.json();
          console.log("User email changed", data.user);
      }catch (error) {
          console.log("Error changing email:", error);
      }
  }

  /**
   * Handles deleting a user's account
   */
  const handleAccountDelete = async () => {
      try{
          const response = await fetch(`${apiUrl}/user/delete-user`, {
              method: "POST",
              credentials: "include",
          });

          if (!response.ok) throw new Error("Error deleting user");

          const data = await response.json();
          console.log("User deleted:", data.user);
          navigate("/"); // log user out since account no longer exists
      }catch (error) {
          console.log("Error deleting user:", error);
      }
  }

  /**
   * Handles saving password changes
   */
  const handlePasswordSave = async () => {
    const currentPassword = currentPwd.trim();
    const newPassword = newPwd.trim();
    const confirmedPwd = confirmPwd.trim();

    if(newPassword !== confirmedPwd) {
        alert("Passwords don't match");
        return;
    }
    try {
        const response = await fetch(`${apiUrl}/user/password-change`, {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({currentPassword, newPassword}),
        });

        if (!response.ok) throw new Error("Error changing users password");

        const data = await response.json();
        console.log("User password changed:", data.message);
        navigate("/"); // make user login again
    }catch (error) {
        console.log("Error deleting user:", error);
    }
  };


    /**
     * Actual Visible Content of Account Page
     */
    return (
        <>
            {/* Header Navigation Bar */}
            <HeaderBar />
            <Layout>
                {/* Begin Fade-in Section */}
                <div>
                    {/* Body Contents */}
                    <div>
                        {/* Main Contents (Excluding Alerts) */}
                        {/* Profile Header */}
                        <div className={styles.accountHeader}>
                            <div id={styles.user_icon}>{user.username.substring(0, 1).toUpperCase()}</div>
                            <div style={{ fontSize: "60px"}}>@{user.username}</div>
                        </div>

                        {/* User Information */}
                        <div className={styles.textContainer}>
                            <div className={styles.textBg}>
                                <div>Profile Information</div>
                            </div>
                            <div className={styles.textBg}>
                                <div>Email: {user.email}</div>
                                <div>Favorite Plant: {favoritePlant?.name || "None"}</div>
                                <div>Created On: {user.created_at?.substring(0,10) || "N/A"}</div>
                            </div>
                        </div>

                        {/* Account Settings Area */}
                        <div className={styles.textContainer}>
                            <div style={{ display: "flex" }}>
                                {/* Settings and Email Change Column */}
                                <div>
                                    <div className={styles.textBg}>
                                        <div>Account Settings</div>
                                    </div>

                                    {/* Email Change Section */}
                                    <div className={styles.textBg}>
                                        <div>Change Email</div>
                                        <div>
                                            <input
                                                type="email"
                                                className={styles.input}
                                                value={editEmail}
                                                placeholder="example@mail.com"
                                                onChange={(e) => setEditEmail(e.target.value)}
                                                onFocus={(e) => (e.target.style.borderColor = "#22c55e")}
                                                onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                                            />
                                            <button
                                                type="button"
                                                onClick={handleEmailChange}
                                            >
                                                Save Email
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Password Change Section */}
                                <div className={styles.textBg}>
                                    <div>Change Password</div>

                                    <div>
                                        <label>Current Password</label>
                                        <input
                                            type={showPasswords ? "text" : "password"}
                                            placeholder="Enter current password"
                                            className={styles.input}
                                            value={currentPwd}
                                            onChange={(e) => setCurrentPwd(e.target.value)}
                                            onFocus={(e) => (e.target.style.borderColor = "#22c55e")}
                                            onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                                        />
                                    </div>

                                    <div>
                                        <label>New Password</label>
                                        <input
                                            type={showPasswords ? "text" : "password"}
                                            placeholder="Enter new password"
                                            className={styles.input}
                                            value={newPwd}
                                            onChange={(e) => setNewPwd(e.target.value)}
                                            onFocus={(e) => (e.target.style.borderColor = "#22c55e")}
                                            onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                                        />
                                    </div>

                                    <div>
                                        <label>Confirm Password</label>
                                        <input
                                            type={showPasswords ? "text" : "password"}
                                            placeholder="Confirm new password"
                                            className={styles.input}
                                            value={confirmPwd}
                                            onChange={(e) => setConfirmPwd(e.target.value)}
                                            onFocus={(e) => (e.target.style.borderColor = "#22c55e")}
                                            onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                                        />
                                    </div>

                                    <div>
                                        <button
                                            type="button"
                                            onClick={handlePasswordSave}
                                        >
                                            Save Password
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setShowPasswords(!showPasswords)}
                                        >
                                            {showPasswords ? "Hide" : "Show"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Account Deletion Section */}
                        <div className={styles.textContainer}>
                            <div className={styles.textBg}>
                                <div>Danger Zone</div>
                            </div>
                            <div className={styles.textBg}>
                                <div>Account deletion is permanent. Please be certain.</div>
                                <div><button id={styles.evilButton} onClick={handleAccountDelete}>Delete Account</button></div>
                            </div>
                        </div>
                    </div>

                    {/* Success/error message display */}
                    {message.text && (
                        <div className={`account-toast-notification ${message.type}`}>
                            {message.text}
                        </div>
                    )}
                </div>
            </Layout>
        </>
    );
}
