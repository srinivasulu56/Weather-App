import React , {useState} from "react";
function SearchComponent({onSearch}){
    const [input,setInput] = useState("");
    function handleInput(evt){
        setInput(evt.target.value);
    }

    function handleClick(){
        if(input){

            onSearch(input);

        }

        else{
            alert("Please Enter the city");
        }
    }

    function handleKey(evt){
            if (evt.key==="Enter"){
                handleClick();
            }
    }
    return(

        <div className="inputSection">
            <h1>Weather-App</h1>
            <input type="text" value={input} onChange={handleInput} onKeyDown={handleKey}  placeholder="Enter city name..."/>
            <button className="getBtn" onClick={handleClick}>
                Get Data
            </button>
        </div>
    )

}

export default SearchComponent;