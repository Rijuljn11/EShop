import Navbar from "../../Components/Navbar"

const ContactPage=() =>{
    return (
        <>
        <Navbar />
        <div className="container">
        
        <div className="row">
            <div className="col-md-12">
                <div className="card mt-5">

        <div className="card-header"> GET IN TOUCH</div>
        <div className="card-body"> 
            Help Center is available 24/7. You can also mail the issues at the given email address.
        </div>
</div>
        </div>
        </div>

        <div className="row">

        <div className="col-md-4">
            <div className="card mt-5">
                <div className="card-body">
        
       
        <ul>
            <li> Help center : 8979475947</li>
            <li> Email : smth@gmail.com</li>
            
        </ul>
        </div>
        </div>
        </div>
        </div>

        </div>

       
       
        </>
    )
}
export default ContactPage;