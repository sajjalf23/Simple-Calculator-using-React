function Eachbtn({onClick,symbol}){
    return <>
        <button className={styles.eachbtn} onClick={onClick}  > {symbol} </button>
    </>
}
export default Eachbtn;
import styles from "./App.module.css" 