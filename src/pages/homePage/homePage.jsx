import { useState, useEffect, useRef, use } from "react";
import { useNavigate } from "react-router-dom";
import Icons from "../../components/Icons/icons";
import CountryCard from "../../components/CountryCard/countryCard";
import Loading from "../../components/LoadingScreen/loading";
import styles from "./homePage.module.css";
import { AiOutlineFilter, AiOutlineLogout } from "react-icons/ai";

function HomePage() {
  //this state will hold all the data or the countries and this is main source from where we are going to filter
  const [countries, setCountries] = useState([]);

  //this is the state where we are going to store the filtered data based on the region
  const [filtered, setFiltered] = useState([]);

  const [visibleCount, setVisibleCount] = useState(10);
  const [loading, setLoading] = useState(true);

  //these are used to implement the infinite scroll
  const loaderRef = useRef(null);
  const [loadingMore, setLoadingMore] = useState(false);

  //this is used to know which active filter is being used
  const [activeRegion, setActiveRegion] = useState("All");

  const [showFilterMenu, setShowFilterMenu] = useState(false);

  const navigate = useNavigate();

  //this method is used to Logout the user by removing the token from the local storage and redirecting the user the login page
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setLoading(true);
        setTimeout(() => {
          navigate("/login");
        }, 1000);
      }
    };

    checkAuth();
  }, [navigate]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    // this will act like asking the backend to send the data but only if the user is authenticated.
    if (token) {
      fetch("https://restcountries.com/v2/all?fields=name,region,flag")
        .then((res) => res.json())
        .then((data) => {
          setCountries(data);
          setFiltered(data);
        })
        .finally(() => setLoading(false));
    }
  }, []);

  //   this is used to implement the infinite scrolling instead of using the button
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const target = entries[0];
      if (target.isIntersecting && !loading && !loadingMore) {
        setLoadingMore(true);
        setVisibleCount((prev) => prev + 10);
        setTimeout(() => setLoadingMore(false), 1000);
      }
    });

    const el = loaderRef.current;
    if (el) observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
    };
  }, [loading, loadingMore]);
  const loadMore = () => {
    setVisibleCount((prev) => prev + 10);
  };

  const filterByRegion = (region) => {
    setActiveRegion(region);
    setShowFilterMenu(false);
    if (region === "All") {
      setFiltered(countries);
    }
    // if the user clicks on any region then it will filter the data based on the region
    else {
      const filteredCountries = countries.filter(
        (country) => country.region === region,
      );
      setFiltered(filteredCountries);
    }
  };

  return (
    <>
      {loading && <Loading message="Signing you out..." />}

      <section>
        <nav className={styles.nav}>
          <div>
            <p className={styles.logo} onClick={() => filterByRegion("All")}>
              Countries
            </p>
          </div>

          <div className={styles.nav_links}>
            <a
              className={`${styles.link} ${activeRegion === "All" ? styles.active : ""}`}
              onClick={() => filterByRegion("All")}
            >
              All
            </a>

            <a
              className={`${styles.link} ${activeRegion === "Asia" ? styles.active : ""}`}
              onClick={() => filterByRegion("Asia")}
            >
              Asia
            </a>
            <a
              className={`${styles.link} ${activeRegion === "Europe" ? styles.active : ""}`}
              onClick={() => filterByRegion("Europe")}
            >
              Europe
            </a>
            <button className={styles.logout} onClick={handleLogout}>
              Logout
            </button>
          </div>

          <div className={styles.nav_icons}>
            <div className={styles.filter_wrapper}>
              <AiOutlineFilter
                className={styles.nav_icon}
                onClick={() => setShowFilterMenu(!showFilterMenu)}
              />
              {showFilterMenu && (
                <div className={styles.filter_menu}>
                  <a
                    className={`${styles.menu_item} ${activeRegion === "All" ? styles.active : ""}`}
                    onClick={() => filterByRegion("All")}
                  >
                    All
                  </a>

                  <a
                    className={`${styles.menu_item} ${activeRegion === "Asia" ? styles.active : ""}`}
                    onClick={() => filterByRegion("Asia")}
                  >
                    Asia
                  </a>

                  <a
                    className={`${styles.menu_item} ${activeRegion === "Europe" ? styles.active : ""}`}
                    onClick={() => filterByRegion("Europe")}
                  >
                    Europe
                  </a>
                </div>
              )}
            </div>
            <AiOutlineLogout
              className={styles.nav_icon}
              onClick={handleLogout}
            />
          </div>
        </nav>

        <h1 className={styles.welcome}>Welcome</h1>

        <div className={styles.boxes}>
          <div className={styles.box}>Left Box</div>
          <div className={styles.box}>Right Box</div>
        </div>

        <div className={styles.grid}>
          {loading ? (
            <Loading message="Loading countries..." />
          ) : (
            filtered
              .slice(0, visibleCount)
              .map((c) => <CountryCard key={c.name} c={c} />)
          )}
        </div>

        {loadingMore && <Loading message="Loading more..." />}

        <div ref={loaderRef} style={{ height: "20px" }}></div>

        <div className={styles.footer}>
          <Icons />
          <p>Example@email.com</p>
          <p>Copyright © 2020 Name. All rights reserved.</p>
        </div>
      </section>
    </>
  );
}

export default HomePage;
