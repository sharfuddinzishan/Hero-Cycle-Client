import { API_URL } from '../../../api';
import { Elements } from '@stripe/react-stripe-js';
import React,{useEffect,useState} from 'react';
import CheckOutForm from '../../CheckOutForm/CheckOutForm';
import { loadStripe } from '@stripe/stripe-js';
import { useParams } from 'react-router-dom';
import axios from 'axios';
const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
const stripePromise = stripeKey ? loadStripe(stripeKey) : null;

const Pay = () => {
    const {orderID}=useParams();
    const [getSingleOrderDetails, setSingleOrderDetails] = useState({});
    const [load,setLoad]=useState(false)
    useEffect(() => {
        const token = localStorage.getItem('tokenID')
        let headers = {
            "authorization": 'Bearer ' + token
        };
        orderID && axios.get(`${API_URL}/orders/${orderID}`, { headers })
            .then(result => {
                // console.log(result)
                // console.log(result.data)
                if (result.data.price) {
                    setSingleOrderDetails(result.data);
                // console.log(result.data.price)
                    setLoad(true)
                }
            })
            .catch(() => {
              
            })
    }, [orderID])
    // console.log("Payment ID",orderID)
    return (
        <div className="container p-3">
            <h4 className="text-center fw-bold pb-2">Payment Section</h4>
            <p className="display-4 text-center text-warning">
                We Confirm Bkash Payment Order By Manually Phone Call</p>
        <div className='card w-100'>
{
        load && getSingleOrderDetails?.orderStatus!=="confirm" && !stripePromise && <div className="card-body">
                  <p className="text-center">Payment is not set up yet.</p>
                </div>
}
{
        load && getSingleOrderDetails?.orderStatus!=="confirm" && stripePromise && <div className="card-body">
                  <Elements stripe={stripePromise}>
                           <CheckOutForm orderID={getSingleOrderDetails._id} 
                           OrderPrice={getSingleOrderDetails.price} />
                  </Elements>
                </div>
}
                </div>
        </div>
    );
};

export default Pay;