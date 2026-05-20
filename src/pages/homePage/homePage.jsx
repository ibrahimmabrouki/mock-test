import { useState, useEffect } from 'react'
import Icons from '../../components/icons'
import CountryCard from '../../components/CountryCard'

function HomePage() {
    const [countries, setCountries] = useState([])
    const [visibleCount, setVisibleCount] = useState(10)

    useEffect(() => {
        fetch("https://restcountries.com/v2/all?fields=name,region,flag")
            .then((res) => res.json())
            .then((data) => setCountries(data))
            .catch((err) => console.log(err))
    }, [])

    const loadMore = () => {
        setVisibleCount((prev) => prev + 10)
    }

    return (
        <>
            <section>

                <nav>
                    <div><p>countries</p></div>

                    <div>
                        <a>All</a>
                        <a>Asia</a>
                        <a>Europe</a>
                    </div>
                </nav>

                <h1>Welcome</h1>

                <div>
                    <div>Left Box</div>
                    <div>Right Box</div>
                </div>

                <div>
                    {countries.slice(0, visibleCount).map((c) => (
                        <CountryCard key={c.name} c={c} />
                    ))}
                </div>

                <div>
                    <button onClick={loadMore}>
                        Load More
                    </button>
                </div>

                <div>
                    <Icons />
                    <p>Example@email.com</p>
                    <p>Copyright © 2020 Name. All rights reserved.</p>
                </div>
            </section>
        </>
    )
}

export default HomePage