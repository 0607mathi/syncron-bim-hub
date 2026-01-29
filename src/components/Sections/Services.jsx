import { Link } from 'react-router-dom';
import './Services.css';

const Services = () => {
  const services = [
    {
      title: "Training",
      description: "Structured BIM training for students & professionals.",
      link: "/training",
      btnText: "Explore Training"
    },
    {
      title: "BIM Consulting",
      description: "Transform your organization to BIM workflows.",
      link: "/bim-consulting",
      btnText: "Discuss a Project"
    },
    {
      title: "Resource Deployment",
      description: "Trained & Syncron-ready BIM resources.",
      link: "/resource-deployment",
      btnText: "Request Resources"
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <h2>Our Services</h2>
        <div className="service-cards">
          {services.map((service, index) => (
            <div className="card" key={index}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link to={service.link} className="btn">
                {service.btnText}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;