import { MdOutlineMail } from "react-icons/md";
import { FaPhoneVolume } from "react-icons/fa6";
import { TbCrutches } from "react-icons/tb";
import { FaXRay } from "react-icons/fa";
import { FaHeartPulse } from "react-icons/fa6";
import { GiHeartOrgan } from "react-icons/gi";
import { TbDental } from "react-icons/tb";
import { GiBrain } from "react-icons/gi";
import { CgEnter } from "react-icons/cg";

function Home(){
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
            {/*banner*/}
                <div style={{display:'flex'}}>
                    <div style={{textAlign:'left',padding:'70px 100px'}}>
                        <h1>Take best quality treatment for Dentist</h1>
                        <p>The art of medicine consists in amusing the patient while nature cures the disease.
                            Treatment without prevention is simply unsustainable.</p>
                        <button class="btn">Appointment</button>    
                    </div>
                    <img src="https://html.laralink.com/nischinto/nischinto/assets/img/hero-img1.png" style={{height:'500px', width:'70%'}} />

                </div>
            
            
        
            {/*cards*/}
            <div className="home-card">
                <div className="home-context">
                    <h2>Qualified Doctors</h2>
                    <p>Lorem ipsum dolor sit amet consectet adipis sed do eiusmod tempor inc ididunt utid labore.</p>

                </div>
                <div className="home-context">
                    <h2>24 Hours Service</h2>
                    <p>Lorem ipsum dolor sit amet consectet adipis sed do eiusmod tempor inc ididunt utid labore</p>
                </div>
                <div className="home-context">
                    <h2>Need Emergency</h2>
                    <p>Lorem ipsum dolor sit amet consectet adipis sed do eiusmod tempor inc ididunt utid labore</p>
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
            
            {/*Our=department*/}
            
            <div style={{textAlign:'center'}}>
                <h1>Our Department</h1>
                <img src="https://html.laralink.com/nischinto/nischinto/assets/img/icons/4.png"></img>
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
Lorem Ipsum the industry's standard dummy text.</p>    
            </div>   
            <div className="department-card">
                <div className="department-img">
                    <TbCrutches />
                    <h3>Crutches</h3>
                </div>
                <div className="department-img">
                    <FaXRay />
                    <h3>X-Ray</h3>
                </div>
                <div className="department-img">
                    <FaHeartPulse/>
                    <h3>Pulmanory</h3>
                </div>
                <div className="department-img">
                    <GiHeartOrgan />
                    <h3>Cardiology</h3>
                </div>
                <div className="department-img">
                    <TbDental />
                    <h3>Dental</h3>
                </div>
                <div className="department-img">
                    <GiBrain />
                    <h3>Neurology</h3>
                </div>
            </div>
            {/*department-content*/}
            <div style={{display:'flex',justifyContent:'center',padding:'35px',gap:'50px'}}>
                <div>
                    <img src="https://html.laralink.com/nischinto/nischinto/assets/img/crutches.png" />
                </div>
                <div>
                    <h2>Welcome to our Crutches</h2>
                    <h4>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magni nemo libero debitis vitae sapiente quos.</h4>
                    <p>Oillum abrem deleniti adipisci suscipit dignissimos. remaining essentially unchanged. It was popularised in the with the . Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                    <button style={{border:'solid 2px',color:'white',backgroundColor:'cyan',borderRadius:'10px',cursor:'pointer',width:'120px',height:'40px'}}>Read More</button>
                </div>

            </div>
            {/*apppointment*/}
            <div>
                <div style={{textAlign:'center'}}>
                    <h2>Making An Appointment</h2>
                    <img src="https://html.laralink.com/nischinto/nischinto/assets/img/icons/4.png" />
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
Lorem Ipsum the industry's standard dummy text.</p>

            {/*}
            <form action="/action_page.php">
  				<div style={{display:'flex'}}>
					<div style={{width:'50%'}}>
						<label for="fname">First name:</label><br>
  						<input type="text" id="fname" name="fname" value="John Doe" />
					</div>
					<div style={{width:'50%'}}>
						<label for="lname">Email Address:</label><br>
  						<input type="text" id="lname" name="lname" value=example@gmail.com />
					</div>
						
				</div>  
				<div style={{display:'flex'}}>
					<div style={{width:'50%'}}>
						<label for="lname">Phone Number:</label><br>
  						<input type="text" id="lname" name="lname" value=+01 1233456789 />
					</div>
					<div style={{width:'50%'}}">
							<label for="lname">Booking Date:</label />
  							<input type="text" id="lname" name="lname" value=dd/mm/yyyy> />
					</div>
				</div>
				<div style={{display:'flex'}}>
					<div style={{width:'50%'}}>
						<label for="lname">Department:</label><br>
  						<input type="text" id="lname" name="lname" value=select Department>
					</div>
					<div style={{width:'50%'}}>
						<label for="lname">Doctor:</label><br>
  						<input type="text" id="lname" name="lname" value='select' Doctor>
					</div>
				</div>
					<div style={{width:'50%'}}>
					<div>
	
						<label for="lname" style="width:100%;">Message:</label><br />
  						<textarea>Message</textarea>
					</div>
						<input class="ap" type="submit" value="Appointments" />

				</div>
			</form> */}

        </div> 

                
            {/*doctors*/}
          
                <div style={{textAlign:'center'}}>
			        <h2>Meet our specialists</h2>
                    <img src="https://html.laralink.com/nischinto/nischinto/assets/img/icons/4.png" />
			        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
Lorem Ipsum the industry's standard dummy text.</p>
		        </div>
            </div>
	{/*images */}
		<div className='appointment-image' style={{display:'flex'}}>
			<div style={{textAlign:'center'}}>
				<img src='https://html.laralink.com/nischinto/nischinto/assets/img/member1.jpg' />
                <h3>Dr.Philip Bailey</h3>
                <p>Urology</p>
			</div>
			<div style={{textAlign:'center'}}>
				<img src='https://html.laralink.com/nischinto/nischinto/assets/img/member2.jpg' />
                <h3>Dr.Vera Hasson</h3>
                <p>Cardiology</p>
			</div>
			<div style={{textAlign:'center'}}>
				<img src='https://html.laralink.com/nischinto/nischinto/assets/img/member3.jpg' />
                <h3>Dr.Matthew Hill</h3>
                <p>Neurosurgery</p>
							
			</div>
			<div style={{textAlign:'center'}}>
				<img src='https://html.laralink.com/nischinto/nischinto/assets/img/member4.jpg' />
                <h3>Dr.Jeanette Hoff</h3>
                <p>Surgery</p>
			</div>
		</div>
        {/*gallery*/}
        <div style={{textAlign:'center'}}>
            <div>
                <h2>View Gallery</h2>
                <img src="https://html.laralink.com/nischinto/nischinto/assets/img/icons/4.png" />
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
Lorem Ipsum the industry's standard dummy text.</p>
            </div>
            <div>
                <div>
                <ul style={{display:'flex',listStyleType:'none',justifyContent:'center',gap:'20px',paddingTop:'25px'}}>
				    <li>All</li>
				    <li>Cardiology</li>
				    <li>Neurology</li>
				    <li>Urology</li>
				    <li>Pulmonary</li>
				    <li>Praumatology</li>
			    </ul>
                </div>
                
                <div style={{display:'flex',width:'20%',gap:'20px'}}>
                    <div style={{display:'flex',flexDirection:'column',gap:'10px'}}>
                        <img src="https://html.laralink.com/nischinto/nischinto/assets/img/project1.jpg" style={{height:'300px'}} />
                        <img src="https://html.laralink.com/nischinto/nischinto/assets/img/project4.jpg" style={{height:'450px'}}/>
                    </div>
                    
                    <div style={{display:'flex',flexDirection:'column',gap:'10px'}}>
                        <img src="https://html.laralink.com/nischinto/nischinto/assets/img/project2.jpg" />
                        <img src="https://html.laralink.com/nischinto/nischinto/assets/img/project5.jpg" />
                        <img src="https://html.laralink.com/nischinto/nischinto/assets/img/project7.jpg"/>

                    </div>
                    <div style={{display:'flex',flexDirection:'column',gap:'10px'}}>
                        
                        <img src="https://html.laralink.com/nischinto/nischinto/assets/img/project3.jpg" />
                        <img src="https://html.laralink.com/nischinto/nischinto/assets/img/project6.jpg" />
                    </div>
                </div>

                
            </div>
    
        </div>
 
    </div>    

       
       
        

    
    )
}
export default Home