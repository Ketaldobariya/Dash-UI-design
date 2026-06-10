import React from "react";
import "./leftcontant.scss";
import logo from "../../assetes/logo/logo.svg";
import home from "../../assetes/images/home.png";
import down from "../../assetes/images/down arro.png";
import chat from "../../assetes/images/chat.png";
import shopping from "../../assetes/images/shopping-cart.png";
import gift from "../../assetes/images/giftbox.png"
export default function Leftcontant() {
  return (
    <>
    <div className="leftcontant">
      <div className="logo">
        <img src={logo} alt="logo" />
      </div>
      <div className="dashboardd">
        <div className="left_dashboard">
          <img src={home} alt="home" />
          <div className="dashboard_span">
            <span>Dashboard</span>
          </div>
        </div>
        <div className="right_dashboard">
          <img src={down} alt="down" />
        </div>
      </div>
      <div className="Apps">APPS</div>
      <div className="Calendar">Calendar</div>

      <div className="chat">
        <img src={chat} alt="chat" />
        <div className="dashboard_span">
          <span>Chat</span>
        </div>
      </div>

      <div className="ecommerce">
        <div className="left_dashboard">
          <img src={shopping} alt="shopping" />
          <div className="dashboard_span">
            <span>Ecommerce</span>
          </div>
        </div>
        <div className="right_dashboard">
          <img src={down} alt="down" />
        </div>
      </div>
      <div className="ecommerce">
        <div className="left_dashboard">
          <img src={shopping} alt="shopping" />
          <div className="dashboard_span">
            <span>Ecommerce</span>
          </div>
        </div>
        <div className="right_dashboard">
          <img src={down} alt="down" />
        </div>
      </div>
      <div className="ecommerce">
        <div className="left_dashboard">
          <img src={shopping} alt="shopping" />
          <div className="dashboard_span">
            <span>Ecommerce</span>
          </div>
        </div>
        <div className="right_dashboard">
          <img src={down} alt="down" />
        </div>
      </div>
      <div className="ecommerce">
        <div className="left_dashboard">
          <img src={shopping} alt="shopping" />
          <div className="dashboard_span">
            <span>Ecommerce</span>
          </div>
        </div>
        <div className="right_dashboard">
          <img src={down} alt="down" />
        </div>
      </div>

      <div className="chat">
        <img src={chat} alt="chat" />
        <div className="dashboard_span">
          <span>Chat</span>
        </div>
      </div>

      <div className="ecommerce">
        <div className="left_dashboard">
          <img src={shopping} alt="shopping" />
          <div className="dashboard_span">
            <span>Ecommerce</span>
          </div>
        </div>
        <div className="right_dashboard">
          <img src={down} alt="down" />
        </div>
      </div>
      <div className="ecommerce">
        <div className="left_dashboard">
          <img src={shopping} alt="shopping" />
          <div className="dashboard_span">
            <span>Ecommerce</span>
          </div>
        </div>
        <div className="right_dashboard">
          <img src={down} alt="down" />
        </div>
      </div>
      <div className="ecommerce">
        <div className="left_dashboard">
          <img src={shopping} alt="shopping" />
          <div className="dashboard_span">
            <span>Ecommerce</span>
          </div>
        </div>
        <div className="right_dashboard">
          <img src={down} alt="down" />
        </div>
      </div>
      <div className="ecommerce">
        <div className="left_dashboard">
          <img src={shopping} alt="shopping" />
          <div className="dashboard_span">
            <span>Ecommerce</span>
          </div>
        </div>
        <div className="right_dashboard">
          <img src={down} alt="down" />
        </div>
      </div>
       <div className="chat">
        <img src={chat} alt="chat" />
        <div className="dashboard_span">
          <span>Chat</span>
        </div>
      </div>

        <div className="ecommerce">
        <div className="left_dashboard">
          <img src={shopping} alt="shopping" />
          <div className="dashboard_span">
            <span>Ecommerce</span>
          </div>
        </div>
        <div className="right_dashboard">
          <img src={down} alt="down" />
        </div>
      </div>
       <div className="ecommerce">
        <div className="left_dashboard">
          <img src={shopping} alt="shopping" />
          <div className="dashboard_span">
            <span>Ecommerce</span>
          </div>
        </div>
        <div className="right_dashboard">
          <img src={down} alt="down" />
        </div>
      </div>
       <div className="ecommerce">
        <div className="left_dashboard">
          <img src={shopping} alt="shopping" />
          <div className="dashboard_span">
            <span>Ecommerce</span>
          </div>
        </div>
        <div className="right_dashboard">
          <img src={down} alt="down" />
        </div>
      </div>
      <div className="Apps">APPS</div>
        <div className="ecommerce">
        <div className="left_dashboard">
          <img src={shopping} alt="shopping" />
          <div className="dashboard_span">
            <span>Ecommerce</span>
          </div>
        </div>
        <div className="right_dashboard">
          <img src={down} alt="down" />
        </div>
      </div>
        <div className="ecommerce">
        <div className="left_dashboard">
          <img src={shopping} alt="shopping" />
          <div className="dashboard_span">
            <span>Ecommerce</span>
          </div>
        </div>
        <div className="right_dashboard">
          <img src={down} alt="down" />
        </div>
      </div>

      <div className="Apps">APPS</div>
        <div className="ecommerce">
        <div className="left_dashboard">
          <img src={shopping} alt="shopping" />
          <div className="dashboard_span">
            <span>Ecommerce</span>
          </div>
        </div>
        <div className="right_dashboard">
          <img src={down} alt="down" />
        </div>
      </div>
      <div className="Apps">APPS</div>

      <div className="offer">
        <div className="card_body">
            <img src={gift} alt="gift"/>
            <div className="card_details">
                <h5>Unlimited Access</h5>
                <p>Upgrade your plan from a Free trial, to select Business Plan. Start Now</p>
                 <button>Upgrade Now</button>
            </div>
        </div>

      </div>
    </div>
    </>
  );
}
