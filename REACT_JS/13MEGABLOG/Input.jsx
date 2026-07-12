import React, { useId } from 'react'

let Input = React.forwardRef(function Input({
    type= "text",
    ...props,
    label,
    id
},ref) {
    let id = useId()
  return (
    <>
      {label && <label htmlFor={id}> {label} </label>}
      <input type={type} ref={ref} id={id} {...props} />
    </>
  )
})

export default Input