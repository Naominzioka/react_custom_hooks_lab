import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue = null) {
    //state to represent  input value
    const [value, setValue] = useState(() => {
        //get the value from local storage
        const storedValue = localStorage.getItem(key);
        //if the value exists in local storage,use it, if not use the initial value
        return storedValue !== null ? storedValue : initialValue;
    });

    useEffect(() => {
        //update the localstoage everytime the key or value changes
     localStorage.setItem(key, value);
    }, [key, value]);
    
return [value, setValue];
}
