import React from "react";

import Card from "./components/Card";

const App = () => {

  const jobOpenings = [
  {
    brandLogo: "https://www.logo.dev/_next/image?url=https%3A%2F%2Fimg.logo.dev%2Fgoogle.com%3Ftoken%3Dlive_6a1a28fd-6420-4492-aeb0-b297461d9de2%26size%3D128%26retina%3Dfalse%26format%3Dwebp%26theme%3Dlight&w=256&q=75",
    companyName: "Google",
    datePosted: "2 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$50/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://www.logo.dev/_next/image?url=https%3A%2F%2Fimg.logo.dev%2Fapple.com%3Ftoken%3Dlive_6a1a28fd-6420-4492-aeb0-b297461d9de2%26size%3D128%26retina%3Dfalse%26format%3Dwebp%26theme%3Dlight&w=256&q=75",
    companyName: "Apple",
    datePosted: "5 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://www.logo.dev/_next/image?url=https%3A%2F%2Fimg.logo.dev%2Famazon.com%3Ftoken%3Dlive_6a1a28fd-6420-4492-aeb0-b297461d9de2%26size%3D128%26retina%3Dfalse%26format%3Dwebp%26theme%3Dlight&w=256&q=75",
    companyName: "Amazon",
    datePosted: "1 week ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$65/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://www.logo.dev/_next/image?url=https%3A%2F%2Fimg.logo.dev%2Fnetflix.com%3Ftoken%3Dlive_6a1a28fd-6420-4492-aeb0-b297461d9de2%26size%3D128%26retina%3Dfalse%26format%3Dwebp%26theme%3Dlight&w=256&q=75",
    companyName: "Netflix",
    datePosted: "10 days ago",
    post: "UI Engineer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$90/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://www.logo.dev/_next/image?url=https%3A%2F%2Fimg.logo.dev%2Fmeta.com%3Ftoken%3Dlive_6a1a28fd-6420-4492-aeb0-b297461d9de2%26size%3D128%26retina%3Dfalse%26format%3Dwebp%26theme%3Dlight&w=256&q=75",
    companyName: "Meta",
    datePosted: "3 days ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$55/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://www.logo.dev/_next/image?url=https%3A%2F%2Fimg.logo.dev%2Fmicrosoft.com%3Ftoken%3Dlive_6a1a28fd-6420-4492-aeb0-b297461d9de2%26size%3D128%26retina%3Dtrue%26format%3Dpng&w=640&q=75",
    companyName: "Microsoft",
    datePosted: "2 weeks ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$70/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://www.logo.dev/_next/image?url=https%3A%2F%2Fimg.logo.dev%2Fadobe.com%3Ftoken%3Dlive_6a1a28fd-6420-4492-aeb0-b297461d9de2%26size%3D128%26retina%3Dfalse%26format%3Dwebp%26theme%3Dlight&w=256&q=75",
    companyName: "Adobe",
    datePosted: "4 days ago",
    post: "UX Engineer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$75/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://www.logo.dev/_next/image?url=https%3A%2F%2Fimg.logo.dev%2Ftesla.com%3Ftoken%3Dlive_6a1a28fd-6420-4492-aeb0-b297461d9de2%26size%3D128%26retina%3Dfalse%26format%3Dwebp%26theme%3Dlight&w=256&q=75",
    companyName: "Tesla",
    datePosted: "1 month ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$85/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://www.logo.dev/_next/image?url=https%3A%2F%2Fimg.logo.dev%2Fnvidia.com%3Ftoken%3Dlive_6a1a28fd-6420-4492-aeb0-b297461d9de2%26size%3D128%26retina%3Dfalse%26format%3Dwebp%26theme%3Dlight&w=256&q=75",
    companyName: "NVIDIA",
    datePosted: "6 days ago",
    post: "AI Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$95/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://www.logo.dev/_next/image?url=https%3A%2F%2Fimg.logo.dev%2Foracle.com%3Ftoken%3Dlive_6a1a28fd-6420-4492-aeb0-b297461d9de2%26size%3D128%26retina%3Dfalse%26format%3Dwebp%26theme%3Dlight&w=256&q=75",
    companyName: "Oracle",
    datePosted: "2 weeks ago",
    post: "Java Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$60/hr",
    location: "Mumbai, India"
  }
];

  return (

    <div className="parent">

      {jobOpenings.map(function(elm,idx){
        return <div key={idx}>
        <Card company={elm.companyName} post={elm.post} tag1={elm.tag1} tag2={elm.tag2} pay={elm.pay} location={elm.location} brandLogo={elm.brandLogo} datePosted={elm.datePosted}/>
        </div>
      })}
      

      
     
     
     
      
       
    </div>
  );
};

export default App;
