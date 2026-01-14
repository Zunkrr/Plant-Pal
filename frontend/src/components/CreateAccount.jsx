import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import "../css/Master-Style.css";
import { Link } from "react-router-dom";
import styles from "../css/LoginPage.module.css";
import { useNavigate } from "react-router-dom";

export const CreateAccountForm = () => {
  // schema for the object being created from the form
  const navigate = useNavigate();
  const schema = yup.object().shape({
    email: yup
      .string()
      .email("This is not a valid email!")
      .matches(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Email must be a valid address with a domain"
      )
      .required("Your Email Is Requried"),
    username: yup.string().required(),
    password: yup.string().min(6).max(16).required(),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref("password"), null], "Passwords Don't Match!")
      .required(),
  });

  const {
    register,
    handleSubmit,
    formState: { errors }, // get the messages for the errors
  } = useForm({
    resolver: yupResolver(schema), // resolver from yup to pass the schema in
  });

  /*
    Need to handle this onSubmit we need to take data to backend and
    forward the user to the landing page
  */
 const apiUrl = "https://plantpal-api-egb3e7htchhpcda9.eastus-01.azurewebsites.net"; //api url for vite app

  const onSubmit = async (data) => {
    try {
      const response = await fetch(`${apiUrl}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
          credentials: "include",
        body: JSON.stringify(data),
      });

      if(response.status === 409){
          alert("Registration failed");
          throw new Error(response.statusText);
      }
      if (!response.ok) {
        throw new Error("Error registering user", data);
      }
      console.log("Create user success:", await response.json());
      navigate("/landing");
      // setIsLoggedIn(true);
    } catch (error) {
      // setIsLoggedIn(false);
      console.log("Error: ", error);
    }
  };

  return (
    <div className={styles.loginBody}>
      <div className={styles.wrapper}>
        {/* <img src={logo} alt="App Logo" width="200" /> */}
        <h2>Welcome To Plant Pal!</h2>
        <form className={styles.inputBox} onSubmit={handleSubmit(onSubmit)}>
          <input type="email" placeholder="Email" {...register("email")} />
          <p className={styles.errorMsg}>{errors.email?.message}</p>

          <input type="text" placeholder="Username" {...register("username")} />
          <p className={styles.errorMsg}>{errors.username?.message}</p>

          <input
            type="password"
            placeholder="Password"
            {...register("password")}
          />
          <p className={styles.errorMsg}>{errors.password?.message}</p>

          <input
            type="password"
            placeholder="Confirm Password"
            {...register("confirmPassword")}
          />
          <p className={styles.errorMsg}>{errors.confirmPassword?.message}</p>

          <p className={styles.create_account}>
            Already Have An Account? <Link to="/">Login!</Link>
          </p>
          <input className={styles.btn} type="submit" />
        </form>
      </div>
    </div>
  );
};
