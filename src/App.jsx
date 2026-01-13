import React from 'react'
import Header from './Header';

const App=()=>{
const jobOpenings = [
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.D0UuI7VgPtc5_scplzlz-AHaEK?pid=Api&P=0&h=180",
    companyName: "TechNova Solutions",
    datePosted: "10 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$25/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://example.com/logo2.png",
    companyName: "BlueWave Analytics",
    datePosted: "3 weeks ago",
    post: "Data Analyst",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$40/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://tse4.mm.bing.net/th/id/OIP.o2cAXJ6T-y6ivrw_Oc2eNwHaEK?pid=Api&P=0&h=180",
    companyName: "CloudBridge Inc",
    datePosted: "2 weeks ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$55/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://example.com/logo4.png",
    companyName: "NextGen Finance",
    datePosted: "5 days ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$60/hr",
    location: "New York, USA"
  },
  {
    brandLogo: "https://example.com/logo5.png",
    companyName: "PixelCraft Studios",
    datePosted: "1 week ago",
    post: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$30/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://example.com/logo6.png",
    companyName: "SoftMatrix Pvt Ltd",
    datePosted: "4 weeks ago",
    post: "Software Tester",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$22/hr",
    location: "Chennai, India"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.e055vd3Bf_ykARqVo7R2lQHaEE?pid=Api&P=0&h=180",
    companyName: "HyperDrive Systems",
    datePosted: "10 weeks ago",
    post: "DevOps Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$50/hr",
    location: "Austin, USA"
  },
  {
    brandLogo: "https://example.com/logo8.png",
    companyName: "DigitalHive Media",
    datePosted: "6 days ago",
    post: "Social Media Manager",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$18/hr",
    location: "Delhi, India"
  },
  {
    brandLogo: "https://example.com/logo9.png",
    companyName: "SecureIT Services",
    datePosted: "2 days ago",
    post: "Cybersecurity Analyst",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$45/hr",
    location: "London, UK"
  },
  {
    brandLogo: "https://example.com/logo10.png",
    companyName: "GreenTech Innovations",
    datePosted: "8 weeks ago",
    post: "AI Research Intern",
    tag1: "Internship",
    tag2: "Entry Level",
    pay: "$15/hr",
    location: "San Francisco, USA"
  },{
    brandLogo: "https://example.com/logo6.png",
    companyName: "SoftMatrix Pvt Ltd",
    datePosted: "4 weeks ago",
    post: "Software Tester",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$22/hr",
    location: "Chennai, India"
  },
  {
    brandLogo: "https://example.com/logo7.png",
    companyName: "HyperDrive Systems",
    datePosted: "10 weeks ago",
    post: "DevOps Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$50/hr",
    location: "Austin, USA"
  },
  {
    brandLogo: "https://example.com/logo7.png",
    companyName: "HyperDrive Systems",
    datePosted: "10 weeks ago",
    post: "DevOps Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$50/hr",
    location: "Austin, USA"
  },
  {
    brandLogo: "https://example.com/logo8.png",
    companyName: "DigitalHive Media",
    datePosted: "6 days ago",
    post: "Social Media Manager",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$18/hr",
    location: "Delhi, India"
  },
  {
    brandLogo: "https://example.com/logo9.png",
    companyName: "SecureIT Services",
    datePosted: "2 days ago",
    post: "Cybersecurity Analyst",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$45/hr",
    location: "London, UK"
  },
  {
    brandLogo: "https://example.com/logo10.png",
    companyName: "GreenTech Innovations",
    datePosted: "8 weeks ago",
    post: "AI Research Intern",
    tag1: "Internship",
    tag2: "Entry Level",
    pay: "$15/hr",
    location: "San Francisco, USA"
  },{
    brandLogo: "https://example.com/logo6.png",
    companyName: "SoftMatrix Pvt Ltd",
    datePosted: "4 weeks ago",
    post: "Software Tester",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$22/hr",
    location: "Chennai, India"
  },
  {
    brandLogo: "https://example.com/logo7.png",
    companyName: "HyperDrive Systems",
    datePosted: "10 weeks ago",
    post: "DevOps Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$50/hr",
    location: "Austin, USA"
  },
  {
    brandLogo: "https://example.com/logo8.png",
    companyName: "DigitalHive Media",
    datePosted: "6 days ago",
    post: "Social Media Manager",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$18/hr",
    location: "Delhi, India"
  },
  {
    brandLogo: "https://example.com/logo9.png",
    companyName: "SecureIT Services",
    datePosted: "2 days ago",
    post: "Cybersecurity Analyst",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$45/hr",
    location: "London, UK"
  },
  {
    brandLogo: "https://example.com/logo10.png",
    companyName: "GreenTech Innovations",
    datePosted: "8 weeks ago",
    post: "AI Research Intern",
    tag1: "Internship",
    tag2: "Entry Level",
    pay: "$15/hr",
    location: "San Francisco, USA"
  }
];
  return (
    <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "25px",
        padding: "30px",
        flexWrap: "wrap"   
      }} >
      {jobOpenings.map(function(elem){
       return <Header companyname={elem.companyName} date={elem.datePosted}
       post={elem.post} tag1={elem.tag1} tag2={elem.tag2} 
       pay={elem.pay} loc ={elem.location} />
      })}
      
      
    </div>
  )
}

export default App
