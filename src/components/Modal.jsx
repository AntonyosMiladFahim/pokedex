import React from 'react'
import reactDom from 'react-dom'
function Modal(props) {
  const {children,handleCloseModal}=props;
  return reactDom.createPortal(
    <div className='modal-container'>
      <button onClick={handleCloseModal} className='modal-underlay'/>
      <div className='modal-content'>
        {children}
        </div>     
    </div>,
    document.getElementById('portal')
  )
}

export default Modal
