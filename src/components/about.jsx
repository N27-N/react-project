
import './about.css'
import { MdOutlineMail } from "react-icons/md";
import { FaPhoneVolume } from "react-icons/fa6";

function About(){
    return(
        <div>
          {/* Header */}
          
                      <div style={{display:'flex', justifyContent:'space-around', padding:'5px',}}>
                          <div style={{display:'flex', gap:'20px'}}>
                              <p><MdOutlineMail style={{paddingRight:'10px'}} />ino@nischinto.com</p>
                              <p>01-23456789</p>
                          </div> 
                          <div style={{paddingTop:'15px'}}>
                              <button style={{backgroundColor:'cyan',border:'soild 2px',color:'white'}}>Appointment</button>    
                          </div>   
                      </div>
          
          
                        {/* Navbar */} 
                            <div style={{display:'flex',justifyContent:'space-around'}}>
                          
                                <div>
                                  <img src="https://html.laralink.com/nischinto/nischinto/assets/img/footer-logo.png"></img>
                                 </div>
                      
                                <div style={{display:'flex', listStyleType:'none', gap:'20px',padding:'20px'}}>
                          
                                    <a href="/"><li>Home</li></a>
                                    <a href="/about"><li>About</li></a>
                                    <a href="/Department"><li>Department</li></a>
                                    <a href="/Doctor"><li>Doctor</li></a>
                                    <a href="/Gallery"><li>Gallery</li></a>
                                    <a href="/Pricing"><li>Pricing</li></a>
                                    <a href="/Blog"><li>Blog</li></a>
                                    <a href="/Contact"><li>Contact</li></a>
                                </div>
                            </div>     
                        {/*who we are*/}
                                    <div style={{textAlign:'center'}} >
                                        <h2>Who We Are</h2>	
                                        <img src="https://html.laralink.com/nischinto/nischinto/assets/img/icons/4.png"></img>
                                        <p>Lorem ipsum dolor sit amet consectet adipis sed do eiusmod tempor inc ididunt utid labore.</p>	
                                    </div>
                                    {/*about-table*/}
                                    <div className="about-card">
                                        <div className="about-content">
                                            <h2>A hospital is a health care institution providing patient treatment with specialized medical</h2>
                                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incidid unt labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamc laboris nisi ut aliquip. Commodo consequat</p>
                                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incidid unt labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamc laboris nisi ut aliquip. Commodo consequat. Sed do eiusmod tempor incidid unt labore et dolore magna aliqua.</p>
                                            <div style={{display:'flex',gap:'10px'}}>
                                                <div style={{paddingTop:'15px'}}>
                                                    <img src="https://html.laralink.com/nischinto/nischinto/assets/img/avatar1.png" />
                                                </div>
                                                <div >
                                                    <h2 style={{color:'cyan'}}>David Ambrose</h2>
                                                    <p>Founder & Director</p>
                                                </div>
                                            </div>    
                                        </div>
                                        <div style={{width:'50%'}}>
                                            <table className="table">
                                            <tr>
                                                    <th style={{color:'blue'}}>Weekly Timetable</th>
                                            </tr>
                                            <tr>
                                                    <td>Monday</td>
                                                    <td>8.00am to 7.00pm</td>
                                                    
                                            </tr>
                                            <tr>
                                                    <td>Tuesday</td>
                                                    <td>9:00am–6:00pm</td>
                                            </tr>
                                            <tr>
                                                    <td>Wednesday</td>
                                                    <td>9:00am–6:00pm</td>
                                            </tr>
                                            <tr>
                                                    <td>Thursday</td>
                                                    <td>9:00am–7:00pm</td>
                                            </tr>
                                            <tr>
                                                    <td>Friday</td>
                                                    <td>9:00am–7:00pm</td>
                                            </tr>
                                            <tr>
                                                    <td>Saturday</td>
                                                    <td>9:00am–5:00pm</td>
                                            </tr>
                                            <tr>
                                                    <td>Sunday</td>
                                                    <td>9:00am–3:00pm</td>
                                            </tr>
                                            <tr>
                                                <div className="phone">
                                                    <div>
                                                        <FaPhoneVolume />
                                                    </div>
                                                    <div>
                                                        <p>CallNow</p>
                                                        <h2 style={{color:'blue'}}>(+01) - 234 567 890</h2>
                                                    </div>
                                                </div>
                        
                                            </tr>
                                            
                        
                                            </table>
                        
                                        </div>
                                    </div>

        </div>                  

    )
}
export default About