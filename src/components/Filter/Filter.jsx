import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { changeFilter } from '../../redux/store';
import './Filter.css'

export const Filter = () => {
  const dispatch = useDispatch();
  const value = useSelector(state => state.contacts.filter);

  return (
    <input className='search'
      type="text" 
      value={value} 
      onChange={e => dispatch(changeFilter(e.target.value))} 
      placeholder="Пошук..." 
    />
  );
};