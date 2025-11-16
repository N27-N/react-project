import { TbCrutches } from "react-icons/tb";
import { FaXRay } from "react-icons/fa";
import { FaHeartPulse } from "react-icons/fa6";
import { GiHeartOrgan } from "react-icons/gi";
import { TbDental } from "react-icons/tb";
import { GiBrain } from "react-icons/gi";




function Department() {
    return(
            <div>

                <div style={{display:'flex',justifyContent:'space-between',backgroundColor:'lightblue'}}>
                        <div>
                            <img src="https://html.laralink.com/nischinto/nischinto/assets/img/footer-logo.png"></img>
                        </div>
                        <div style={{display:'flex',listStyleType:'none',gap:'20px',padding:'20px'}}>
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


                <div style={{textAlign:'center'}}>
                    <h1>Our Department</h1>
                    <img src="https://html.laralink.com/nischinto/nischinto/assets/img/icons/4.png"></img>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                    Lorem Ipsum the industry's standard dummy text.</p>    
                </div>
                <div className="department-card">
                <div className="department-img">
                    <TbCrutches />
                    <h1>Crutches</h1>
                </div>
                <div className="department-img">
                    <FaXRay />
                    <h1>X-Ray</h1>
                </div>
                <div className="department-img">
                    <FaHeartPulse/>
                    <h1>Pulmanory</h1>
                </div>
                <div className="department-img">
                    <GiHeartOrgan />
                    <h1>Cardiology</h1>
                </div>
                <div className="department-img">
                    <TbDental />
                    <h1>Dental</h1>
                </div>
                <div className="department-img">
                    <TbDental />
                    <h1>Dental</h1>
                </div>
                <div className="department-img">
                    <GiBrain />
                    <h1>Neurology</h1>
                </div>


                

                
            </div>  
        </div>
    )

}
export default Department