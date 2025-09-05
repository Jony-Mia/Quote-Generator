import React, { useEffect, useState } from "react";
import { getQuote } from "./API";

function App() {
  let load = Math.round(Math.random() * 30);
  let [quote, setQoute] = useState([]);
  let [single, setSingle] = useState([]);
  let [loading,setLoading]= useState(false || "Loading....");
  let quoteGenerator = async () => {
    let data = await getQuote();
    let text = data.data.quotes.filter((e) => e.id === load);

    setLoading(true || "Loaded");
    setQoute(data.data.quotes);
    setSingle(text[0].quote);
  };
  useEffect(() => {
    quoteGenerator();
  }, []);

  console.log(quote);
  console.log(loading);
  
  console.log(single);

  return (
    <>
      <h1>Inpirational Quotes </h1>
      <p>{loading}</p>
      <p> {single}</p>

      <button onClick={() => window.location.reload()}>Generate Quotes</button>
    </>
  );
}

export default App;
