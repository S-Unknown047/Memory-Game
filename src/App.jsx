import axios from "axios";
import "./App.css";
import { useEffect, useState } from "react";
function generateRandomNumber(max,arr) { 
  let num =Math.floor(Math.random() * max);
  let t=arr.includes(num);
  while (t) {
    num = Math.floor(Math.random() * max);
    t = arr.includes(num);
  }
  arr.push(num);
  return num;
}


export function Images_() {
   const [img, setImg] = useState([]);

   const [currentScore, setCurrentScore] = useState({currentScore:0, highScore:0}); // State to track current score
  // Fetch neko image directly from the nekos.best API
  


async function imageget(){
  const img1=axios.get("https://pokeapi.co/api/v2/pokemon/charizard");
  const img2=axios.get("https://pokeapi.co/api/v2/pokemon/pikachu");
  const img3=axios.get("https://pokeapi.co/api/v2/pokemon/squirtle");
  const img4=axios.get("https://pokeapi.co/api/v2/pokemon/bulbasaur");
  const img5=axios.get("https://pokeapi.co/api/v2/pokemon/jigglypuff");
  const img6=axios.get("https://pokeapi.co/api/v2/pokemon/meowth");
  const img7=axios.get("https://pokeapi.co/api/v2/pokemon/eevee");
  const img8=axios.get("https://pokeapi.co/api/v2/pokemon/snorlax");
  const img9=axios.get("https://pokeapi.co/api/v2/pokemon/gengar");
  const img10=axios.get("https://pokeapi.co/api/v2/pokemon/mewtwo");
  const img11=axios.get("https://pokeapi.co/api/v2/pokemon/ditto");
  const img12=axios.get("https://pokeapi.co/api/v2/pokemon/psyduck");
  Promise.all([img1,img2,img3,img4,img5,img6,img7,img8,img9,img10,img11,img12]).then((responses) => {
    const images = responses.map(response => response.data.sprites.front_default);
    setImg(images);
  })
}

  useEffect(() => {
    imageget();
  }, []);
  
  const [clicked, setClicked] = useState(Array(12).fill(false));

  const handelClick = (e) => {
    const index = parseInt(e.target.className);
    if (!clicked[index]) {
      const newClicked = [...clicked];
      newClicked[index] = true;
      setClicked(newClicked);
      setCurrentScore(prev => ({ ...prev, currentScore: prev.currentScore + 1 })); // Increment current score
      console.log("Image clicked:", img[index]);
      // Update score logic can be added here
    } else {
      console.log("Image already clicked, game over!");
      console.log("Current Score:", currentScore.currentScore);
      setCurrentScore(prev => ({ currentScore: 0, highScore: Math.max(prev.highScore, prev.currentScore) })); // Reset current score and update high score
      setClicked(Array(12).fill(false)); // Reset clicked state
      // Handle game over logic here
    }
  }
  let arr=[];
  const geturl = () => {
    let num1 = generateRandomNumber(12, arr);
    return {url:img[num1],index:num1}; // img[num1] is already the URL string
  };

  return (
    <>
      <div>
        <div>
          <h1>Memory Based Game</h1>
          <h2>Don't Click a image twice</h2>
        </div>
        <div>
          <div>Current Score {currentScore.currentScore}</div>
          <div>High Score {currentScore.highScore}</div>
        </div>
      </div>
      <div className="image-container">
        {(Array.from({ length: 12 }).map((_, i) => {
            const obj = geturl();
            return (
              <div key={i} onClick={handelClick}>
                <img src={obj.url} alt="pokemon" className={obj.index} width="300px" height="360px" />
              </div>
            );
          })
        )}
      </div>
    
    </>
  );
}
