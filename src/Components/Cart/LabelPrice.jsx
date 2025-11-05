import React from 'react'

const LabelPrice = ({price,label}) => {
  return (
    <div>
      <p>{label}</p>
      <p>INR:{price}</p>
    </div>
  )
}

export default LabelPrice