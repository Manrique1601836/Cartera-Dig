import { useEffect, useState } from "react"

export default function AgSaldo(){

    const [saldoActual , setSaldoActual] = useState(500);
    const [eye , setEye] = useState(false);

    useEffect(() => {     
        const verSaldo = localStorage.getItem("saldoActual")
        if(verSaldo){
            setSaldoActual(Number(verSaldo))
        } else {
            localStorage.setItem("saldoActual", saldoActual)
        }
    }, [])

    const eyeAgregarsaldo = () => {
        setEye(!eye)
    }

    return(
        <div className="box-agSaldo">
            <p onClick={eyeAgregarsaldo}>  
                { eye ? saldoActual : "saldo" }
            </p>
        </div>
    )
}