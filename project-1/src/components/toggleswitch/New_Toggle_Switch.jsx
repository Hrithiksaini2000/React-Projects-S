import { useState } from "react"
import "./New_Toggle_Switch.css"

export const New_switch=()=>{
    const [newison, updatenewison] = useState(false)
    const update_switch=()=>{
        updatenewison(!newison)
    }
    const backgroundColor = `switch_background ${newison ? "ON" : "OFF"}`
    const switch_btn = newison ? "ON" : "OFF"
    const background_style = {backgroundColor: `${newison ? "green" : ""}` }
    return(
        <>
            <h1>New Toggle switch</h1>
            <div className="new_toggle_switch" style={background_style} onClickCapture={update_switch}>
                <div className={backgroundColor}>
                    <span>{switch_btn}</span>
                </div>
            </div>
        </>
    )
}