import { useEffect, useState } from "react";

export default function News(){
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("tesla");
    const [error, setError] = useState("");

    useEffect(()=>{
        setLoading(true);
        setError("");

        fetch(`https://newsapi.org/v2/everything?q=tesla&from=2026-02-23&sortBy=publishedAt&apiKey=783bf216053c4d778d3a0f10fcb125a7`)
        .then((response)=>response.json())
        .then(data=>{
            setNews(data.articles);
            setLoading();
        })
        .catch(()=>{
            setError("Error fetching data");
            setLoading();
        });
    },[search]);
    return(
        <>
        <h1 className="text-shadow-5xl font-bold mb-4 text-center">News Report</h1>
        <div className="max-w-xl mx-auto">
            <input
                type="text"
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
                className="border p-2 w-full mb-4"
                placeholder="Search news..."
            />
            {error && <p className="text-red-500">{error}</p>}
            {loading ? (
                <p>Loading...</p>
            ) : (
                news.map((item, index) => (
                    <p key={index} className="mb-2">
                        {item.author || "Unknown"}
                        {item.urlToImage&&(
                            <img src={item.urlToImage} alt={item.title} className="w-full h-auto mt-2"/>
                        )}
                        {item.description}
                        {item.url && (<a href={item.url} target="_blank" rel="noopener noreferrer" className="text-blue-500"> Read more</a>)}
                    </p>
                ))
            )}
        </div>
        </>
    );
}