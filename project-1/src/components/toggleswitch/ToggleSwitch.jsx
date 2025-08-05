import { useState } from "react"
import "./ToggleSwitch.css"
import { IoIosSwitch } from "react-icons/io";

export const ToggleSwitch = () => {
    const [ison, updateison] = useState(false)
    // console.log(ison)
    const handleswitch = () => {
        updateison(!ison)
    }
    const checkison = ison ? "ON" : "OFF"
    const backgroundcr = { backgroundColor: ison ? "green" : "#d3d3d3" }
    return (
        <>
        <h1>Toggle Switch <IoIosSwitch /></h1>
        <div className="switch-flex">
            <div className="Toggle_switch" style={backgroundcr} onClick={handleswitch}>
                <div className={`Switch-label ${checkison}`}>
                    <span className="Switch-text">
                        {checkison}
                    </span>
                </div>
            </div>
        </div>
        </>
    )
}