import React from "react";
import "./header.scss"
import manu from "../../assetes/images/manu-right.png"
import search from "../../assetes/images/search.png"
import brightness from "../../assetes/images/brightness.png"
import notification from "../../assetes/images/notification bell.png"
import profilepic from "../../assetes/images/profile.jpg"
export default function Header(){
    return(
        <div className="header">
            <div className="header_container">
                <div className="header_flex">
                    <div className="left_flex">
                    <div className="menu_icon">
                        <img src={manu} alt="manu"/>
                    </div>
                    <div className="search_bar">
                        <form>
                            <input type="search" placeholder="Search" id="search"></input>
                            <div className="searchimg">
                                <img src={search} alt="search"/>
                            </div>
                        </form>
                    </div>
                    </div>
                    <div className="right_flex">
                        <div className="brightness">
                            <img src={brightness} alt="brightness"/>
                        </div>
                        <div className="brightness">
                            <img src={notification} alt="notification"/>
                        </div>
                        <div className="profile">
                            <img src={profilepic} alt="profilepic"/>
                            
                        </div>
                        
                    </div>
                </div>

            </div>
                
        </div>
    );
}