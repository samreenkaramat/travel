import React from 'react';
import claregupta from '../../Assets/claregupta.png';
import slater from '../../Assets/slater.png';
import john from '../../Assets/john.png';
import './Customers.css';

const Customers = () => {
  return (
    <div className='customers'>
      <h1>Happy Customers</h1>
      <div className='happy'>
        <div className='customer'>
          <img src={claregupta} alt="Clare Gupta" />
          <p className="testimonial-text">
            “Far far away, behind the word mountains, far from the countries
            Vokalia and Consonantia, there live the blind texts. Separated they
            live in Bookmarksgrove right at the coast of the Semantics, a large
            language ocean.”
          </p>
          <p className="customer-name">— Clare Gupta</p>
        </div>

        <div className='customer'>
          <img src={slater} alt="Rogie Slater" />
          <p className="testimonial-text">
            “Far far away, behind the word mountains, far from the countries
            Vokalia and Consonantia, there live the blind texts. Separated they
            live in Bookmarksgrove right at the coast of the Semantics, a large
            language ocean.”
          </p>
          <p className="customer-name">— Rogie Slater</p>
        </div>

        <div className='customer'>
          <img src={john} alt="John Doe" />
          <p className="testimonial-text">
            “Far far away, behind the word mountains, far from the countries
            Vokalia and Consonantia, there live the blind texts. Separated they
            live in Bookmarksgrove right at the coast of the Semantics, a large
            language ocean.”
          </p>
          <p className="customer-name">— John Doe</p>
        </div>
      </div>
    </div>
  );
};

export default Customers;
