import './CSS/Todoitems.css'
import tick from "./assets/tick.png";
import cross from "./assets/cross.png";
import not_tick from "./assets/not_tick.png";

const Todoitems = ({ no, display, text, setTodos }) => {

    const deleteTodo = () => {
        let data = JSON.parse(localStorage.getItem("todos")) || [];
        data = data.filter((todo) => todo.no !== no);
        localStorage.setItem("todos", JSON.stringify(data));
        setTodos(data);
    };

    const toggle = () => {
        let data = JSON.parse(localStorage.getItem("todos")) || [];
        for (let i = 0; i < data.length; i++) {
            if (data[i].no === no) {
                data[i].display = data[i].display === "" ? "line-through" : "";
                break;
            }
        }
        localStorage.setItem("todos", JSON.stringify(data));
        setTodos(data);
    };

    return (
        <div className='todo-items'>
            <div className={`todoitems-container ${display}`} onClick={toggle}>
                {display === "" ? <img src={not_tick} alt="" /> : <img src={tick} alt="" />}
                <div className="todoitems-text">{text}</div>
            </div>
            <img className="todoitems-cross-icon" onClick={deleteTodo} src={cross} alt="" />
        </div>
    );
};

export default Todoitems;
 
