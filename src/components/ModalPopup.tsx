
function ModalPopup({
  openModal,
  children,
  closeModalPopup
}:any) {
  return (
    <>
    {openModal ? <div style={{position: "absolute", backgroundColor: "#00000080", width: "100%", height: "100%", top: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center"}}>
      <div style={{background: "#fff", borderRadius: "10px", padding: "4rem", width: "400px"}}>
        <button onClick={closeModalPopup}>close</button>
        {children}
      </div>
    </div> : <></>}
    </>
  )
}

export default ModalPopup