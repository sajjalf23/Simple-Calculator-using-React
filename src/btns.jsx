function Btns({list,click}){
    return (<div className={styles.btns}>
        {
          list.map((item,index)=>(
             <Eachbtn key={index} symbol={item} onClick={()=> click(item)} ></Eachbtn>
          ))
        }
      </div>) 
}
export default Btns
import styles from "./App.module.css"
import Eachbtn from "./eachbtn"