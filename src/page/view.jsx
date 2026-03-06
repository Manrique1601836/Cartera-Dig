import "../components/estilo.css"
import "./VStyle.css"
import Alcancia from "../assets/alcancia.png"

import VerSaldo from "../components/verSaldo/verSaldo"
import VerGasto from "../components/verGasto/verGasto"
import VerMovimiento from "../components/verMovimiento/verMovimiento"

import AgSaldo from "../components/agSaldo/agSaldo"
import AgTransferencia from "../components/agTransferencia/agTransferencia"

export default function View(){
    return(

        <>
            <div className="box-c">
                <div className="tittle-c">
                    <p>BILLETERA DIGITAL</p>
                </div>
                <div className="img-c">
                    <img src={Alcancia} alt="alcancia" />
                </div>
                <div className="action-c">
                    <VerSaldo className="v-s"/>
                    <VerGasto className="v-g"/>
                    <VerMovimiento className="v-m"/>
                </div>
            </div>

            <div className="fixed">
                <AgSaldo className="agsaldo"/>
                <AgTransferencia className="agtrans"/>
            </div>
        </>

    )
}