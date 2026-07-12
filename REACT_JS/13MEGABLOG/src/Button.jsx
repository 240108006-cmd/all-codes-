import React from 'react'

function Button(type ="button",...props,children,) {
  return (
    <button {...props}>
        {children}
    </button>
  )
}

export default Button