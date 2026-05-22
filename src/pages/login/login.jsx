import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import { AiOutlineCheckCircle, AiOutlineCloseCircle } from "react-icons/ai";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import walking_man from "../../assets/walking_man.png";

// reusable components
import Icons from "../../components/Icons/icons";
import Loading from "../../components/LoadingScreen/loading";

import styles from "./login.module.css";

function Login() {
  const [password, setPassword] = useState("");
  const [credential, setCredential] = useState("");

  //this state is used to store the error message that will be displayed next to the password input field.
  const [passwordError, setPasswordError] = useState("");
  //this will be used to toggle the display of the error message next to the password input field
  const [showPasswordError, setShowPasswordError] = useState(false);

  //this state is used to store the error message that will be displayed next to the credential input field.
  const [credentialError, setCredentialError] = useState("");
  //this will be used to toggle the display of the error message next to the credential input field
  const [showCredentialError, setShowCredentialError] = useState(false);

  //this state below is used to hide or show the password
  const [showPassword, setShowPassword] = useState(false);

  //this useState will be used to display the loding screen.
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // this method is used to vaidate the password strength and make sure it meets the requirements of
  // at least 8 characters, at least one uppercase letter, at least one number, and at least one special character
  const validatePassword = (password) => {
    const regex =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,}$/;
    return regex.test(password);
  };

  //validating the credential input

  //method to validate the email
  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  //method to validate the username
  const validateUsername = (username) => {
    const regex = /^[a-zA-Z0-9_]{3,20}$/;
    return regex.test(username);
  };

  //method to check if the credential is an email or a username and validate it accordingly
  const validateCredential = (credential) => {
    if (credential.includes("@")) {
      return validateEmail(credential);
    }

    return validateUsername(credential);
  };

  const mockLogin = (e) => {
    // prevet the page refreshing on form submission
    e.preventDefault();
    // intially set the error holders as empty to clear any previous errors before validating the new inputs
    setPasswordError("");
    setCredentialError("");
    setLoading(false);

    // initially there are no errors to show
    setShowCredentialError(false);
    setShowPasswordError(false);

    const cleanPassword = password.trim();
    const cleanCredential = credential.trim();

    let hasError = false;

    if (!cleanPassword) {
      setPasswordError("Password is required");
      setShowPasswordError(true);
      hasError = true;
    }

    if (!cleanCredential) {
      setCredentialError("No credentials were entered");
      setShowCredentialError(true);
      hasError = true;
    } else if (!validateCredential(cleanCredential) && cleanCredential) {
      const error_value = cleanCredential.includes("@")
        ? "Invalid email format"
        : "Invalid username format";
      setCredentialError(error_value);
      setShowCredentialError(true);
      hasError = true;
    }

    if (!validatePassword(cleanPassword) && cleanPassword) {
      setPasswordError("Password is not strong enough");
      setShowPasswordError(true);
      hasError = true;
    }

    if (hasError) {
      return;
    }

    // ofcousre before proceeding if we need to validate the email incase the user needs to enter the email
    // similarly with the user name
    // both of them need to be validated with the users in the database if they are alread in use or not
    if (cleanPassword === "Pass12345*" && cleanCredential === "ibrahim") {
      // For mock Login and token authentication we will add the token in the local storage.
      localStorage.setItem("token", "mock-token");

      setLoading(true);
      setTimeout(() => {
        navigate("/home");
      }, 5000);
    } else {
      setCredentialError("Invalid credentials");
      setShowCredentialError(true);
      setPasswordError("Invalid password");
      setShowPasswordError(true);
    }
  };

  return (
    <>
      {loading && <Loading message="Signing you in..." />}
      <section className={styles.login_section}>
        <div className={styles.login_container}>
          <h1 className={styles.title}>Sign In</h1>

          <form onSubmit={mockLogin} className={styles.form}>
            <div className={styles.credential_input}>
              <div className={styles.input_row}>
                <input
                  type="text"
                  placeholder="Username or email"
                  value={credential}
                  onChange={(e) => setCredential(e.target.value)}
                />

                {credential ? (
                  credentialError ? (
                    <AiOutlineCloseCircle
                      className={styles.error_icon}
                      onClick={() =>
                        setShowCredentialError(!showCredentialError)
                      }
                    />
                  ) : (
                    <AiOutlineCheckCircle className={styles.check_icon} />
                  )
                ) : null}
              </div>

              {showCredentialError && (
                <ErrorMessage message={credentialError} />
              )}
            </div>

            <div className={styles.password_input}>
              <div className={styles.input_row}>
                <div className={styles.password_field}>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />

                  {showPassword ? (
                    <AiOutlineEyeInvisible
                      className={styles.eye_icon}
                      onClick={() => setShowPassword(false)}
                    />
                  ) : (
                    <AiOutlineEye
                      className={styles.eye_icon}
                      onClick={() => setShowPassword(true)}
                    />
                  )}
                </div>

                {password ? (
                  passwordError ? (
                    <AiOutlineCloseCircle
                      className={styles.error_icon}
                      onClick={() => setShowPasswordError(!showPasswordError)}
                    />
                  ) : (
                    <AiOutlineCheckCircle className={styles.check_icon} />
                  )
                ) : null}
              </div>

              {showPasswordError && <ErrorMessage message={passwordError} />}
            </div>

            <div className={styles.remember}>
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Keep me signed in</label>
            </div>

            <button type="submit" className={styles.login_button}>
              Sign In
            </button>

            <div className={styles.social_login_text}>
              <p>Or Sign In with</p>
              <Icons />
            </div>
          </form>
        </div>

        <div className={styles.social_login}>
          <div className={styles.img_container}>
            <img src={walking_man} alt="Walking into login" />
          </div>
        </div>
      </section>
    </>
  );
}

export default Login;
