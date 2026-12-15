import React from 'react'
import { useGlobalContext } from '../context/context';


const SearchForm = (props) => {
  const {  searchTerm } = useGlobalContext();
  return (
    <>
      <div className="form-container">
        <div className="form-control">
          <input type="text" className="input-field" placeholder="City" />
          <button className="btn-form btn-pri pd-bl-sm">{props.item}</button>
        </div>
      </div>
    </>
  );
}

export default SearchForm
