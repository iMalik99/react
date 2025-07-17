import React, { useState, useRef, useEffect } from 'react';
import './CSS/Todo.css'
import Todoitems from './Todoitems';

const Todo = () => {
    const [todos, setTodos] = useState([]);
    const inputRef = useRef(null);
    const [count, setCount] = useState(Number(localStorage.getItem("todos_count")) || 0);

    const add = () => {
        if (!inputRef.current.value) return;
        const newTodos = [...todos, { no: count, text: inputRef.current.value, display: "" }];
        setTodos(newTodos);
        setCount(count + 1);
        inputRef.current.value = "";
        localStorage.setItem("todos_count", count + 1);
    };

    useEffect(() => {
        const storedTodos = JSON.parse(localStorage.getItem("todos")) || [];
        setTodos(storedTodos);
        setCount(Number(localStorage.getItem("todos_count")) || 0);
    }, []);

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    return (
        <div className='todo'>
            <div className="todo-header">To-Do List</div>
            <div className="todo-add">
                <input ref={inputRef} type="text" placeholder='Add Your Task' className='todo-input'/>
                <div className="todo-add-btn" onClick={add}>ADD</div>
            </div>
            <div className="todo-list">
                {todos.map((item, index) => (
                    <Todoitems key={item.no} setTodos={setTodos} no={item.no} display={item.display} text={item.text}/>
                ))}
            </div>
        </div>
    );
};

export default Todo;



