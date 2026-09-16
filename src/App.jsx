import React from 'react';
import { ContactForm } from './components/ContactForm/ContactForm';
import { ContactList } from './components/ContactList/ContactList';
import { Filter } from './components/Filter/Filter';

export default function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Телефонна книга</h1>
      <ContactForm />
      <h2>Контакти</h2>
      <Filter />
      
      <ContactList />
    </div>
  );
}