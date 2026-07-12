import React, { useId } from 'react'

let Input = React.forwardRef(function Input({label,id,type="text",...props},ref) {
  let id = useId()
  return (
    <div>
      {label && <label htmlFor={id}> {label}</label>}
      <input type={type} id={id} ref={ref} {...props}/>
    </div>
    
  )
})

export default Input