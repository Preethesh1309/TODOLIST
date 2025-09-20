import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AiFillEdit, AiOutlineDelete } from 'react-icons/ai';

const Todolist = () => {
  const [todos, setTodos] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentTodo, setCurrenttodo] = useState({ _id: null, message: '' });

  const getAlltodos = async () => {
    try {
      const response = await axios.get('http://localhost:3000/todolist/getall');
      setTodos(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getAlltodos();
  }, []);

  const handleDelete = async (id) => {
    try {
      const result = await axios.delete(`http://localhost:3000/todolist/deletetodo/${id}`);
      if (result.data.success === 'deleted') {
        toast.success('Todo deleted successfully');
        getAlltodos();
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to delete todo');
    }
  };

  const handleEditingInputchange = (e) => {
    setCurrenttodo({ ...currentTodo, message: e.target.value });
  };

  const handleEdit = (todo) => {
    setIsEditing(true);
    setCurrenttodo({ _id: todo._id, message: todo.message });
  };

  const handleUpdate = async () => {
    if (currentTodo.message.length < 4 || currentTodo.message.length > 20) {
      toast.error('Message must be between 4 and 20 characters.');
      return;
    }

    try {
      const result = await axios.put(
        `http://localhost:8000/todolist/updatetodo/${currentTodo._id}`,
        { message: currentTodo.message }
      );
      if (result.data.success === 'updated') {
        toast.success('Todo updated successfully!');
        getAlltodos();
        setIsEditing(false);
        setCurrenttodo({ _id: null, message: '' });
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to update todo.');
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setCurrenttodo({ _id: null, message: '' });
  };

  return (
    <div>
      <ToastContainer />
      {isEditing ? (
        <div>
          <input
            type='text'
            value={currentTodo.message}
            onChange={handleEditingInputchange}
          />
          <button onClick={handleUpdate}>UPDATE</button>
          <button onClick={handleCancelEdit}>CANCEL</button>
        </div>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo._id}>
              {typeof todo.message === 'string' ? todo.message : String(todo.message)}
              <AiFillEdit className="icon" onClick={() => handleEdit(todo)} />
              <AiOutlineDelete className="icon" onClick={() => handleDelete(todo._id)} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Todolist;
