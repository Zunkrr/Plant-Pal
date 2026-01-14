import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
//removed data temporarily
import { useNavigate, Link } from "react-router-dom";
import styles from "../css/LoginPage.module.css";
//import { IsLoggedIn, setIsLoggedIn } from "../../jsx/App.jsx";
export const LoginForm = ({ setIsLoggedIn }) => {
  // schema for object being created from the text boxes
  const schema = yup.object().shape({
    username: yup.string().required("Your username is required!"),
    password: yup
      .string()
      .min(6)
      .max(16)
      .required("Your password is required!"),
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
  const navigate = useNavigate();
  const apiUrl = "https://plantpal-api-egb3e7htchhpcda9.eastus-01.azurewebsites.net";
  const onSubmit = async (data) => {
    try {
      const response = await fetch(`${apiUrl}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
          credentials: "include", // need this for browser to store the cookie
        body: JSON.stringify(data),
      });
      console.log(response.statusText);

      if(response.status === 401){
          alert("Invalid Credentials");
          throw new Error("Error logging in");
      }

      if (!response.ok) throw new Error("Error");

      console.log("Success logging user in");

      setIsLoggedIn(true);
      navigate("/landing");
    } catch (error) {
      console.log("Error while logging in", error);
    }
  };

  // const tempOnSubmit = (data) => {
  //   console.log("Temp Login:", data);
  //   navigate("/landing");
  // };

  return (
    <div className={styles.loginBody}>
      <div className={styles.wrapper}>
        <h2>Login To Your Account</h2>
        <form className={styles.inputBox} onSubmit={handleSubmit(onSubmit)}>
          <input
            type="text"
            placeholder="Username..."
            {...register("username")}
          ></input>
          <p className={styles.errorMsg}>{errors.username?.message}</p>
          <input
            type="password"
            placeholder="Password..."
            {...register("password")}
          ></input>
          <p className={styles.errorMsg}>{errors.password?.message}</p>
          <div>
            <p className={styles.create_account}>
              No Account?{" "}
              <Link id="hoverr" to="/createaccount">
                Create One Here!
              </Link>
            </p>
          </div>
          <input className={styles.btn} type="submit"></input>
        </form>
      </div>
    </div>
  );
};
