import photo from '../../assets/Card.png';

function HeroSection() {
  return (
    <nav>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h1>The #1 Job Board for Hiring or Find your next job in Egypt</h1>
            <p>
              Each month, more than 3 million job seekers turn to website in their search for work,
              making over 140,000 applications every single day
            </p>
          </div>

          <div className="col-md-6">
            <img src={photo} />
          </div>
        </div>
      </div>
    </nav>
  );
}

export default HeroSection;
