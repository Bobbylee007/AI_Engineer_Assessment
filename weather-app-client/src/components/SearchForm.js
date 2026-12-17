import React from 'react'
import { useGlobalContext } from '../context/context';


const SearchForm = (props) => {
  const {  setSearchTerm } = useGlobalContext();
  const searchValue = React.useRef('')

  // focus state on input when page load
React.useEffect(()=>{
  searchValue.current.focus()
},[])

  // access what is in the input and set to state value
  const searchWeather = ()=>{
    setSearchTerm(searchValue.current.value)
  }
const handleSubmit = (e) =>{
e.preventDefault()
}
  return (
    <>
      <div className="form-container">
        <form action="" onSubmit={handleSubmit}>
          <div className="form-control">
          <input type="text" className="input-field" id='name' placeholder="City" ref={searchValue} onChange={searchWeather}/>
          <button className="btn-form btn-pri pd-bl-sm">{props.item}</button>
        </div>
        </form>
        
      </div>
    </>
  );
}

export default SearchForm
