function CountryCard({ c }) {
    return (
        <div>
            <img src={c.flag} alt={c.name} width="100" />

            <div>
                <h3>{c.name}</h3>
                <p>{c.region}</p>
            </div>
        </div>
    )
}

export default CountryCard