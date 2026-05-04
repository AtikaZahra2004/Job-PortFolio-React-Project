// import React, { useEffect, useState } from "react";
// import SearchBar from "../components/SearchBar";
// import JobCard from "../components/JobCard";

// const Home = () => {
//   const [jobs, setJobs] = useState([]);
//   const [search, setSearch] = useState("");

//   useEffect(() => {
//     fetch("http://127.0.0.1:8000/api/jobs/")
//       .then(res => res.json())
//       .then(data => {
//         console.log(data); // 👈 check
//         setJobs(data);
//       })
//       .catch(err => console.log(err));
//   }, []);

//   const filteredJobs = jobs.filter(job =>
//     job.title?.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="container">
//       <SearchBar search={search} setSearch={setSearch} />

//       {filteredJobs.map(job => (
//         <JobCard key={job.id} job={job} />
//       ))}
//     </div>
//   );
// };

// export default Home;

import React, { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import JobCard from "../components/JobCard";

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/app/")
      .then(res => res.json())
      .then(data => {
        console.log(data); // 👈 check
        setJobs(data);
      })
      .catch(err => console.log(err));
  }, []);

  const filteredJobs = jobs.filter(job =>
    job.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <SearchBar search={search} setSearch={setSearch} />

      {filteredJobs.map(job => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
};

export default Home;