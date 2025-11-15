import React from "react";
import { useState } from "react";
import './sidebar.css';
import{assets} from '../../assets/assets'

const Sidebar = () => {
    const[extended, setExtended] = useState(false);
    return (
        <div className='sidebar'>
            <div className="top">
                <img onClick={() => setExtended(prev => !prev)} className="menu" src={assets.menu_icon} alt=""/>
            </div>
            <div className="new-chat">
                <img className="plus" src={assets.plus_icon} alt=""/>
                {extended && <p>New Chat</p>}
            </div>
            {extended &&<div className="recent">
                <p className="recent-title">recent</p>
                <div className="recent-entry">
                    <img className="history" src={assets.message_icon} alt=""/>
                    <p>What is react</p>
                </div>
            </div>}
            <div className="bottom">
                <div className="bottom-item">
                    <img  src={assets.question_icon} alt=""/>
                    {extended && <p>Help</p>}
                </div>
                <div className="bottom-item">
                    <img  src={assets.history_icon} alt=""/>
                    {extended && <p>Activity</p>}
                </div>
                <div className="bottom-item">
                    <img  src={assets.setting_icon} alt=""/>
                    {extended && <p>Setting</p>}
                </div>
            </div>

        </div>
    )
}
export default Sidebar