import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addContact } from '../../redux/store';
import './ContactForm.css';

export const ContactForm = () => {
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  const [email, setEmail] = useState('');

  const dispatch = useDispatch();
  const contacts = useSelector(state => state.contacts.items);

  const handleSubmit = e => {
    e.preventDefault();

    if (contacts.some(c => c.name.toLowerCase() === name.toLowerCase())) {
      alert(`${name} вже є у списку!`);
      return;
    }

    dispatch(addContact({ id: Date.now().toString(), name, number, email }));
    
    setName('');
    setNumber('');
    setEmail('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        className='name' 
        type="text" 
        value={name} 
        onChange={e => setName(e.target.value)} 
        placeholder="Ім'я" 
        required 
      />
      <input 
        className='phone' 
        type="tel" 
        value={number} 
        onChange={e => setNumber(e.target.value)} 
        placeholder="Телефон" 
        required 
      />
      <input 
        className='email' 
        
        type="email" 
        value={email} 
        onChange={e => setEmail(e.target.value)} 
        placeholder="Електронна пошта" 
        required 
      />
      <button className='add' type='submit'>Додати</button>
    </form>
  );
};