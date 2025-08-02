import {useState} from "react"
import './App.css';

function App() {
  let List = ['0','1','2','3','4','5','6','7','8','9','+','-','*','/','=','.','C'];
  let [setvalue,setmethod] = useState("");
  const click=(buttonText)=>{
    if(buttonText === '='){
        setmethod(eval(setvalue).toString());
    }
    else if(buttonText === 'C'){
       setmethod('');
    }
    else{
      let up=setvalue +buttonText;
       setmethod(up);
    }
  }
  return (
    <>
      <div className="app-container">
        
        <div className={styles.calculator}>
        <Ans display={setvalue}></Ans>
        <Btns list={List} click={click}></Btns>
      </div> 
      </div>
    </>
  )
}

export default App
import Ans from "./ans.jsx"
import Btns from "./btns.jsx"
import styles from "./App.module.css"
