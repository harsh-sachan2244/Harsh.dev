import React from 'react'
import './Certificate.css'
import aws from '../../assets/AWS.png'
import dbms from '../../assets/DBMS.png'
import softskills from '../../assets/Softskills.png'
import ibm from '../../assets/IBM.png'
import Particles from '../Particles/Particles'

function Certificate() {
  return (
    <div id="certificate">
      <Particles />
      <h1>My Certificates</h1>

      <div className="certificate-grid">
        <div className="certificate-box">
          <span className="certificate-title">AWS Academy Graduate - Generative AI Foundations</span>
          <div className="certificate-hover">
            <img src={aws} alt="AWS Certificate" />
          </div>
        </div>

        <div className="certificate-box">
          <span className="certificate-title">Infosys Springboard - DBMS</span>
          <div className="certificate-hover">
            <img src={dbms} alt="DBMS Certificate" />
          </div>
        </div>

        <div className="certificate-box">
          <span className="certificate-title">Soft Skills Certification</span>
          <div className="certificate-hover">
            <img src={softskills} alt="Soft Skills Certificate" />
          </div>
        </div>

        <div className="certificate-box">
          <span className="certificate-title">IBM - AI Powered Placement Assistant Certification</span>
          <div className="certificate-hover">
            <img src={ibm} alt="AI Powered Placement Assistant Certificate" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Certificate
