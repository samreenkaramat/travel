import React from 'react';
import './News.css';
import food from '../../Assets/food.png';
import resort from '../../Assets/resort.png';
import home1 from '../../Assets/home1.jpg';

const News = () => {
  return (
    <div>
      <div className="main">
        <img src={home1} alt="travel" className="image" />
        <div className="logo">Hepta</div>
        <div className="text">
          <h1>Blog</h1>
          <h4>A free template by Colorlib. Download and share!</h4>
        </div>
      </div>

      <div className="content-container">
        <div className="left grid-layout">
          <article className="post">
            <img src={food} alt="Post Image" />
            <div className="post-content">
              <span className="date">February 26, 2018</span>
              <h3>Free Template by Colorlib</h3>
            </div>
          </article>
          <article className="post">
            <img src={resort} alt="Post Image" />
            <div className="post-content">
              <span className="date">February 26, 2018</span>
              <h3>Free Template by Colorlib</h3>
            </div>
          </article>
          <article className="post">
            <img src={food} alt="Post Image" />
            <div className="post-content">
              <span className="date">February 26, 2018</span>
              <h3>Free Template by Colorlib</h3>
            </div>
          </article>
          <article className="post">
            <img src={resort} alt="Post Image" />
            <div className="post-content">
              <span className="date">February 26, 2018</span>
              <h3>Free Template by Colorlib</h3>
            </div>
          </article>
          <article className="post">
            <img src={food} alt="Post Image" />
            <div className="post-content">
              <span className="date">February 26, 2018</span>
              <h3>Free Template by Colorlib</h3>
            </div>
          </article>
          <article className="post">
            <img src={resort} alt="Post Image" />
            <div className="post-content">
              <span className="date">February 26, 2018</span>
              <h3>Free Template by Colorlib</h3>
            </div>
          </article>

        
          <div className="pagination">
            <button>1</button>
            <button>2</button>
            <button>3</button>
          </div>
        </div>

        <div className="right">
          <input type="text" placeholder="Search..." className="search" />

          <h4 className="sidebar-title">Popular Post</h4>
          <div className="popular-posts">
            <div className="popular-post">
              <img src={food} alt="thumb" />
              <div>
                <p className="date">February 27, 2018</p>
                <h5>Free Template by Colorlib</h5>
              </div>
            </div>
            <div className="popular-post">
              <img src={resort} alt="thumb" />
              <div>
                <p className="date">February 27, 2018</p>
                <h5>Free Template by Colorlib</h5>
              </div>
            </div>
            <div className="popular-post">
              <img src={food} alt="thumb" />
              <div>
                <p className="date">February 27, 2018</p>
                <h5>Free Template by Colorlib</h5>
              </div>
            </div>
            <div className="popular-post">
              <img src={resort} alt="thumb" />
              <div>
                <p className="date">February 27, 2018</p>
                <h5>Free Template by Colorlib</h5>
              </div>
            </div>
          </div>

          <h4 className="sidebar-title">Categories</h4>
          <ul className="categories">
            <li>Events <span>(12)</span></li>
            <li>Resto bar <span>(4)</span></li>
            <li>Celebration <span>(23)</span></li>
            <li>Promos <span>(8)</span></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default News;
