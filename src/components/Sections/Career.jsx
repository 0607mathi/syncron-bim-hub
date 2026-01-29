import './Career.css';

const Career = () => {
  const jobOpenings = [
    'BIM Manager – 2 Positions',
    'BIM Coordinator – 3 Positions',
    'Senior BIM Modeler – 5 Positions',
    'Junior BIM Engineer – 4 Positions'
  ];

  const internshipDetails = [
    'Duration: 3 / 6 Months',
    'Domains: Revit, Navisworks, BIM Coordination',
    'Eligibility: Civil / Architecture / Mechanical',
    'Hands-on Live Project Training',
    'Internship Certificate Provided',
    'Placement Assistance for Top Performers'
  ];

  return (
    <section id="career" className="career">
      <div className="container">
        <h2>Career Opportunities</h2>
        <div className="career-wrapper">
          <div className="career-box">
            <h3>Job Openings</h3>
            <ul>
              {jobOpenings.map((job, index) => (
                <li key={index}>{job}</li>
              ))}
            </ul>
          </div>
          
          <div className="career-box">
            <h3>Internship Program</h3>
            <ul>
              {internshipDetails.map((detail, index) => (
                <li key={index}>{detail}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Career;