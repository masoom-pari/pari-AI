import React from 'react'
import {useState} from "react"
import "./App.css";

const API_URL = import.meta.env.VITE_API_BASE_URL || "https://pari-ai-backend-3.onrender.com" ;
// fetch('${API_URL}//api/v1/review')
// .then((res) => res.json())
// .then((data) => console.log(data));

const App = () => {
  const [language , setLanguage]= useState("java");
  const[input , setInput] = useState("");
  const[result , setResult] = useState(null);
  const[loading , setLoading] = useState(false);
  const[error , setError] = useState("");

  const handleAnalize = async (e) => {
    e.preventDefault();
    if(!input.trim()){


      setError("pleas Enter your Logic Here");
      return;
    }
    setLoading(true);
    setError("");
    setResult(null);

    try{
      const res = await fetch(API_BASE + "/api/v1/review" , {
        method : "POST",
        headers : {"Content-Type" : "application/json"},
      body: JSON.stringify({ input, language }),
      });

      if(!res.ok) throw new Error('server returned ${res.status}');
      const data = await res.json();
      setResult(data);
    }catch(err) {
      setError("Result failed :" +err.message);
    }finally{
      setLoading(false);
    }
  };


  return (
    <div className= "container">
      <h1> PARI AI INTERVIEW</h1>
      <p className = "subtittle"> SpringBoot + React.js | paste your uery for Instant feedback</p>


      <form onSubmit= {handleAnalize} className = "card">
        <label>Language</label>
        <select value = {language} onChange={(e) => setLanguage(e.target.value)}>
          <option>Java</option>
          <option>MYSQL</option>
          <option>React.js</option>
          <option>Node.js</option>
          <option>JavaScript</option>
          <option>Python</option>
        </select>
        <label>Your Code Output</label>

        <textarea rows ={10}
        placeholder = "pate your code..."
        value = {input}
        onChange = {(e) => setInput(e.target.value)}
        />

        <button type = "submit" disabled={loading}>
          {loading ? "Analize..." : "Analize with AI"}
        </button>
      </form>

      {result && (
        <div className = "card result">
          <span className = "badge">{result.source}</span>
          <h3>Aalisis Summary</h3>
          <pre className = "summary"> {result.summmary}</pre>
          <h4 >Key Notes</h4>

          <ul>
            {result.issues?.map((item , idx) =>(
              <li key = {idx} > {item}</li>
            )
            )}
          </ul>

        </div>
      )}
      
    </div>
  );
}

export default App
