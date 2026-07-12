import React, { useId } from 'react'

let Select = React.forwardRef(function Select({options,...props,id,label},ref) {
  let id = useId()
  return (
    <>
      {label && <label htmlFor={id}>label</label>}
      <select ref={ref} id={id} {...props}>
        {options?.map((option)=>{
            <option key={option} value={option}>
                {option}
            </option>
        })}
      </select>
    </>
  )
})

export default Select