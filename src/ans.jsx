function Ans(props){
    return <>
        <input type="text" className={styles.ans} value={props.display} readOnly />
    </>
}
export default Ans; 
import styles from "./App.module.css"