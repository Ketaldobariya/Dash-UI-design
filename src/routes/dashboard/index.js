import React from "react";
import "./dashboard.scss";
import Header from "../../components/header";
import Leftcontant from "../../components/leftcontant";
import avtar2 from "../../assetes/images/girl1.jpg";
import heartbeat from "../../assetes/images/heartbeat.png";
import reddown from "../../assetes/images/red down Arro.png";
import greenup from "../../assetes/images/Green Up arrow.png";
import chart from "../../assetes/images/chart.png";
import send from "../../assetes/images/send.png";
import clock from "../../assetes/images/clock.png";
import hint from "../../assetes/images/hint.png";
export default function Dashboard() {
  return (
    <div className="flex">
      <div className="sidebar-layout">
        <Leftcontant />
      </div>
      <div className="dashboard">
        <Header />
        <div className="dashboard_container">
          <div className="title">
            <div className="title_flex">
              <h3>Analytics</h3>
            </div>
            <div className="button">
              <button>Button</button>
            </div>
          </div>

          <div className="afternoon">
            <div className="afternoon_margin">
              <div className="afternoon_padding">
                <div className="inner_padding">
                  <div className="left_card">
                    <img src={avtar2} alt="avtar2" />
                    <div className="text">
                      <h3>Good afternoon, Jitu Chauhan</h3>
                      <small>
                        {" "}
                        Here is what’s happening with your projects today:
                      </small>
                    </div>
                  </div>
                  <div className="right_card">
                    <button>What’s New!</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="dashboard_cards">
            <div className="left_cards">
              <div className="left_card">
                <div className="card_title_flex">
                  <span>Bounce Rate [Avg]</span>
                  <div className="bounceimg">
                    <img src={heartbeat} alt="heartbeat" />
                  </div>
                </div>
                <div className="pr">
                  <h3>47.74%</h3>
                </div>
                <span>
                  <img src={reddown} alt="reddown" />
                  -26.50%{" "}
                </span>
                <small>vs 66.88(prev.)</small>
              </div>

              <div className="left_card">
                <div className="card_title_flex">
                  <span>New Sessions</span>
                  <div className="bounceimg">
                    <img src={chart} alt="chart" />
                  </div>
                </div>
                <div className="pr">
                  <h3>76.40%</h3>
                </div>
                <span className="green">
                  <img src={greenup} alt="greenup" />
                  2.50%{" "}
                </span>
                <small>vs 74.40(prev.)</small>
              </div>

              <div className="left_card">
                <div className="card_title_flex">
                  <span>Pageviews [Avg]</span>
                  <div className="bounceimg">
                    <img src={send} alt="send" />
                  </div>
                </div>
                <div className="pr">
                  <h3>2.15</h3>
                </div>
                <span>
                  <img src={reddown} alt="reddown" />
                  -1.83%{" "}
                </span>
                <small>vs 2.19(prev.)</small>
              </div>

              <div className="left_card">
                <div className="card_title_flex">
                  <span>Time on Site [Avg]</span>
                  <div className="bounceimg">
                    <img src={clock} alt="clock" />
                  </div>
                </div>
                <div className="pr">
                  <h3>2m:15s</h3>
                </div>
                <span className="green">
                  <img src={greenup} alt="greenup" />
                  21.50%{" "}
                </span>
                <small>vs 2.19(prev.)</small>
              </div>
            </div>
            <div className="right_card">
              <h4>Session by Device Type</h4>
              <div className="session_flex">
                <div className="card_1">
                  <h4>Desktop</h4>
                  <div className="desktopPrr">
                    <h3>51.5%</h3>
                    <p>201,434</p>
                  </div>
                </div>

                <div className="card_1">
                  <h4>Mobile</h4>
                  <div className="desktopPrr">
                    <h3 className="green1">34.4%</h3>
                    <p className="green1">134,693</p>
                  </div>
                </div>

                <div className="card_1">
                  <h4>Tablet</h4>
                  <div className="desktopPrr ">
                    <h3 className="yello1">20.8%</h3>
                    <p className="yello1">81,525</p>
                  </div>
                </div>
              </div>
              <div className="color">
                <div className="color-grid">
                  <div className="first-color"></div>
                  <div className="second-color"></div>
                  <div className="third-color"></div>
                </div>
              </div>

              <div className="hint">
                <small>
                  <img src={hint} alt="hint" />
                  How perfformed over the last 30 days?
                </small>
              </div>

            </div>
          </div>

              <div className="table">
                <h2>Users by Country</h2>
                <table>
                  <thead>
                    <tr>
                      <th>No</th>
                      <th>United States</th>
                      <th>India</th>
                      <th>United Kingdom</th>
                      <th>Sweden</th>
                      <th>Russia</th>
                      <th>maleshiya</th>
                      <th>Mexico</th>
                      <th>Pakistan</th>
                      <th>Bangladesh</th>
                      <th>Nepal</th>
                      <th>Sri Lanka</th>
                      <th>China</th>
                      <th>Japan</th>
                      <th>South Korea</th>
                      <th>Indonesia</th>
                      <th>Thailand</th>
                      <th>Germany</th>
                      <th>France</th>
                      <th>Italy</th>
                      <th>Spain</th>
                      <th>Netherlands</th>
                      <th>Switzerland</th>
                      <th>Sweden</th>
                      <th>Norway</th>
                      <th>Poland</th>
                      <th>Greece</th>
                      <th>Brazil</th>
                      <th>Argentina</th>
                      <th>Mexico</th>
                      <th>South Africa</th>
                      <th>Nigeria</th>
                      <th>Egypt</th>
                      <th>New Zealand</th>
                     
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Desktop</td>
                      <td>30%</td>
                      <td>38%</td>
                      <td>82%</td>
                      <td>29%</td>
                      <td>23%</td>
                      <td>35%</td>
                      <td>34%</td>
                      <td>24%</td>
                      <td>24%</td>
                      <td>32%</td>
                      <td>44%</td>
                      <td>43%</td>
                      <td>23%</td>
                      <td>86%</td>
                      <td>73%</td>
                      <td>23%</td>
                      <td>29%</td>
                      <td>94%</td>
                      <td>35%</td>
                      <td>56%</td>
                      <td>4%</td>
                      <td>34%</td>
                      <td>99%</td>
                      <td>03%</td>
                      <td>93%</td>
                      <td>37%</td>
                      <td>93%</td>
                      <td>93%</td>
                      <td>93%</td>
                      <td>52%</td>
                      <td>54%</td>
                      <td>93%</td>
                      <td>76%</td>

                    </tr>
                    <tr>
                      <td>Mobile</td>
                      <td>32%</td>
                      <td>44%</td>
                      <td>43%</td>
                      <td>23%</td>
                      <td>86%</td>
                      <td>30%</td>
                      <td>38%</td>
                      <td>82%</td>
                      <td>29%</td>
                      <td>23%</td>
                      <td>35%</td>
                      <td>34%</td>
                      <td>24%</td>
                      <td>24%</td>
                      <td>32%</td>
                      <td>34%</td>
                      <td>99%</td>
                      <td>03%</td>
                      <td>93%</td>
                      <td>37%</td>
                      <td>93%</td>
                      <td>93%</td>
                      <td>93%</td>
                      <td>52%</td>
                      <td>54%</td>
                      <td>93%</td>
                      <td>76%</td>
                       <td>34%</td>
                      <td>24%</td>
                      <td>24%</td>
                      <td>32%</td>
                      <td>44%</td>
                      <td>43%</td>
                 
                      

                    </tr>
                    <tr>
                      <td>Tablet</td>
                       <td>44%</td>
                      <td>43%</td>
                      <td>23%</td>
                      <td>86%</td>
                      <td>73%</td>
                      <td>23%</td>
                      <td>29%</td>
                      <td>94%</td>
                      <td>35%</td>
                      <td>56%</td>
                      <td>4%</td>
                      <td>34%</td>
                      <td>99%</td>
                      <td>03%</td>
                      <td>93%</td>
                      <td>37%</td>
                      <td>93%</td>
                      <td>93%</td>
                      <td>93%</td>
                      <td>52%</td>
                      <td>54%</td>
                      <td>38%</td>
                      <td>82%</td>
                      <td>29%</td>
                      <td>23%</td>
                      <td>35%</td>
                      <td>24%</td>
                      <td>32%</td>
                      <td>34% </td>
                      <td>99%</td>
                      <td>03%</td>
                      <td>93%</td>
                      <td>37%</td>
                    </tr>
                    
                  </tbody>
                </table>
              </div>

        </div>
      </div>
    </div>
  );
}
